import crypto from "node:crypto";
import type { Row } from "@libsql/client";
import { ensureDatabaseReady } from "@/lib/db/client";
import type { ContactRequestItem, ContactRequestStatus } from "@/types/domain";

export interface CreateContactRequestInput {
  readonly fullName: string;
  readonly companyName: string;
  readonly email: string;
  readonly phone: string;
  readonly serviceSlug: string;
  readonly message: string;
}

export interface ContactRequestRepository {
  list(): Promise<readonly ContactRequestItem[]>;
  countNew(): Promise<number>;
  create(input: CreateContactRequestInput): Promise<ContactRequestItem>;
  updateStatus(id: string, status: ContactRequestStatus): Promise<void>;
  delete(id: string): Promise<void>;
}

const VALID_STATUSES: readonly ContactRequestStatus[] = [
  "new",
  "reviewed",
  "completed",
  "archived",
];

function mapRow(row: Row): ContactRequestItem {
  const rawStatus = String(row.status) as ContactRequestStatus;
  return {
    id: String(row.id),
    referenceCode: String(row.reference_code),
    fullName: String(row.full_name),
    companyName: String(row.company_name),
    email: String(row.email),
    phone: String(row.phone),
    serviceSlug: String(row.service_slug),
    message: String(row.message),
    status: VALID_STATUSES.includes(rawStatus) ? rawStatus : "new",
    createdAt: String(row.created_at),
  };
}

class LibsqlContactRequestRepository implements ContactRequestRepository {
  async list(): Promise<readonly ContactRequestItem[]> {
    const db = await ensureDatabaseReady();
    const res = await db.execute(
      "SELECT * FROM contact_requests ORDER BY created_at DESC"
    );
    return res.rows.map(mapRow);
  }

  async countNew(): Promise<number> {
    const db = await ensureDatabaseReady();
    const res = await db.execute(
      "SELECT COUNT(*) AS count FROM contact_requests WHERE status = 'new'"
    );
    return Number(res.rows[0]?.count ?? 0);
  }

  async create(input: CreateContactRequestInput): Promise<ContactRequestItem> {
    const db = await ensureDatabaseReady();
    const id = `req_${crypto.randomBytes(6).toString("hex")}`;
    const referenceCode = `YK-${new Date().getFullYear()}-${String(
      crypto.randomInt(1000, 9999)
    )}`;
    const createdAt = new Date().toISOString();

    await db.execute({
      sql: `
        INSERT INTO contact_requests (
          id, reference_code, full_name, company_name, email, phone,
          service_slug, message, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
      `,
      args: [
        id,
        referenceCode,
        input.fullName,
        input.companyName,
        input.email,
        input.phone,
        input.serviceSlug,
        input.message,
        createdAt,
      ],
    });

    return {
      id,
      referenceCode,
      ...input,
      status: "new",
      createdAt,
    };
  }

  async updateStatus(id: string, status: ContactRequestStatus): Promise<void> {
    if (!VALID_STATUSES.includes(status)) return;
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: "UPDATE contact_requests SET status = ? WHERE id = ?",
      args: [status, id],
    });
  }

  async delete(id: string): Promise<void> {
    const db = await ensureDatabaseReady();
    await db.execute({
      sql: "DELETE FROM contact_requests WHERE id = ?",
      args: [id],
    });
  }
}

export const contactRequestRepository: ContactRequestRepository =
  new LibsqlContactRequestRepository();
