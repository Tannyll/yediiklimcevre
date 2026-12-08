import { unstable_cache } from "next/cache";
import type { Row } from "@libsql/client";
import { certificationsData } from "@/data/certifications";
import { ensureDatabaseReady } from "@/lib/db/client";
import { CACHE_TAGS } from "@/lib/repositories/content-repository";
import type { CertificationItem } from "@/types/domain";

function safeParseArray(raw: unknown): string[] {
  if (typeof raw !== "string") return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function mapRow(row: Row): CertificationItem {
  const docUrl = row.document_url ? String(row.document_url).trim() : "";
  return {
    id: String(row.id),
    code: String(row.code),
    title: String(row.title),
    authority: String(row.authority),
    category: String(row.category) as CertificationItem["category"],
    status: String(row.status) as CertificationItem["status"],
    summary: String(row.summary),
    scopeDetails: safeParseArray(row.scope_details_json),
    legalBasis: String(row.legal_basis),
    ...(docUrl ? { documentUrl: docUrl } : {}),
  };
}

async function queryAllCertifications(): Promise<CertificationItem[]> {
  try {
    const db = await ensureDatabaseReady();
    const result = await db.execute(
      "SELECT * FROM certifications ORDER BY sort_order DESC, updated_at DESC"
    );
    return result.rows.map(mapRow);
  } catch (error) {
    console.error(
      "[certification-repository] Certifications read failed, using static fallback:",
      error
    );
    return [...certificationsData];
  }
}

const getCachedCertifications = unstable_cache(
  queryAllCertifications,
  ["yediiklim-certifications-all"],
  {
    tags: [CACHE_TAGS.certifications],
    revalidate: 3600,
  }
);

export interface CertificationRepository {
  list(options?: { bypassCache?: boolean }): Promise<readonly CertificationItem[]>;
  getById(id: string): Promise<CertificationItem | undefined>;
  upsert(item: CertificationItem): Promise<void>;
  delete(id: string): Promise<void>;
}

class LibsqlCertificationRepository implements CertificationRepository {
  async list(options?: { bypassCache?: boolean }): Promise<readonly CertificationItem[]> {
    return options?.bypassCache ? queryAllCertifications() : getCachedCertifications();
  }

  async getById(id: string): Promise<CertificationItem | undefined> {
    const db = await ensureDatabaseReady();
    const res = await db.execute({
      sql: "SELECT * FROM certifications WHERE id = ? LIMIT 1",
      args: [id],
    });
    return res.rows[0] ? mapRow(res.rows[0]) : undefined;
  }

  async upsert(item: CertificationItem): Promise<void> {
    const db = await ensureDatabaseReady();
    const existing = await db.execute({
      sql: "SELECT sort_order FROM certifications WHERE id = ? LIMIT 1",
      args: [item.id],
    });

    let sortOrder: number;
    if (existing.rows[0]) {
      sortOrder = Number(existing.rows[0].sort_order ?? 0);
    } else {
      const maxRes = await db.execute(
        "SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM certifications"
      );
      sortOrder = Number(maxRes.rows[0]?.max_order ?? 0) + 1;
    }

    await db.execute({
      sql: `
        INSERT INTO certifications (
          id, code, title, authority, category, status, summary,
          scope_details_json, legal_basis, document_url, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          code = excluded.code,
          title = excluded.title,
          authority = excluded.authority,
          category = excluded.category,
          status = excluded.status,
          summary = excluded.summary,
          scope_details_json = excluded.scope_details_json,
          legal_basis = excluded.legal_basis,
          document_url = excluded.document_url,
          updated_at = excluded.updated_at
      `,
      args: [
        item.id,
        item.code,
        item.title,
        item.authority,
        item.category,
        item.status,
        item.summary,
        JSON.stringify(item.scopeDetails),
        item.legalBasis,
        item.documentUrl ?? "",
        sortOrder,
        new Date().toISOString(),
      ],
    });
  }

  async delete(id: string): Promise<void> {
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: "DELETE FROM certifications WHERE id = ?",
      args: [id],
    });
  }
}

export const certificationRepository: CertificationRepository =
  new LibsqlCertificationRepository();
