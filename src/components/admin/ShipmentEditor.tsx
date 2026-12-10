"use client";

import { useState, useMemo, useEffect } from "react";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  AlertCircle,
} from "lucide-react";
import { LineItem, Shipment, ShipmentStatus } from "@/lib/types";
import {
  calculateShipmentFinancials,
  formatKES,
  formatNumber,
  PRODUCE_PRESETS,
  PACKAGING_PRESETS,
  SERVICE_PRESETS,
  OTHER_PRESETS,
} from "@/lib/calculations";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

interface ShipmentEditorProps {
  initialShipment: Shipment;
  isNew: boolean;
  existingCustomers: string[];
  onSave: (shipment: Shipment) => Promise<void>;
  onCancel: () => void;
}

type ItemSectionKey =
  | "produce_items"
  | "packaging_items"
  | "service_items"
  | "other_items";

export default function ShipmentEditor({
  initialShipment,
  isNew,
  existingCustomers,
  onSave,
  onCancel,
}: ShipmentEditorProps) {
  const [form, setForm] = useState<Shipment>(initialShipment);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const initialSnapshot = useMemo(
    () => JSON.stringify(initialShipment),
    [initialShipment]
  );
  const isDirty = useMemo(
    () => JSON.stringify(form) !== initialSnapshot,
    [form, initialSnapshot]
  );

  useEffect(() => {
    if (!isDirty) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  function requestCancel() {
    if (isDirty) {
      setConfirmDiscard(true);
    } else {
      onCancel();
    }
  }

  const financials = useMemo(() => calculateShipmentFinancials(form), [form]);

  function updateField<K extends keyof Shipment>(key: K, value: Shipment[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateItem(
    section: ItemSectionKey,
    index: number,
    field: keyof LineItem,
    value: string | number
  ) {
    setForm((prev) => {
      const list = [...prev[section]];
      list[index] = {
        ...list[index],
        [field]: field === "name" ? String(value) : Number(value) || 0,
      };
      return { ...prev, [section]: list };
    });
  }

  function addItem(section: ItemSectionKey, preset?: LineItem) {
    const newItem: LineItem = preset
      ? { ...preset }
      : { name: "", quantity: 1, unit_price_kes: 0 };
    setForm((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  }

  function removeItem(section: ItemSectionKey, index: number) {
    setForm((prev) => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  }

  function syncFreightToProduceWeight() {
    setForm((prev) => {
      const updated = prev.service_items.map((item) => {
        if (item.name.toLowerCase() === "freight fees") {
          return { ...item, quantity: financials.totalProduceQty };
        }
        return item;
      });
      return { ...prev, service_items: updated };
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSave(form);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to save shipment."
      );
    } finally {
      setSaving(false);
    }
  }

  const isProfit = financials.netProfit >= 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 sm:px-6 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={requestCancel}
            aria-label="Back to shipments"
            title="Back to shipments"
            className="inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                {isNew
                  ? `New Shipment — Order #${form.order_number}`
                  : `Edit Order #${form.order_number}`}
              </h2>
              {isDirty && (
                <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                  Unsaved
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">
              All totals and profit margins calculate automatically as you type.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Button variant="secondary" size="md" onClick={requestCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Shipment"}
          </Button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main Form Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Shipment Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-4">
              1. Shipment Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="order-number"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Order Number *
                </label>
                <input
                  id="order-number"
                  type="number"
                  required
                  value={form.order_number}
                  onChange={(e) =>
                    updateField("order_number", Number(e.target.value) || 0)
                  }
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Customer Name *
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  list="customer-suggestions"
                  value={form.customer_name}
                  onChange={(e) => updateField("customer_name", e.target.value)}
                  placeholder="e.g. Global Fresh Connections"
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
                <datalist id="customer-suggestions">
                  {existingCustomers.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="shipment-date"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Shipment Date *
                </label>
                <input
                  id="shipment-date"
                  type="date"
                  required
                  value={form.shipment_date}
                  onChange={(e) => updateField("shipment_date", e.target.value)}
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="invoice-number"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Invoice Number
                </label>
                <input
                  id="invoice-number"
                  type="text"
                  value={form.invoice_number}
                  onChange={(e) =>
                    updateField("invoice_number", e.target.value)
                  }
                  placeholder="e.g. 11072026"
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="export-country"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Export Country / Destination
                </label>
                <input
                  id="export-country"
                  type="text"
                  value={form.export_country}
                  onChange={(e) =>
                    updateField("export_country", e.target.value)
                  }
                  placeholder="e.g. Jeddah"
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="awb-no"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Airway Bill No.
                </label>
                <input
                  id="awb-no"
                  type="text"
                  value={form.airway_bill_no}
                  onChange={(e) =>
                    updateField("airway_bill_no", e.target.value)
                  }
                  placeholder="e.g. 15747305005"
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="exchange-rate"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Exchange Rate (USD / KES)
                </label>
                <input
                  id="exchange-rate"
                  type="number"
                  step="0.01"
                  value={form.exchange_rate}
                  onChange={(e) =>
                    updateField("exchange_rate", Number(e.target.value) || 0)
                  }
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="shipment-status"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Status
                </label>
                <select
                  id="shipment-status"
                  value={form.status}
                  onChange={(e) =>
                    updateField("status", e.target.value as ShipmentStatus)
                  }
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm bg-white focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                >
                  <option value="draft">Draft</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </section>

          {/* 2. Produce Purchases */}
          <LineItemSection
            title="2. Produce Purchases"
            itemLabel="Product"
            qtyLabel="Qty (kg)"
            items={form.produce_items}
            presets={PRODUCE_PRESETS}
            totalAmount={financials.totalProduceCost}
            extraBadge={`Total Weight: ${formatNumber(financials.totalProduceQty)} kg`}
            onAdd={(preset) => addItem("produce_items", preset)}
            onUpdate={(idx, field, val) =>
              updateItem("produce_items", idx, field, val)
            }
            onRemove={(idx) => removeItem("produce_items", idx)}
          />

          {/* 3. Packaging Costs */}
          <LineItemSection
            title="3. Packaging Costs"
            itemLabel="Packaging Item"
            qtyLabel="Qty"
            items={form.packaging_items}
            presets={PACKAGING_PRESETS}
            totalAmount={financials.totalPackagingCost}
            onAdd={(preset) => addItem("packaging_items", preset)}
            onUpdate={(idx, field, val) =>
              updateItem("packaging_items", idx, field, val)
            }
            onRemove={(idx) => removeItem("packaging_items", idx)}
          />

          {/* 4. Service Costs */}
          <LineItemSection
            title="4. Service Costs"
            itemLabel="Service Item"
            qtyLabel="Qty"
            items={form.service_items}
            presets={SERVICE_PRESETS}
            totalAmount={financials.totalServiceCost}
            headerAction={
              <button
                type="button"
                onClick={syncFreightToProduceWeight}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200 transition cursor-pointer"
                title="Set Freight fees quantity equal to Total Produce Weight"
              >
                <RefreshCw className="h-3 w-3" />
                Sync Freight ({formatNumber(financials.totalProduceQty, 0)} kg)
              </button>
            }
            onAdd={(preset) => addItem("service_items", preset)}
            onUpdate={(idx, field, val) =>
              updateItem("service_items", idx, field, val)
            }
            onRemove={(idx) => removeItem("service_items", idx)}
          />

          {/* 5. Other Expenses */}
          <LineItemSection
            title="5. Other Expenses"
            itemLabel="Expense Item"
            qtyLabel="Qty"
            items={form.other_items}
            presets={OTHER_PRESETS}
            totalAmount={financials.totalOtherCost}
            onAdd={(preset) => addItem("other_items", preset)}
            onUpdate={(idx, field, val) =>
              updateItem("other_items", idx, field, val)
            }
            onRemove={(idx) => removeItem("other_items", idx)}
          />

          {/* 6. Sales & Notes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-4">
              6. Sales &amp; Notes
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="invoice-usd"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Invoice Amount (USD)
                </label>
                <input
                  id="invoice-usd"
                  type="number"
                  step="0.01"
                  value={form.invoice_amount_usd}
                  onChange={(e) =>
                    updateField(
                      "invoice_amount_usd",
                      Number(e.target.value) || 0
                    )
                  }
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              <div>
                <label
                  htmlFor="invoice-kes"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Invoice Amount (KES)
                </label>
                <input
                  id="invoice-kes"
                  type="text"
                  readOnly
                  value={formatKES(financials.invoiceAmountKes)}
                  className="w-full h-10 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-mono tabular-nums text-slate-700 font-medium"
                />
              </div>

              <div>
                <label
                  htmlFor="credit-notes"
                  className="block text-xs font-semibold text-slate-600 mb-1"
                >
                  Credit Notes (KES, negative if deducted)
                </label>
                <input
                  id="credit-notes"
                  type="number"
                  step="0.01"
                  value={form.credit_notes_kes}
                  onChange={(e) =>
                    updateField("credit_notes_kes", Number(e.target.value) || 0)
                  }
                  className="w-full h-10 rounded-xl border border-slate-300 px-3 text-sm font-mono tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="internal-notes"
                className="block text-xs font-semibold text-slate-600 mb-1"
              >
                Internal Notes
              </label>
              <textarea
                id="internal-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Any notes on quality, airline delays, credit note reasons, etc."
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          </section>
        </div>

        {/* Sticky Live Profit Analysis Sidebar */}
        <aside className="lg:sticky lg:top-20 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Live Profit Analysis
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Order #{form.order_number} &middot;{" "}
              {form.customer_name || "No customer"}
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Invoice (KES)</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatKES(financials.invoiceAmountKes)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Credit Notes</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {formatKES(form.credit_notes_kes)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5 font-semibold">
                <span className="text-slate-900">Total Sales</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalSales)}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-slate-600">Produce Purchases</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalProduceCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Packaging Costs</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalPackagingCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Service Costs</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalServiceCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Other Expenses</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalOtherCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5 font-semibold">
                <span className="text-slate-900">Total Project Cost</span>
                <span className="font-mono text-slate-900 tabular-nums">
                  {formatKES(financials.totalProjectCost)}
                </span>
              </div>
              {financials.totalProjectCost > 0 && (
                <div className="pt-2">
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      style={{
                        width: `${(financials.totalProduceCost / financials.totalProjectCost) * 100}%`,
                      }}
                      className="bg-emerald-600"
                      title="Produce"
                    />
                    <div
                      style={{
                        width: `${(financials.totalServiceCost / financials.totalProjectCost) * 100}%`,
                      }}
                      className="bg-slate-700"
                      title="Service"
                    />
                    <div
                      style={{
                        width: `${(financials.totalPackagingCost / financials.totalProjectCost) * 100}%`,
                      }}
                      className="bg-amber-500"
                      title="Packaging"
                    />
                    <div
                      style={{
                        width: `${(financials.totalOtherCost / financials.totalProjectCost) * 100}%`,
                      }}
                      className="bg-slate-400"
                      title="Other"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Produce
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                      Service
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      Packaging
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      Other
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`mt-5 rounded-xl p-4 ${
                isProfit
                  ? "bg-emerald-50 border border-emerald-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    isProfit ? "text-emerald-800" : "text-red-800"
                  }`}
                >
                  Net Profit / (Loss)
                </span>
                {isProfit ? (
                  <TrendingUp className="h-4 w-4 text-emerald-600" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
              </div>
              <div
                className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                  isProfit ? "text-emerald-700" : "text-red-700"
                }`}
              >
                {formatKES(financials.netProfit)}
              </div>
              <div
                className={`mt-1 font-mono text-xs font-semibold tabular-nums ${
                  isProfit ? "text-emerald-700" : "text-red-700"
                }`}
              >
                Profit Margin: {financials.profitMarginPct.toFixed(2)}%
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={saving}
              className="mt-5 w-full hidden lg:inline-flex"
            >
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save Shipment"}
            </Button>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmDiscard}
        title="Discard unsaved changes?"
        description={`You have unsaved edits on Order #${form.order_number}. Leaving now will discard them.`}
        confirmLabel="Discard Changes"
        danger
        onConfirm={() => {
          setConfirmDiscard(false);
          onCancel();
        }}
        onCancel={() => setConfirmDiscard(false)}
      />
    </form>
  );
}

interface LineItemSectionProps {
  title: string;
  itemLabel: string;
  qtyLabel: string;
  items: LineItem[];
  presets: LineItem[];
  totalAmount: number;
  extraBadge?: string;
  headerAction?: React.ReactNode;
  onAdd: (preset?: LineItem) => void;
  onUpdate: (
    index: number,
    field: keyof LineItem,
    value: string | number
  ) => void;
  onRemove: (index: number) => void;
}

function LineItemSection({
  title,
  itemLabel,
  qtyLabel,
  items,
  presets,
  totalAmount,
  extraBadge,
  headerAction,
  onAdd,
  onUpdate,
  onRemove,
}: LineItemSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            {title}
          </h3>
          {extraBadge && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-800 tabular-nums">
              {extraBadge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2.5">
          {headerAction}
          <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
            {formatKES(totalAmount)}
          </span>
        </div>
      </div>

      {/* Quick-add preset chips */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {presets.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => onAdd(preset)}
            className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800 transition cursor-pointer"
          >
            <Plus className="h-3 w-3" />
            {preset.name}
          </button>
        ))}
      </div>

      {/* Mobile Stacked Line-Item Cards */}
      <div className="md:hidden space-y-3">
        {items.length === 0 ? (
          <div className="py-5 text-center text-xs text-slate-400">
            No items yet. Tap a quick-add chip above or add a custom row.
          </div>
        ) : (
          items.map((item, idx) => {
            const rowTotal =
              (Number(item.quantity) || 0) *
              (Number(item.unit_price_kes) || 0);
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={`${itemLabel} row ${idx + 1}`}
                    value={item.name}
                    onChange={(e) => onUpdate(idx, "name", e.target.value)}
                    placeholder="Item name"
                    className="flex-1 h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium focus:border-emerald-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => onRemove(idx)}
                    aria-label={`Remove ${item.name || `row ${idx + 1}`}`}
                    className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      {qtyLabel}
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdate(idx, "quantity", e.target.value)
                      }
                      className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-mono text-right tabular-nums focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-500 mb-1">
                      Unit Price (KES)
                    </label>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="0.01"
                      value={item.unit_price_kes}
                      onChange={(e) =>
                        onUpdate(idx, "unit_price_kes", e.target.value)
                      }
                      className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-mono text-right tabular-nums focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-200/80 text-xs">
                  <span className="text-slate-500">Row Total</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    KES {formatNumber(rowTotal)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Desktop Table Rows */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs font-semibold text-slate-500">
              <th className="pb-2 pr-2">{itemLabel}</th>
              <th className="pb-2 px-2 w-24 text-right">{qtyLabel}</th>
              <th className="pb-2 px-2 w-32 text-right">Unit Price (KES)</th>
              <th className="pb-2 px-2 w-32 text-right">Total (KES)</th>
              <th className="pb-2 pl-2 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-5 text-center text-xs text-slate-400"
                >
                  No items yet. Click a quick-add chip above or add a custom
                  row.
                </td>
              </tr>
            ) : (
              items.map((item, idx) => {
                const rowTotal =
                  (Number(item.quantity) || 0) *
                  (Number(item.unit_price_kes) || 0);
                return (
                  <tr key={idx}>
                    <td className="py-2 pr-2">
                      <input
                        type="text"
                        aria-label={`${itemLabel} row ${idx + 1}`}
                        value={item.name}
                        onChange={(e) => onUpdate(idx, "name", e.target.value)}
                        placeholder="Item name"
                        className="w-full h-9 rounded-lg border border-slate-200 px-2.5 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </td>
                    <td className="py-2 px-2">
                      <input
                        type="number"
                        step="0.01"
                        aria-label={`${qtyLabel} for ${item.name || `row ${idx + 1}`}`}
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdate(idx, "quantity", e.target.value)
                        }
                        className="w-full h-9 rounded-lg border border-slate-200 px-2.5 text-sm font-mono text-right tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </td>
                    <td className="py-2 px-2">
                      <input
                        type="number"
                        step="0.01"
                        aria-label={`Unit price for ${item.name || `row ${idx + 1}`}`}
                        value={item.unit_price_kes}
                        onChange={(e) =>
                          onUpdate(idx, "unit_price_kes", e.target.value)
                        }
                        className="w-full h-9 rounded-lg border border-slate-200 px-2.5 text-sm font-mono text-right tabular-nums focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                      />
                    </td>
                    <td className="py-2 px-2 text-right font-mono font-medium text-slate-800 whitespace-nowrap tabular-nums">
                      {formatNumber(rowTotal)}
                    </td>
                    <td className="py-2 pl-2 text-right">
                      <button
                        type="button"
                        onClick={() => onRemove(idx)}
                        aria-label={`Remove ${item.name || `row ${idx + 1}`}`}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() => onAdd()}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Custom Row
      </button>
    </section>
  );
}
