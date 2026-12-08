"use client";

import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";
import { Loader2, Upload } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ImagePreset {
  readonly label: string;
  readonly src: string;
}

interface ImageUploaderProps {
  readonly name: string;
  readonly value: string;
  readonly onChange: (nextUrl: string) => void;
  readonly folder?: string;
  readonly presets?: readonly ImagePreset[];
}

export function ImageUploader({
  name,
  value,
  onChange,
  folder = "projects",
  presets = [],
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileSelected = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setUploadError("Yalnızca JPG, PNG veya WebP formatında görsel yüklenebilir.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setUploadError("Görsel boyutu en fazla 4 MB olabilir.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const response = await fetch("/api/vega/upload", {
        method: "POST",
        body: formData,
      });

      if (response.status === 413) {
        setUploadError("Görsel boyutu sunucu sınırını (4 MB) aşıyor. Lütfen daha küçük bir dosya seçin.");
        return;
      }

      const rawText = await response.text();
      let body: { url?: string; error?: string } = {};
      try {
        body = JSON.parse(rawText) as { url?: string; error?: string };
      } catch {
        // Non-JSON response fallback
      }

      if (!response.ok || !body.url) {
        setUploadError(body.error ?? "Görsel yüklenemedi.");
        return;
      }

      onChange(body.url);
    } catch {
      setUploadError("Bağlantı hatası nedeniyle görsel yüklenemedi.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-950 border border-hairline rounded-xs">
        {value ? (
          <Image
            src={value}
            alt="Görsel önizleme"
            fill
            sizes="360px"
            className="object-cover"
          />
        ) : null}
      </div>

      {/* Direct upload button */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelected}
          className="hidden"
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 border border-dashed border-forest-900/35 bg-sage-50 px-4 py-3 text-xs font-semibold text-forest-900 hover:border-forest-900 hover:bg-sage-100 transition-colors rounded-xs cursor-pointer disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Görsel Yükleniyor...</span>
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 text-leaf-600" aria-hidden="true" />
              <span>Bilgisayardan Fotoğraf Yükle (JPG, PNG, WebP · Maks. 4 MB)</span>
            </>
          )}
        </button>
      </div>

      {uploadError ? (
        <p role="alert" className="text-xs text-red-700 leading-relaxed">
          {uploadError}
        </p>
      ) : null}

      {presets.length > 0 ? (
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-ink-500">Veya hazır arşivden seçin:</p>
          <div className="flex flex-wrap gap-1.5">
            {presets.map((preset) => (
              <button
                key={preset.src}
                type="button"
                onClick={() => {
                  setUploadError(null);
                  onChange(preset.src);
                }}
                className={cn(
                  "px-2.5 py-1 text-[11px] border rounded-xs transition-colors cursor-pointer",
                  value === preset.src
                    ? "bg-forest-900 text-alabaster border-forest-900"
                    : "bg-sage-50 text-ink-700 border-hairline hover:border-forest-900"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label htmlFor={`upload-input-${name}`} className="block text-xs font-medium text-ink-700">
          Görsel Yolu veya HTTPS URL
        </label>
        <input
          id={`upload-input-${name}`}
          name={name}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-paper border border-hairline px-3.5 py-2.5 text-xs text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none tabular-meta"
        />
      </div>
    </div>
  );
}
