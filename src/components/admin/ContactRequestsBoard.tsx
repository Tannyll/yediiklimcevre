"use client";

import { useMemo, useState, useTransition } from "react";
import { Mail, Phone } from "lucide-react";
import {
  deleteContactRequestAction,
  updateContactRequestStatusAction,
} from "@/lib/actions/panel-actions";
import type { ContactRequestItem, ContactRequestStatus } from "@/types/domain";
import { FilterTabs, type FilterOption } from "@/components/ui/FilterTabs";
import { Tag, type TagTone } from "@/components/ui/Tag";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { DeleteConfirmButton } from "@/components/admin/DeleteConfirmButton";

type FilterValue = "all" | ContactRequestStatus;

const STATUS_META: Record<ContactRequestStatus, { label: string; tone: TagTone }> = {
  new: { label: "Yeni", tone: "gold" },
  reviewed: { label: "İncelendi", tone: "leaf" },
  completed: { label: "Dönüş Yapıldı", tone: "neutral" },
  archived: { label: "Arşiv", tone: "neutral" },
};

interface ContactRequestsBoardProps {
  readonly requests: readonly ContactRequestItem[];
  readonly serviceTitleMap: Record<string, string>;
}

function formatDateTr(iso: string): string {
  try {
    return new Date(iso).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function ContactRequestsBoard({
  requests,
  serviceTitleMap,
}: ContactRequestsBoardProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [isPending, startTransition] = useTransition();

  const filterOptions = useMemo<readonly FilterOption<FilterValue>[]>(
    () => [
      { value: "all", label: "Tümü", count: requests.length },
      { value: "new", label: "Yeni", count: requests.filter((r) => r.status === "new").length },
      {
        value: "reviewed",
        label: "İncelendi",
        count: requests.filter((r) => r.status === "reviewed").length,
      },
      {
        value: "completed",
        label: "Dönüş Yapıldı",
        count: requests.filter((r) => r.status === "completed").length,
      },
      {
        value: "archived",
        label: "Arşiv",
        count: requests.filter((r) => r.status === "archived").length,
      },
    ],
    [requests]
  );

  const visibleRequests = useMemo(() => {
    if (filter === "all") return requests;
    return requests.filter((item) => item.status === filter);
  }, [filter, requests]);

  return (
    <div className="space-y-6">
      <FilterTabs
        options={filterOptions}
        activeValue={filter}
        onChange={setFilter}
        ariaLabel="Talep durumuna göre filtrele"
      />

      {visibleRequests.length === 0 ? (
        <div className="bg-paper border border-hairline p-10 text-center text-sm text-ink-500 rounded-xs">
          Bu kategoride kayıtlı iletişim talebi bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleRequests.map((req) => {
            const statusInfo = STATUS_META[req.status];
            const serviceLabel =
              serviceTitleMap[req.serviceSlug] ??
              (req.serviceSlug === "genel-danismanlik"
                ? "Genel Mevzuat ve Kapsam Değerlendirmesi"
                : req.serviceSlug);
            const digits = req.phone.replace(/\D/g, "");
            const waNumber = digits.startsWith("0") ? `90${digits.slice(1)}` : digits;

            return (
              <article
                key={req.id}
                className="bg-paper border border-hairline p-6 rounded-xs space-y-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-hairline pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Tag tone={statusInfo.tone}>{statusInfo.label}</Tag>
                      <span className="tabular-meta text-xs text-ink-500">
                        {req.referenceCode}
                      </span>
                      <span className="text-xs text-ink-500">· {formatDateTr(req.createdAt)}</span>
                    </div>
                    <h2 className="text-lg font-semibold text-forest-900">
                      {req.companyName}{" "}
                      <span className="font-normal text-ink-700">— {req.fullName}</span>
                    </h2>
                    <p className="text-xs font-medium text-leaf-600">{serviceLabel}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <select
                      aria-label={`${req.companyName} talep durumu`}
                      value={req.status}
                      disabled={isPending}
                      onChange={(e) => {
                        const nextStatus = e.target.value as ContactRequestStatus;
                        startTransition(async () => {
                          await updateContactRequestStatusAction(req.id, nextStatus);
                        });
                      }}
                      className="bg-sage-50 border border-hairline px-3 py-1.5 text-xs font-medium text-forest-900 rounded-xs focus:border-forest-900 focus:outline-none cursor-pointer"
                    >
                      <option value="new">Yeni</option>
                      <option value="reviewed">İncelendi</option>
                      <option value="completed">Dönüş Yapıldı</option>
                      <option value="archived">Arşiv</option>
                    </select>

                    <DeleteConfirmButton
                      itemLabel={req.companyName}
                      onConfirm={async () => {
                        await deleteContactRequestAction(req.id);
                      }}
                    />
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-ink-700 whitespace-pre-line">
                  {req.message}
                </p>

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center gap-4 text-xs">
                  <a
                    href={`mailto:${req.email}?subject=Re:%20Yedi%20İklim%20Ön%20Değerlendirme%20(${req.referenceCode})`}
                    className="inline-flex items-center gap-1.5 font-medium text-forest-900 hover:text-leaf-600"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{req.email}</span>
                  </a>
                  <a
                    href={`tel:${req.phone}`}
                    className="inline-flex items-center gap-1.5 font-medium text-forest-900 hover:text-leaf-600"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{req.phone}</span>
                  </a>
                  {waNumber.length >= 10 ? (
                    <a
                      href={`https://wa.me/${waNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-leaf-600 hover:text-forest-900"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>WhatsApp ile Yanıtla</span>
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
