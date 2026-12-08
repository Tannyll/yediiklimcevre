import fs from "node:fs";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { articlesData } from "@/data/articles";
import { certificationsData } from "@/data/certifications";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/site";

export type DatabaseMode = "turso" | "local";

interface GlobalDbState {
  __yediiklimDbClient?: Client;
  __yediiklimDbInitPromise?: Promise<void>;
}

const globalForDb = globalThis as unknown as GlobalDbState;

export function getDatabaseMode(): DatabaseMode {
  return process.env.TURSO_DATABASE_URL?.trim() ? "turso" : "local";
}

export function getDbClient(): Client {
  if (globalForDb.__yediiklimDbClient) {
    return globalForDb.__yediiklimDbClient;
  }

  const remoteUrl = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (remoteUrl) {
    globalForDb.__yediiklimDbClient = createClient({
      url: remoteUrl,
      authToken,
    });
    return globalForDb.__yediiklimDbClient;
  }

  if (process.env.VERCEL === "1") {
    throw new Error(
      "TURSO_DATABASE_URL ortam değişkeni Vercel ortamında tanımlı değil."
    );
  }

  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const localDbPath = path.join(dataDir, "local.db");
  globalForDb.__yediiklimDbClient = createClient({
    url: `file:${localDbPath}`,
  });

  return globalForDb.__yediiklimDbClient;
}

async function ensureColumnExists(
  db: Client,
  table: "projects" | "articles" | "certifications",
  column: string,
  columnDefinition: string
): Promise<void> {
  const info = await db.execute(`PRAGMA table_info(${table})`);
  const exists = info.rows.some((row) => String(row.name) === column);
  if (!exists) {
    await db.execute(`ALTER TABLE ${table} ADD COLUMN ${column} ${columnDefinition}`);
  }
}

async function initializeSchemaAndSeed(): Promise<void> {
  const db = getDbClient();

  if (getDatabaseMode() === "local") {
    await db.execute("PRAGMA journal_mode = WAL;");
  }

  await db.execute(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      client_type TEXT NOT NULL,
      sector TEXT NOT NULL,
      location TEXT NOT NULL,
      year TEXT NOT NULL,
      service_slugs_json TEXT NOT NULL,
      scope_summary TEXT NOT NULL,
      outcome TEXT NOT NULL,
      image TEXT NOT NULL,
      image_alt TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS articles (
      slug TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      published_at TEXT NOT NULL,
      read_time TEXT NOT NULL,
      regulation_ref TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      key_takeaways_json TEXT NOT NULL,
      sections_json TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS contact_requests (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL,
      full_name TEXT NOT NULL,
      company_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      service_slug TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS certifications (
      id TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      authority TEXT NOT NULL,
      category TEXT NOT NULL,
      status TEXT NOT NULL,
      summary TEXT NOT NULL,
      scope_details_json TEXT NOT NULL,
      legal_basis TEXT NOT NULL,
      document_url TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    )
  `);

  // Safe idempotent migration for existing Turso databases
  await ensureColumnExists(db, "projects", "published", "INTEGER NOT NULL DEFAULT 1");
  await ensureColumnExists(db, "articles", "published", "INTEGER NOT NULL DEFAULT 1");
  await ensureColumnExists(db, "certifications", "document_url", "TEXT NOT NULL DEFAULT ''");

  const now = new Date().toISOString();

  const projectCountResult = await db.execute("SELECT COUNT(*) AS count FROM projects");
  const projectCount = Number(projectCountResult.rows[0]?.count ?? 0);

  if (projectCount === 0) {
    for (let i = 0; i < projectsData.length; i += 1) {
      const p = projectsData[i];
      await db.execute({
        sql: `
          INSERT OR IGNORE INTO projects (
            id, code, title, client_type, sector, location, year,
            service_slugs_json, scope_summary, outcome, image, image_alt,
            featured, published, sort_order, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        args: [
          p.id,
          p.code,
          p.title,
          p.clientType,
          p.sector,
          p.location,
          p.year,
          JSON.stringify(p.serviceSlugs),
          p.scopeSummary,
          p.outcome,
          p.image,
          p.imageAlt,
          p.featured ? 1 : 0,
          1,
          projectsData.length - i,
          now,
        ],
      });
    }
  }

  const articleCountResult = await db.execute("SELECT COUNT(*) AS count FROM articles");
  const articleCount = Number(articleCountResult.rows[0]?.count ?? 0);

  if (articleCount === 0) {
    for (let i = 0; i < articlesData.length; i += 1) {
      const a = articlesData[i];
      await db.execute({
        sql: `
          INSERT OR IGNORE INTO articles (
            slug, code, title, category, published_at, read_time,
            regulation_ref, excerpt, key_takeaways_json, sections_json,
            published, sort_order, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        args: [
          a.slug,
          a.code,
          a.title,
          a.category,
          a.publishedAt,
          a.readTime,
          a.regulationRef,
          a.excerpt,
          JSON.stringify(a.keyTakeaways),
          JSON.stringify(a.sections),
          1,
          articlesData.length - i,
          now,
        ],
      });
    }
  }

  const certCountResult = await db.execute("SELECT COUNT(*) AS count FROM certifications");
  if (Number(certCountResult.rows[0]?.count ?? 0) === 0) {
    for (let i = 0; i < certificationsData.length; i += 1) {
      const c = certificationsData[i];
      await db.execute({
        sql: `
          INSERT OR IGNORE INTO certifications (
            id, code, title, authority, category, status, summary,
            scope_details_json, legal_basis, sort_order, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        args: [
          c.id,
          c.code,
          c.title,
          c.authority,
          c.category,
          c.status,
          c.summary,
          JSON.stringify(c.scopeDetails),
          c.legalBasis,
          certificationsData.length - i,
          now,
        ],
      });
    }
  }

  const settingsResult = await db.execute({
    sql: "SELECT COUNT(*) AS count FROM site_settings WHERE key = 'contact'",
    args: [],
  });
  if (Number(settingsResult.rows[0]?.count ?? 0) === 0) {
    await db.execute({
      sql: "INSERT OR IGNORE INTO site_settings (key, value_json, updated_at) VALUES ('contact', ?, ?)",
      args: [
        JSON.stringify({
          phone: siteConfig.contact.phone,
          whatsapp: siteConfig.contact.whatsapp,
          email: siteConfig.contact.email,
          workingHours: siteConfig.contact.workingHours,
          addressLine1: siteConfig.contact.headquarters.addressLine1,
          addressLine2: siteConfig.contact.headquarters.addressLine2,
          serviceCoverage: siteConfig.contact.serviceCoverage,
        }),
        now,
      ],
    });
  }
}

export async function ensureDatabaseReady(): Promise<Client> {
  if (!globalForDb.__yediiklimDbInitPromise) {
    globalForDb.__yediiklimDbInitPromise = initializeSchemaAndSeed().catch((err) => {
      globalForDb.__yediiklimDbInitPromise = undefined;
      throw err;
    });
  }
  await globalForDb.__yediiklimDbInitPromise;
  return getDbClient();
}
