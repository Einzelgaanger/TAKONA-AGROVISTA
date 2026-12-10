import { ShipmentStatus } from "@/lib/types";

const SHIPMENT_STYLES: Record<ShipmentStatus, { label: string; classes: string; dot: string }> = {
  completed: {
    label: "Completed",
    classes: "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/20",
    dot: "bg-emerald-600",
  },
  in_progress: {
    label: "In Progress",
    classes: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
    dot: "bg-amber-500",
  },
  draft: {
    label: "Draft",
    classes: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20",
    dot: "bg-slate-400",
  },
};

export function ShipmentStatusBadge({ status }: { status: ShipmentStatus }) {
  const cfg = SHIPMENT_STYLES[status] ?? SHIPMENT_STYLES.draft;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.classes}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
      {cfg.label}
    </span>
  );
}

const INQUIRY_STYLES: Record<string, { label: string; classes: string }> = {
  new: {
    label: "New",
    classes: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
  },
  read: {
    label: "Read",
    classes: "bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20",
  },
  replied: {
    label: "Replied",
    classes: "bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/20",
  },
};

export function InquiryStatusBadge({ status }: { status: string }) {
  const cfg = INQUIRY_STYLES[status] ?? INQUIRY_STYLES.new;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.classes}`}
    >
      {cfg.label}
    </span>
  );
}
