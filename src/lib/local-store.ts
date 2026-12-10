import seedShipments from "@/data/seed-shipments.json";
import { ContactInquiry, Shipment } from "./types";

const SHIPMENTS_KEY = "takona_shipments_v1";
const INQUIRIES_KEY = "takona_inquiries_v1";
const DEMO_AUTH_KEY = "takona_demo_user_v1";

function buildSeedShipments(): Shipment[] {
  return (seedShipments as Omit<Shipment, "id">[]).map((s, idx) => ({
    ...s,
    id: `seed-order-${s.order_number}-${idx}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }));
}

export function getLocalShipments(): Shipment[] {
  if (typeof window === "undefined") return buildSeedShipments();
  try {
    const raw = localStorage.getItem(SHIPMENTS_KEY);
    if (!raw) {
      const seeded = buildSeedShipments();
      localStorage.setItem(SHIPMENTS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) as Shipment[];
  } catch {
    return buildSeedShipments();
  }
}

export function saveLocalShipments(shipments: Shipment[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SHIPMENTS_KEY, JSON.stringify(shipments));
}

export function getLocalInquiries(): ContactInquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(INQUIRIES_KEY);
    return raw ? (JSON.parse(raw) as ContactInquiry[]) : [];
  } catch {
    return [];
  }
}

export function addLocalInquiry(
  inquiry: Omit<ContactInquiry, "id" | "status" | "created_at">
): ContactInquiry {
  const newInquiry: ContactInquiry = {
    ...inquiry,
    id: `inq-${Date.now()}`,
    status: "new",
    created_at: new Date().toISOString(),
  };
  const current = getLocalInquiries();
  const updated = [newInquiry, ...current];
  if (typeof window !== "undefined") {
    localStorage.setItem(INQUIRIES_KEY, JSON.stringify(updated));
  }
  return newInquiry;
}

export function getDemoUser(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(DEMO_AUTH_KEY);
}

export function setDemoUser(email: string | null): void {
  if (typeof window === "undefined") return;
  if (email) {
    localStorage.setItem(DEMO_AUTH_KEY, email);
  } else {
    localStorage.removeItem(DEMO_AUTH_KEY);
  }
}
