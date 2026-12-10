import { LineItem, Shipment, ShipmentFinancials } from "./types";

export function sumLineItems(items: LineItem[]): number {
  return items.reduce((sum, item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.unit_price_kes) || 0;
    return sum + qty * price;
  }, 0);
}

export function sumQuantities(items: LineItem[]): number {
  return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
}

export function calculateShipmentFinancials(
  shipment: Pick<
    Shipment,
    | "produce_items"
    | "packaging_items"
    | "service_items"
    | "other_items"
    | "invoice_amount_usd"
    | "exchange_rate"
    | "credit_notes_kes"
  >
): ShipmentFinancials {
  const totalProduceQty = sumQuantities(shipment.produce_items || []);
  const totalProduceCost = sumLineItems(shipment.produce_items || []);
  const totalPackagingCost = sumLineItems(shipment.packaging_items || []);
  const totalServiceCost = sumLineItems(shipment.service_items || []);
  const totalOtherCost = sumLineItems(shipment.other_items || []);

  const totalProjectCost =
    totalProduceCost + totalPackagingCost + totalServiceCost + totalOtherCost;

  const rate = Number(shipment.exchange_rate) || 0;
  const invoiceUsd = Number(shipment.invoice_amount_usd) || 0;
  const creditNotes = Number(shipment.credit_notes_kes) || 0;

  const invoiceAmountKes = invoiceUsd * rate;
  const totalSales = invoiceAmountKes + creditNotes;
  const netProfit = totalSales - totalProjectCost;
  const profitMarginPct = totalSales !== 0 ? (netProfit / totalSales) * 100 : 0;

  return {
    totalProduceQty,
    totalProduceCost,
    totalPackagingCost,
    totalServiceCost,
    totalOtherCost,
    totalProjectCost,
    invoiceAmountKes,
    totalSales,
    netProfit,
    profitMarginPct,
  };
}

export function formatKES(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount || 0);
}

export function formatNumber(amount: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount || 0);
}

export const PRODUCE_PRESETS: LineItem[] = [
  { name: "Basil", quantity: 0, unit_price_kes: 330 },
  { name: "Rosemary", quantity: 0, unit_price_kes: 330 },
  { name: "Thyme", quantity: 0, unit_price_kes: 330 },
  { name: "Oregano", quantity: 0, unit_price_kes: 500 },
  { name: "Chives", quantity: 0, unit_price_kes: 550 },
  { name: "Red Chillies", quantity: 0, unit_price_kes: 150 },
  { name: "Green Chillies", quantity: 0, unit_price_kes: 100 },
  { name: "Avocado", quantity: 0, unit_price_kes: 100 },
];

export const PACKAGING_PRESETS: LineItem[] = [
  { name: "Boxes", quantity: 1, unit_price_kes: 0 },
  { name: "Sleeves", quantity: 1, unit_price_kes: 0 },
  { name: "Labels", quantity: 1, unit_price_kes: 0 },
  { name: "Branded Stickers", quantity: 1, unit_price_kes: 0 },
  { name: "Stickers", quantity: 1, unit_price_kes: 0 },
  { name: "Avocado trays", quantity: 1, unit_price_kes: 174 },
  { name: "Chilli box pizza", quantity: 1, unit_price_kes: 65 },
  { name: "PM2 punnet", quantity: 1, unit_price_kes: 3000 },
];

export const SERVICE_PRESETS: LineItem[] = [
  { name: "Labour", quantity: 1, unit_price_kes: 0 },
  { name: "Meals", quantity: 1, unit_price_kes: 0 },
  { name: "Delivery fees", quantity: 1, unit_price_kes: 0 },
  { name: "Agronomist fee", quantity: 1, unit_price_kes: 6000 },
  { name: "Transport", quantity: 1, unit_price_kes: 0 },
  { name: "Documentation", quantity: 1, unit_price_kes: 0 },
  { name: "Shipping paperwork & Etims compliance", quantity: 1, unit_price_kes: 3000 },
  { name: "Cold room charges", quantity: 1, unit_price_kes: 0 },
  { name: "Machine hiring & strapping", quantity: 1, unit_price_kes: 0 },
  { name: "Freight fees", quantity: 0, unit_price_kes: 437.5 },
  { name: "Box weight freight fee", quantity: 0, unit_price_kes: 437.5 },
  { name: "Agency/AWB", quantity: 1, unit_price_kes: 16250 },
];

export const OTHER_PRESETS: LineItem[] = [
  { name: "Bank Charges", quantity: 1, unit_price_kes: 1000 },
  { name: "Miscellaneous Expenses", quantity: 1, unit_price_kes: 0 },
  { name: "Photographer Transport", quantity: 1, unit_price_kes: 600 },
  { name: "Photographer fees", quantity: 1, unit_price_kes: 1200 },
];
