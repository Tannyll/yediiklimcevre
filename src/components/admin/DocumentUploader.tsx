"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { ExternalLink, FileText, Loader2, Upload, X } from "lucide-react";

const MAX_PDF_BYTES = 4 * 1024 * 1024; // 4 MB (Vercel serverless body limiti altında)

interface DocumentUploaderProps {
  readonly name: string;
  readonly value: string;
  readonly onChange: (nextUrl: string) => void;
  readonly folder?: string;
}

export function DocumentUploader({
  name,
  value,
  onChange,
  folder = "documents",
}: DocumentUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      setError("Yalnızca PDF (.pdf) formatında belge yüklenebilir.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setError("PDF dosya boyutu en fazla 4 MB olabilir.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      formData.append("kind", "document");

      const response = await fetch("/api/vega/upload", {
        method: "POST",
        body: formData,
      });

      if (response.status === 413) {
        setError("Dosya boyutu sunucu sınırını (4 MB) aşıyor. Lütfen daha küçük bir PDF yükleyin.");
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
        setError(body.error ?? "PDF yüklenemedi. Lütfen tekrar deneyin.");
        return;
      }

      onChange(body.url);
    } catch {
      setError("Bağlantı hatası nedeniyle PDF yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-3">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-hairline bg-sage-50 px-4 py-3 rounded-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="h-4 w-4 text-forest-900 shrink-0" aria-hidden="true" />
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-forest-900 hover:underline truncate inline-flex items-center gap-1"
            >
              <span className="truncate">{value}</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Ekli belgeyi kaldır"
            className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kaldır</span>
          </button>
        </div>
      ) : null}

      <button
        type="button"
        disabled={uploading}
        onClick={() => fileInputRef.current?.click()}
        className="flex w-full items-center justify-center gap-2 border border-dashed border-forest-900/35 bg-sage-50 px-4 py-3 text-xs font-semibold text-forest-900 hover:border-forest-900 hover:bg-sage-100 transition-colors rounded-xs cursor-pointer disabled:opacity-60"
      >
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>PDF Yükleniyor...</span>
          </>
        ) : (
          <>
            <Upload className="h-4 w-4 text-leaf-600" aria-hidden="true" />
            <span>
              {value ? "Farklı PDF Yükle" : "Bilgisayardan PDF Belge Yükle"} (Yalnızca PDF · Maks.
              4 MB)
            </span>
          </>
        )}
      </button>

      {error ? (
        <p role="alert" className="text-xs font-medium text-red-700 leading-relaxed">
          {error}
        </p>
      ) : null}

      <input
        name={name}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Veya doğrudan https:// PDF bağlantısı yapıştırın (isteğe bağlı)"
        className="w-full bg-paper border border-hairline px-3.5 py-2 text-xs text-ink-900 rounded-xs focus:border-forest-900 focus:outline-none tabular-meta"
      />
    </div>
  );
}
