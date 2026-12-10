export interface LineItem {
  name: string;
  quantity: number;
  unit_price_kes: number;
}

export type ShipmentStatus = "draft" | "in_progress" | "completed";

export interface Shipment {
  id: string;
  order_number: number;
  customer_name: string;
  invoice_number: string;
  shipment_date: string; // YYYY-MM-DD
  export_country: string;
  airway_bill_no: string;
  currency: string;
  exchange_rate: number;
  invoice_amount_usd: number;
  credit_notes_kes: number;
  status: ShipmentStatus;
  notes: string;
  produce_items: LineItem[];
  packaging_items: LineItem[];
  service_items: LineItem[];
  other_items: LineItem[];
  created_at?: string;
  updated_at?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  status: "new" | "read" | "replied";
  created_at: string;
}

export interface ShipmentFinancials {
  totalProduceQty: number;
  totalProduceCost: number;
  totalPackagingCost: number;
  totalServiceCost: number;
  totalOtherCost: number;
  totalProjectCost: number;
  invoiceAmountKes: number;
  totalSales: number;
  netProfit: number;
  profitMarginPct: number;
}
