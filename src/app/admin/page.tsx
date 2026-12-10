"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Leaf,
  Package,
  BarChart3,
  Mail,
  Plus,
  Search,
  LogOut,
  Pencil,
  Copy,
  Trash2,
  TrendingUp,
  TrendingDown,
  Info,
  ArrowUpDown,
  Check,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  getDemoUser,
  getLocalInquiries,
  getLocalShipments,
  saveLocalShipments,
  setDemoUser,
} from "@/lib/local-store";
import { ContactInquiry, Shipment } from "@/lib/types";
import {
  calculateShipmentFinancials,
  formatKES,
  formatNumber,
  SERVICE_PRESETS,
} from "@/lib/calculations";
import ShipmentEditor from "@/components/admin/ShipmentEditor";
import ConsolidatedPnL from "@/components/admin/ConsolidatedPnL";
import { Button } from "@/components/ui/Button";
import {
  InquiryStatusBadge,
  ShipmentStatusBadge,
} from "@/components/ui/StatusBadge";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { ToastBanner, ToastMessage } from "@/components/ui/Toast";

type AdminTab = "shipments" | "pnl" | "inquiries";
type SortKey = "order_number" | "shipment_date" | "sales" | "profit";

export default function AdminDashboardPage() {
  const router = useRouter();
  const supabaseReady = isSupabaseConfigured();

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>("shipments");

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortKey, setSortKey] = useState<SortKey>("order_number");
  const [sortAsc, setSortAsc] = useState(false);

  // Editor state
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null);
  const [isNewShipment, setIsNewShipment] = useState(false);

  // Delete confirmation dialog state
  const [deleteTarget, setDeleteTarget] = useState<Shipment | null>(null);

  // Toast feedback state
  const [toast, setToast] = useState<ToastMessage | null>(null);

  function showToast(text: string, type: "success" | "error" = "success") {
    const id = Date.now();
    setToast({ id, type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3500);
  }

  useEffect(() => {
    async function init() {
      const supabase = createClient();
      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          router.replace("/admin/login");
          return;
        }
        setUserEmail(user.email ?? "Admin");

        const [shipRes, inqRes] = await Promise.all([
          supabase
            .from("shipments")
            .select("*")
            .order("order_number", { ascending: false }),
          supabase
            .from("contact_inquiries")
            .select("*")
            .order("created_at", { ascending: false }),
        ]);

        if (shipRes.data) setShipments(shipRes.data as Shipment[]);
        if (inqRes.data) setInquiries(inqRes.data as ContactInquiry[]);
      } else {
        const demo = getDemoUser();
        if (!demo) {
          router.replace("/admin/login");
          return;
        }
        setUserEmail(demo);
        setShipments(getLocalShipments());
        setInquiries(getLocalInquiries());
      }
      setLoading(false);
    }

    init();
  }, [router]);

  const existingCustomers = useMemo(() => {
    const set = new Set(
      shipments.map((s) => s.customer_name).filter((n) => Boolean(n?.trim()))
    );
    return Array.from(set).sort();
  }, [shipments]);

  const statusCounts = useMemo(() => {
    const counts = { all: shipments.length, completed: 0, in_progress: 0, draft: 0 };
    for (const s of shipments) {
      if (s.status in counts) {
        counts[s.status as keyof typeof counts] += 1;
      }
    }
    return counts;
  }, [shipments]);

  const filteredShipments = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = shipments.filter((s) => {
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        String(s.order_number).includes(q) ||
        s.customer_name.toLowerCase().includes(q) ||
        s.invoice_number.toLowerCase().includes(q) ||
        s.export_country.toLowerCase().includes(q) ||
        s.airway_bill_no.toLowerCase().includes(q)
      );
    });

    return list.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "order_number") {
        cmp = a.order_number - b.order_number;
      } else if (sortKey === "shipment_date") {
        cmp = a.shipment_date.localeCompare(b.shipment_date);
      } else if (sortKey === "sales") {
        cmp =
          calculateShipmentFinancials(a).totalSales -
          calculateShipmentFinancials(b).totalSales;
      } else if (sortKey === "profit") {
        cmp =
          calculateShipmentFinancials(a).netProfit -
          calculateShipmentFinancials(b).netProfit;
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [shipments, search, statusFilter, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  }

  const kpis = useMemo(() => {
    let totalSales = 0;
    let totalCost = 0;
    let totalWeight = 0;
    for (const s of shipments) {
      const f = calculateShipmentFinancials(s);
      totalSales += f.totalSales;
      totalCost += f.totalProjectCost;
      totalWeight += f.totalProduceQty;
    }
    const netProfit = totalSales - totalCost;
    const marginPct = totalSales !== 0 ? (netProfit / totalSales) * 100 : 0;
    return { totalSales, totalCost, netProfit, marginPct, totalWeight };
  }, [shipments]);

  function getNextOrderNumber(): number {
    if (shipments.length === 0) return 1;
    return Math.max(...shipments.map((s) => s.order_number)) + 1;
  }

  function handleStartNew() {
    const nextOrder = getNextOrderNumber();
    const blank: Shipment = {
      id: `new-${Date.now()}`,
      order_number: nextOrder,
      customer_name: "",
      invoice_number: "",
      shipment_date: new Date().toISOString().slice(0, 10),
      export_country: "Jeddah",
      airway_bill_no: "",
      currency: "USD",
      exchange_rate: 125,
      invoice_amount_usd: 0,
      credit_notes_kes: 0,
      status: "in_progress",
      notes: "",
      produce_items: [
        { name: "Basil", quantity: 0, unit_price_kes: 330 },
        { name: "Rosemary", quantity: 0, unit_price_kes: 330 },
        { name: "Thyme", quantity: 0, unit_price_kes: 330 },
      ],
      packaging_items: [
        { name: "Boxes", quantity: 1, unit_price_kes: 0 },
        { name: "Sleeves", quantity: 1, unit_price_kes: 0 },
      ],
      service_items: SERVICE_PRESETS.slice(0, 10).map((p) => ({ ...p })),
      other_items: [
        { name: "Bank Charges", quantity: 1, unit_price_kes: 1000 },
      ],
    };
    setIsNewShipment(true);
    setEditingShipment(blank);
  }

  function handleDuplicate(s: Shipment) {
    const copy: Shipment = {
      ...s,
      id: `new-${Date.now()}`,
      order_number: getNextOrderNumber(),
      shipment_date: new Date().toISOString().slice(0, 10),
      invoice_number: "",
      airway_bill_no: "",
      status: "draft",
      produce_items: s.produce_items.map((i) => ({ ...i })),
      packaging_items: s.packaging_items.map((i) => ({ ...i })),
      service_items: s.service_items.map((i) => ({ ...i })),
      other_items: s.other_items.map((i) => ({ ...i })),
    };
    setIsNewShipment(true);
    setEditingShipment(copy);
    showToast(`Duplicated Order #${s.order_number} as Order #${copy.order_number}`);
  }

  async function handleSaveShipment(updated: Shipment) {
    const supabase = createClient();

    if (supabase) {
      const payload = {
        order_number: updated.order_number,
        customer_name: updated.customer_name,
        invoice_number: updated.invoice_number,
        shipment_date: updated.shipment_date,
        export_country: updated.export_country,
        airway_bill_no: updated.airway_bill_no,
        currency: updated.currency,
        exchange_rate: updated.exchange_rate,
        invoice_amount_usd: updated.invoice_amount_usd,
        credit_notes_kes: updated.credit_notes_kes,
        status: updated.status,
        notes: updated.notes,
        produce_items: updated.produce_items,
        packaging_items: updated.packaging_items,
        service_items: updated.service_items,
        other_items: updated.other_items,
      };

      if (isNewShipment) {
        const { data, error } = await supabase
          .from("shipments")
          .insert([payload])
          .select()
          .single();
        if (error) throw error;
        setShipments((prev) => [data as Shipment, ...prev]);
      } else {
        const { data, error } = await supabase
          .from("shipments")
          .update(payload)
          .eq("id", updated.id)
          .select()
          .single();
        if (error) throw error;
        setShipments((prev) =>
          prev.map((s) => (s.id === updated.id ? (data as Shipment) : s))
        );
      }
    } else {
      let nextList: Shipment[];
      if (isNewShipment) {
        const created: Shipment = {
          ...updated,
          id: `local-${Date.now()}`,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        nextList = [created, ...shipments];
      } else {
        nextList = shipments.map((s) =>
          s.id === updated.id
            ? { ...updated, updated_at: new Date().toISOString() }
            : s
        );
      }
      setShipments(nextList);
      saveLocalShipments(nextList);
    }

    showToast(
      isNewShipment
        ? `Order #${updated.order_number} created.`
        : `Order #${updated.order_number} updated.`
    );
    setEditingShipment(null);
    setIsNewShipment(false);
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const shipment = deleteTarget;
    setDeleteTarget(null);

    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase
        .from("shipments")
        .delete()
        .eq("id", shipment.id);
      if (error) {
        showToast(error.message, "error");
        return;
      }
      setShipments((prev) => prev.filter((s) => s.id !== shipment.id));
    } else {
      const nextList = shipments.filter((s) => s.id !== shipment.id);
      setShipments(nextList);
      saveLocalShipments(nextList);
    }
    showToast(`Order #${shipment.order_number} deleted.`);
  }

  async function updateInquiryStatus(
    inq: ContactInquiry,
    nextStatus: "read" | "replied"
  ) {
    const supabase = createClient();
    if (supabase) {
      const { error } = await supabase
        .from("contact_inquiries")
        .update({ status: nextStatus })
        .eq("id", inq.id);
      if (error) {
        showToast(error.message, "error");
        return;
      }
    }
    setInquiries((prev) => {
      const updated = prev.map((i) =>
        i.id === inq.id ? { ...i, status: nextStatus } : i
      );
      if (!supabase && typeof window !== "undefined") {
        localStorage.setItem("takona_inquiries_v1", JSON.stringify(updated));
      }
      return updated;
    });
    showToast(`Inquiry marked as ${nextStatus}.`);
  }

  async function handleSignOut() {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    } else {
      setDemoUser(null);
    }
    router.replace("/admin/login");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <div className="h-16 border-b border-slate-200 bg-white" />
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-28 rounded-2xl border border-slate-200 bg-white p-5 animate-pulse"
              />
            ))}
          </div>
          <div className="h-64 rounded-2xl border border-slate-200 bg-white animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900 leading-none">
                Takona Admin
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Export Shipment Costing &amp; Records
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-medium text-slate-500">
              {userEmail}
            </span>
            <Button variant="secondary" size="sm" onClick={handleSignOut}>
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6 py-6 space-y-6">
        {!supabaseReady && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 flex items-center gap-2.5">
            <Info className="h-4 w-4 text-amber-600 shrink-0" />
            <span>
              <strong>Local Preview Mode:</strong> Showing your 12 imported
              Excel orders stored in this browser. Add your Supabase keys to{" "}
              <code>.env.local</code> to sync with your cloud database and
              enable email password resets.
            </span>
          </div>
        )}

        {editingShipment ? (
          <ShipmentEditor
            initialShipment={editingShipment}
            isNew={isNewShipment}
            existingCustomers={existingCustomers}
            onSave={handleSaveShipment}
            onCancel={() => {
              setEditingShipment(null);
              setIsNewShipment(false);
            }}
          />
        ) : (
          <>
            {/* Tabs + Primary Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Admin sections"
                className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs self-start overflow-x-auto max-w-full"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "shipments"}
                  onClick={() => setActiveTab("shipments")}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                    activeTab === "shipments"
                      ? "bg-emerald-700 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Package className="h-4 w-4" />
                  Shipments ({shipments.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "pnl"}
                  onClick={() => setActiveTab("pnl")}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                    activeTab === "pnl"
                      ? "bg-emerald-700 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BarChart3 className="h-4 w-4" />
                  Consolidated P&amp;L
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "inquiries"}
                  onClick={() => setActiveTab("inquiries")}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                    activeTab === "inquiries"
                      ? "bg-emerald-700 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  Inquiries ({inquiries.length})
                </button>
              </div>

              <Button variant="primary" size="md" onClick={handleStartNew}>
                <Plus className="h-4 w-4" />
                New Shipment
              </Button>
            </div>

            {activeTab === "shipments" && (
              <div className="space-y-5">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Total Net Sales
                    </div>
                    <div className="mt-2 font-mono text-xl font-bold text-slate-900 tabular-nums">
                      {formatKES(kpis.totalSales)}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      {shipments.length} orders &middot;{" "}
                      <span className="font-mono tabular-nums">
                        {formatNumber(kpis.totalWeight, 0)} kg
                      </span>{" "}
                      produce
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Total Project Costs
                    </div>
                    <div className="mt-2 font-mono text-xl font-bold text-slate-900 tabular-nums">
                      {formatKES(kpis.totalCost)}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Produce, packaging, service &amp; other
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                      <span>Cumulative Net Profit</span>
                      {kpis.netProfit >= 0 ? (
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div
                      className={`mt-2 font-mono text-xl font-bold tabular-nums ${
                        kpis.netProfit >= 0
                          ? "text-emerald-700"
                          : "text-red-600"
                      }`}
                    >
                      {formatKES(kpis.netProfit)}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Overall margin:{" "}
                      <span className="font-mono font-semibold tabular-nums">
                        {kpis.marginPct.toFixed(2)}%
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Latest Order
                    </div>
                    <div className="mt-2 font-mono text-xl font-bold text-slate-900 tabular-nums">
                      {shipments.length > 0
                        ? `Order #${Math.max(
                            ...shipments.map((s) => s.order_number)
                          )}`
                        : "None"}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Click any order to open &amp; update
                    </div>
                  </div>
                </div>

                {/* Search & Status Filter Pills */}
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      aria-label="Search shipments"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search by order #, customer, invoice #, destination, or AWB..."
                      className="w-full h-10 rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "all", label: "All", count: statusCounts.all },
                        {
                          id: "completed",
                          label: "Completed",
                          count: statusCounts.completed,
                        },
                        {
                          id: "in_progress",
                          label: "In Progress",
                          count: statusCounts.in_progress,
                        },
                        { id: "draft", label: "Draft", count: statusCounts.draft },
                      ] as const
                    ).map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => setStatusFilter(pill.id)}
                        className={`h-9 rounded-xl px-3 text-xs font-semibold transition cursor-pointer ${
                          statusFilter === pill.id
                            ? "bg-slate-900 text-white"
                            : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {pill.label}{" "}
                        <span className="opacity-70 font-mono">
                          ({pill.count})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Shipments Table */}
                <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-left text-xs font-semibold text-slate-600">
                          <th className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => toggleSort("order_number")}
                              className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                            >
                              Order
                              <ArrowUpDown className="h-3 w-3" />
                            </button>
                          </th>
                          <th className="py-3.5 px-3">
                            <button
                              type="button"
                              onClick={() => toggleSort("shipment_date")}
                              className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                            >
                              Date
                              <ArrowUpDown className="h-3 w-3" />
                            </button>
                          </th>
                          <th className="py-3.5 px-3">Customer</th>
                          <th className="py-3.5 px-3">Destination</th>
                          <th className="py-3.5 px-3 text-right">Weight</th>
                          <th className="py-3.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => toggleSort("sales")}
                              className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                            >
                              Net Sales
                              <ArrowUpDown className="h-3 w-3" />
                            </button>
                          </th>
                          <th className="py-3.5 px-3 text-right">Total Cost</th>
                          <th className="py-3.5 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => toggleSort("profit")}
                              className="inline-flex items-center gap-1 hover:text-slate-900 cursor-pointer"
                            >
                              Net Profit
                              <ArrowUpDown className="h-3 w-3" />
                            </button>
                          </th>
                          <th className="py-3.5 px-3 text-center">Status</th>
                          <th className="py-3.5 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredShipments.length === 0 ? (
                          <tr>
                            <td
                              colSpan={10}
                              className="py-12 text-center text-sm text-slate-500"
                            >
                              {search || statusFilter !== "all"
                                ? "No shipments match your current search or filter."
                                : 'No shipments found. Click "New Shipment" to record one.'}
                            </td>
                          </tr>
                        ) : (
                          filteredShipments.map((s) => {
                            const fin = calculateShipmentFinancials(s);
                            const profit = fin.netProfit >= 0;
                            return (
                              <tr
                                key={s.id}
                                className="hover:bg-slate-50/80 transition"
                              >
                                <td className="py-3.5 px-4 font-mono font-bold text-emerald-800 whitespace-nowrap tabular-nums">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setIsNewShipment(false);
                                      setEditingShipment(s);
                                    }}
                                    className="hover:underline cursor-pointer"
                                  >
                                    #{s.order_number}
                                  </button>
                                </td>
                                <td className="py-3.5 px-3 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                                  {s.shipment_date}
                                </td>
                                <td className="py-3.5 px-3 font-medium text-slate-900">
                                  <div>{s.customer_name}</div>
                                  {s.invoice_number && (
                                    <div className="font-mono text-[11px] text-slate-400">
                                      Inv: {s.invoice_number}
                                    </div>
                                  )}
                                </td>
                                <td className="py-3.5 px-3 text-slate-600 whitespace-nowrap">
                                  {s.export_country}
                                </td>
                                <td className="py-3.5 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                                  {formatNumber(fin.totalProduceQty, 0)} kg
                                </td>
                                <td className="py-3.5 px-3 text-right font-mono font-medium text-slate-900 whitespace-nowrap tabular-nums">
                                  {formatKES(fin.totalSales)}
                                </td>
                                <td className="py-3.5 px-3 text-right font-mono text-slate-600 whitespace-nowrap tabular-nums">
                                  {formatKES(fin.totalProjectCost)}
                                </td>
                                <td className="py-3.5 px-3 text-right whitespace-nowrap">
                                  <div
                                    className={`font-mono font-semibold tabular-nums ${
                                      profit
                                        ? "text-emerald-700"
                                        : "text-red-600"
                                    }`}
                                  >
                                    {formatKES(fin.netProfit)}
                                  </div>
                                  <div
                                    className={`font-mono text-[11px] tabular-nums ${
                                      profit
                                        ? "text-emerald-600"
                                        : "text-red-500"
                                    }`}
                                  >
                                    {fin.profitMarginPct.toFixed(1)}%
                                  </div>
                                </td>
                                <td className="py-3.5 px-3 text-center whitespace-nowrap">
                                  <ShipmentStatusBadge status={s.status} />
                                </td>
                                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setIsNewShipment(false);
                                        setEditingShipment(s);
                                      }}
                                      aria-label={`Edit Order #${s.order_number}`}
                                      className="p-2 rounded-lg text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition cursor-pointer"
                                      title="Edit shipment"
                                    >
                                      <Pencil className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDuplicate(s)}
                                      aria-label={`Duplicate Order #${s.order_number}`}
                                      className="p-2 rounded-lg text-slate-500 hover:text-blue-700 hover:bg-blue-50 transition cursor-pointer"
                                      title="Duplicate as new order"
                                    >
                                      <Copy className="h-4 w-4" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setDeleteTarget(s)}
                                      aria-label={`Delete Order #${s.order_number}`}
                                      className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                      title="Delete shipment"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "pnl" && (
              <ConsolidatedPnL
                shipments={shipments}
                onSelectShipment={(s) => {
                  setIsNewShipment(false);
                  setEditingShipment(s);
                }}
                onExported={() => showToast("Consolidated P&L exported as CSV.")}
              />
            )}

            {activeTab === "inquiries" && (
              <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
                <div className="p-5 border-b border-slate-200">
                  <h2 className="text-base font-bold text-slate-900">
                    Website Contact Inquiries
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Messages submitted through the public landing page contact
                    form.
                  </p>
                </div>
                {inquiries.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-500">
                    No inquiries received yet.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="p-5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-semibold text-slate-900">
                              {inq.name}
                            </span>
                            {inq.company && (
                              <span className="text-xs text-slate-500">
                                ({inq.company})
                              </span>
                            )}
                            <InquiryStatusBadge status={inq.status} />
                          </div>
                          <span className="text-xs text-slate-400">
                            {new Date(inq.created_at).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-xs font-medium text-emerald-700">
                          {inq.email}
                        </div>
                        <p className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
                          {inq.message}
                        </p>
                        <div className="pt-1 flex items-center gap-2">
                          {inq.status === "new" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => updateInquiryStatus(inq, "read")}
                            >
                              <Check className="h-3.5 w-3.5" />
                              Mark Read
                            </Button>
                          )}
                          {inq.status !== "replied" && (
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() =>
                                updateInquiryStatus(inq, "replied")
                              }
                            >
                              <Check className="h-3.5 w-3.5" />
                              Mark Replied
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={
          deleteTarget
            ? `Delete Order #${deleteTarget.order_number}?`
            : "Delete Shipment?"
        }
        description={
          deleteTarget
            ? `This will permanently remove Order #${deleteTarget.order_number} (${deleteTarget.customer_name || "No customer"}). This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Order"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
