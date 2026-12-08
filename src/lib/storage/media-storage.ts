import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";
import { slugifyTurkish } from "@/lib/validation/admin";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel serverless 4.5 MB sınırı altında)
const MAX_DOCUMENT_BYTES = 4 * 1024 * 1024; // 4 MB

interface MimeRule {
  readonly ext: string;
  readonly verifyMagic: (buf: Buffer) => boolean;
}

const IMAGE_MIME_RULES: Record<string, MimeRule> = {
  "image/jpeg": {
    ext: "jpg",
    verifyMagic: (buf) => buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  },
  "image/png": {
    ext: "png",
    verifyMagic: (buf) =>
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47,
  },
  "image/webp": {
    ext: "webp",
    verifyMagic: (buf) =>
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP",
  },
};

const DOCUMENT_MIME_RULES: Record<string, MimeRule> = {
  "application/pdf": {
    ext: "pdf",
    verifyMagic: (buf) => buf.length >= 4 && buf.subarray(0, 4).toString("ascii") === "%PDF",
  },
};

export type MediaKind = "image" | "document";

export interface UploadedMediaResult {
  readonly url: string;
  readonly provider: "vercel-blob" | "local";
}

export interface MediaStorageService {
  upload(file: File, options?: { folder?: string; kind?: MediaKind }): Promise<UploadedMediaResult>;
  deleteByUrl(url: string): Promise<void>;
}

class AdaptiveMediaStorage implements MediaStorageService {
  async upload(
    file: File,
    options?: { folder?: string; kind?: MediaKind }
  ): Promise<UploadedMediaResult> {
    const kind = options?.kind ?? "image";
    const folder = options?.folder ?? (kind === "document" ? "documents" : "projects");
    const rules = kind === "document" ? DOCUMENT_MIME_RULES : IMAGE_MIME_RULES;
    const maxBytes = kind === "document" ? MAX_DOCUMENT_BYTES : MAX_IMAGE_BYTES;

    const rule = rules[file.type];
    if (!rule) {
      throw new Error(
        kind === "document"
          ? "Yalnızca PDF (.pdf) formatında belge yüklenebilir."
          : "Yalnızca JPG, PNG veya WebP formatında görseller yüklenebilir."
      );
    }

    if (file.size <= 0 || file.size > maxBytes) {
      const maxMb = Math.round(maxBytes / (1024 * 1024));
      throw new Error(`Dosya boyutu en fazla ${maxMb} MB olabilir.`);
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!rule.verifyMagic(buffer)) {
      throw new Error("Dosya içeriği beklenen dosya formatıyla eşleşmiyor.");
    }

    const baseName = slugifyTurkish(file.name.replace(/\.[^.]+$/, "")).slice(0, 36) || "dosya";
    const uniqueSuffix = crypto.randomBytes(4).toString("hex");
    const safeFilename = `${baseName}-${uniqueSuffix}.${rule.ext}`;
    const safeFolder = slugifyTurkish(folder) || "uploads";

    const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
    if (blobToken) {
      const blob = await put(`yediiklim/${safeFolder}/${safeFilename}`, buffer, {
        access: "public",
        contentType: file.type,
        token: blobToken,
      });

      return { url: blob.url, provider: "vercel-blob" };
    }

    if (process.env.VERCEL === "1") {
      throw new Error(
        "Vercel ortamında dosya yüklemek için Vercel Blob etkinleştirilmeli (BLOB_READ_WRITE_TOKEN tanımlı değil)."
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads", safeFolder);
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, safeFilename), buffer);

    return {
      url: `/uploads/${safeFolder}/${safeFilename}`,
      provider: "local",
    };
  }

  async deleteByUrl(url: string): Promise<void> {
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
    if (blobToken && url.includes(".blob.vercel-storage.com/")) {
      await del(url, { token: blobToken });
    }
  }
}

export const mediaStorageService: MediaStorageService = new AdaptiveMediaStorage();
