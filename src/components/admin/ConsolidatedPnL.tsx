"use client";

import { Download } from "lucide-react";
import { Shipment } from "@/lib/types";
import { calculateShipmentFinancials, formatKES } from "@/lib/calculations";
import { Button } from "@/components/ui/Button";

interface ConsolidatedPnLProps {
  shipments: Shipment[];
  onSelectShipment: (shipment: Shipment) => void;
  onExported?: () => void;
}

export default function ConsolidatedPnL({
  shipments,
  onSelectShipment,
  onExported,
}: ConsolidatedPnLProps) {
  const sorted = [...shipments].sort((a, b) => a.order_number - b.order_number);

  const rows = sorted.map((s) => ({
    shipment: s,
    fin: calculateShipmentFinancials(s),
  }));

  const totals = rows.reduce(
    (acc, r) => ({
      invoiceKes: acc.invoiceKes + r.fin.invoiceAmountKes,
      creditNotes: acc.creditNotes + (r.shipment.credit_notes_kes || 0),
      totalSales: acc.totalSales + r.fin.totalSales,
      produce: acc.produce + r.fin.totalProduceCost,
      packaging: acc.packaging + r.fin.totalPackagingCost,
      service: acc.service + r.fin.totalServiceCost,
      other: acc.other + r.fin.totalOtherCost,
      totalCost: acc.totalCost + r.fin.totalProjectCost,
      netProfit: acc.netProfit + r.fin.netProfit,
    }),
    {
      invoiceKes: 0,
      creditNotes: 0,
      totalSales: 0,
      produce: 0,
      packaging: 0,
      service: 0,
      other: 0,
      totalCost: 0,
      netProfit: 0,
    }
  );

  const overallMargin =
    totals.totalSales !== 0 ? (totals.netProfit / totals.totalSales) * 100 : 0;

  const costShares =
    totals.totalCost > 0
      ? [
          {
            label: "Produce",
            pct: (totals.produce / totals.totalCost) * 100,
            color: "bg-emerald-600",
            dot: "bg-emerald-600",
          },
          {
            label: "Service",
            pct: (totals.service / totals.totalCost) * 100,
            color: "bg-slate-700",
            dot: "bg-slate-700",
          },
          {
            label: "Packaging",
            pct: (totals.packaging / totals.totalCost) * 100,
            color: "bg-amber-500",
            dot: "bg-amber-500",
          },
          {
            label: "Other",
            pct: (totals.other / totals.totalCost) * 100,
            color: "bg-slate-400",
            dot: "bg-slate-400",
          },
        ]
      : [];

  function exportCsv() {
    const headers = [
      "Order No",
      "Date",
      "Customer",
      "Destination",
      "Invoice (KES)",
      "Credit Notes (KES)",
      "Total Sales (KES)",
      "Produce (KES)",
      "Packaging (KES)",
      "Service Cost (KES)",
      "Other Expenses (KES)",
      "Total Cost (KES)",
      "Net Profit (KES)",
      "Margin %",
    ];
    const csvRows = [
      headers.join(","),
      ...rows.map(({ shipment: s, fin }) =>
        [
          s.order_number,
          s.shipment_date,
          `"${s.customer_name.replace(/"/g, '""')}"`,
          `"${s.export_country.replace(/"/g, '""')}"`,
          fin.invoiceAmountKes.toFixed(2),
          (s.credit_notes_kes || 0).toFixed(2),
          fin.totalSales.toFixed(2),
          fin.totalProduceCost.toFixed(2),
          fin.totalPackagingCost.toFixed(2),
          fin.totalServiceCost.toFixed(2),
          fin.totalOtherCost.toFixed(2),
          fin.totalProjectCost.toFixed(2),
          fin.netProfit.toFixed(2),
          fin.profitMarginPct.toFixed(2),
        ].join(",")
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `takona-consolidated-pnl-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onExported?.();
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-slate-200">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Takona Agrovista Limited — Consolidated P&amp;L
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Live profit &amp; loss across all {rows.length} recorded shipments
            (all figures in KES). Click any row to open.
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={exportCsv}
          disabled={rows.length === 0}
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      {rows.length === 0 ? (
        <div className="p-12 text-center text-sm text-slate-500">
          No shipments recorded yet. Add a shipment to see the consolidated
          P&amp;L.
        </div>
      ) : (
        <>
          {/* Executive Cost Mix Strip */}
          {costShares.length > 0 && (
            <div className="px-5 py-4 bg-stone-50/70 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1 max-w-xl">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                  <span>Cost Structure Breakdown</span>
                  <span className="font-mono text-slate-700 tabular-nums">
                    {formatKES(totals.totalCost)} total
                  </span>
                </div>
                <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  {costShares.map((seg) => (
                    <div
                      key={seg.label}
                      style={{ width: `${Math.max(seg.pct, 0)}%` }}
                      className={seg.color}
                      title={`${seg.label}: ${seg.pct.toFixed(1)}%`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  {costShares.map((seg) => (
                    <span key={seg.label} className="inline-flex items-center gap-1.5">
                      <span className={`h-2 w-2 rounded-full ${seg.dot}`} aria-hidden="true" />
                      {seg.label}{" "}
                      <span className="font-mono font-semibold text-slate-800 tabular-nums">
                        {seg.pct.toFixed(1)}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Net Profit
                  </div>
                  <div
                    className={`font-mono text-base font-bold tabular-nums ${
                      totals.netProfit >= 0 ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {formatKES(totals.netProfit)}
                  </div>
                </div>
                <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Overall Margin
                  </div>
                  <div
                    className={`font-mono text-base font-bold tabular-nums ${
                      totals.netProfit >= 0 ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {overallMargin.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-3">Customer</th>
                <th className="py-3 px-3 text-right">Net Sales</th>
                <th className="py-3 px-3 text-right">Produce</th>
                <th className="py-3 px-3 text-right">Packaging</th>
                <th className="py-3 px-3 text-right">Service</th>
                <th className="py-3 px-3 text-right">Other</th>
                <th className="py-3 px-3 text-right">Total Cost</th>
                <th className="py-3 px-3 text-right">Net Profit</th>
                <th className="py-3 px-4 text-right">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(({ shipment: s, fin }) => {
                const profit = fin.netProfit >= 0;
                return (
                  <tr
                    key={s.id}
                    onClick={() => onSelectShipment(s)}
                    className="hover:bg-slate-50 cursor-pointer transition"
                  >
                    <td className="py-3 px-4 font-mono font-semibold text-emerald-800 whitespace-nowrap tabular-nums">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectShipment(s);
                        }}
                        className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/40 rounded cursor-pointer"
                      >
                        #{s.order_number}
                      </button>
                    </td>
                    <td className="py-3 px-3 text-slate-800 font-medium max-w-[180px] truncate">
                      {s.customer_name}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-medium text-slate-900 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalSales)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalProduceCost)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalPackagingCost)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalServiceCost)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalOtherCost)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-medium text-slate-900 whitespace-nowrap tabular-nums">
                      {formatKES(fin.totalProjectCost)}
                    </td>
                    <td
                      className={`py-3 px-3 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                        profit ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {formatKES(fin.netProfit)}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${
                          profit
                            ? "bg-emerald-50 text-emerald-800"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {fin.profitMarginPct.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-slate-900 text-white font-semibold">
                <td className="py-3.5 px-4" colSpan={2}>
                  TOTAL ({rows.length} Orders)
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.totalSales)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.produce)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.packaging)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.service)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.other)}
                </td>
                <td className="py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums">
                  {formatKES(totals.totalCost)}
                </td>
                <td
                  className={`py-3.5 px-3 text-right font-mono whitespace-nowrap tabular-nums ${
                    totals.netProfit >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {formatKES(totals.netProfit)}
                </td>
                <td className="py-3.5 px-4 text-right font-mono whitespace-nowrap tabular-nums">
                  {overallMargin.toFixed(1)}%
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
        </>
      )}
    </div>
  );
}
