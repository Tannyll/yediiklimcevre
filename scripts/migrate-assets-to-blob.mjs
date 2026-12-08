#!/usr/bin/env node
/**
 * Mevcut public/images/* görsellerini Vercel Blob'a yükler ve
 * Turso veritabanındaki projects + hero_slides kayıtlarını Blob URL'lerine günceller.
 *
 * Kullanım:
 *   node --env-file=.env scripts/migrate-assets-to-blob.mjs
 */
import fs from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";
import { createClient } from "@libsql/client";

const CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

async function main() {
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) {
    console.error("HATA: BLOB_READ_WRITE_TOKEN .env içinde tanımlı değil.");
    process.exit(1);
  }

  const imagesDir = path.join(process.cwd(), "public", "images");
  const entries = await fs.readdir(imagesDir);
  const imageFiles = entries.filter((name) => {
    const ext = path.extname(name).toLowerCase();
    return Boolean(CONTENT_TYPES[ext]);
  });

  const urlMap = new Map();

  console.log(`\n${imageFiles.length} görsel Vercel Blob'a yükleniyor...\n`);

  for (const filename of imageFiles) {
    const fullPath = path.join(imagesDir, filename);
    const buffer = await fs.readFile(fullPath);
    const ext = path.extname(filename).toLowerCase();
    const contentType = CONTENT_TYPES[ext];

    const blob = await put(`yediiklim/images/${filename}`, buffer, {
      access: "public",
      contentType,
      token: blobToken,
      addRandomSuffix: false,
      allowOverwrite: true,
    });

    const localPath = `/images/${filename}`;
    urlMap.set(localPath, blob.url);
    console.log(`✓ ${localPath} -> ${blob.url}`);
  }

  // Update Turso database records if TURSO_DATABASE_URL is configured
  const dbUrl = process.env.TURSO_DATABASE_URL?.trim();
  const dbToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (dbUrl) {
    const db = createClient({ url: dbUrl, authToken: dbToken });
    let updatedProjects = 0;

    for (const [localPath, blobUrl] of urlMap.entries()) {
      const res = await db.execute({
        sql: "UPDATE projects SET image = ?, updated_at = ? WHERE image = ?",
        args: [blobUrl, new Date().toISOString(), localPath],
      });
      updatedProjects += Number(res.rowsAffected ?? 0);
    }
    console.log(`\n✓ Turso projects tablosunda ${updatedProjects} kayıt Blob URL'sine güncellendi.`);

    // Update or seed hero_slides in site_settings with Blob URLs
    const slidesRes = await db.execute({
      sql: "SELECT value_json FROM site_settings WHERE key = 'hero_slides' LIMIT 1",
      args: [],
    });

    const defaultSlides = [
      {
        id: "slide-cevre-yonetimi",
        index: "01",
        image: "/images/hero-forest.jpg",
        imageAlt: "Doğal orman ekosistemi ve sürdürülebilir çevre yönetimi",
        label: "Çevre Danışmanlık & Müşavirlik",
        caption: "İstanbul merkezli koordinasyon ile Türkiye'nin yedi bölgesinde saha hizmeti",
        href: "/hizmetlerimiz/cevre-danismanlik-ve-yonetim",
      },
      {
        id: "slide-ced-enerji",
        index: "02",
        image: "/images/energy-wind.jpg",
        imageAlt: "Rüzgar enerjisi yatırımları ve ÇED süreç yönetimi",
        label: "ÇED & Proje Tanıtım Dosyası",
        caption: "Enerji ve sanayi yatırımlarında ön fizibiliteden işletme dönemi izlemeye tam takip",
        href: "/hizmetlerimiz/ced-raporu-ve-proje-tanitim-dosyasi",
      },
      {
        id: "slide-sanayi-izin",
        index: "03",
        image: "/images/solar-facility.jpg",
        imageAlt: "Sürdürülebilir tesisler, çevre izinleri ve karbon yönetimi",
        label: "Çevre İzinleri, GSM & Karbon",
        caption: "GFB, Çevre İzin/Lisans, GSM ruhsatı ve AB SKDM (CBAM) uyum çözümleri",
        href: "/hizmetlerimiz/cevre-izin-ve-lisans-surecleri",
      },
    ];

    const rawSlides = slidesRes.rows[0]?.value_json;
    const baseSlides = typeof rawSlides === "string" ? JSON.parse(rawSlides) : defaultSlides;
    const migratedSlides = baseSlides.map((slide) => ({
      ...slide,
      image: urlMap.get(slide.image) ?? slide.image,
    }));

    await db.execute({
      sql: `
        INSERT INTO site_settings (key, value_json, updated_at)
        VALUES ('hero_slides', ?, ?)
        ON CONFLICT(key) DO UPDATE SET
          value_json = excluded.value_json,
          updated_at = excluded.updated_at
      `,
      args: [JSON.stringify(migratedSlides), new Date().toISOString()],
    });
    console.log(`✓ Turso hero_slides (${migratedSlides.length} slayt) Blob URL'lerine güncellendi.`);
  } else {
    console.log("\nNot: TURSO_DATABASE_URL tanımlı olmadığı için yalnızca Blob yüklemesi yapıldı.");
  }

  console.log("\nTamamlandı!\n");
}

main().catch((err) => {
  console.error("Hata:", err.message);
  process.exit(1);
});
