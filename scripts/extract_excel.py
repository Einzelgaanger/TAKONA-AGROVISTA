import openpyxl
import json
import datetime
import re
import os

EXCEL_PATH = r"C:\Users\Admin\Downloads\TAKONA EXPORT SHIPMENT COSTING TEMPLATE.xlsx"
OUT_JSON = r"c:\Users\Admin\Downloads\Exports\src\data\seed-shipments.json"
OUT_SQL = r"c:\Users\Admin\Downloads\Exports\supabase\seed.sql"

os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
os.makedirs(os.path.dirname(OUT_SQL), exist_ok=True)

wb = openpyxl.load_workbook(EXCEL_PATH, data_only=True)
orders = []

for name in wb.sheetnames:
    if "order" not in name.lower():
        continue
    ws = wb[name]
    m = re.search(r"(\d+)", name)
    order_num = int(m.group(1)) if m else len(orders) + 1

    info = {}
    produce = []
    packaging = []
    service = []
    other = []
    sales = {}

    section = None
    for r in range(1, ws.max_row + 1):
        a = ws.cell(r, 1).value
        b = ws.cell(r, 2).value
        c = ws.cell(r, 3).value
        d = ws.cell(r, 4).value

        if a is None and b is None and c is None and d is None:
            continue
        a_str = str(a).strip() if a is not None else ""
        a_low = a_str.lower()

        if a_low.startswith("shipment information"):
            section = "info"
            continue
        elif a_low.startswith("produce purchases"):
            section = "produce"
            continue
        elif a_low.startswith("packaging cost"):
            section = "packaging"
            continue
        elif a_low.startswith("service") and "cost" in a_low:
            section = "service"
            continue
        elif a_low.startswith("other expense"):
            section = "other"
            continue
        elif a_low.startswith("sales"):
            section = "sales"
            continue
        elif a_low.startswith("profit analysis"):
            section = "profit"
            continue

        if a_low in ("field", "product", "item") or a_low.startswith("total "):
            continue

        if section == "info":
            val = b
            if isinstance(val, datetime.datetime):
                val = val.strftime("%Y-%m-%d")
            elif isinstance(val, str):
                val = val.strip()
                # Try to parse dd/mm/yyyy
                if re.match(r"^\d{2}/\d{2}/\d{4}$", val):
                    d_part, m_part, y_part = val.split("/")
                    val = f"{y_part}-{m_part}-{d_part}"
            info[a_str] = val
        elif section in ("produce", "packaging", "service", "other"):
            if not a_str:
                continue
            qty = float(b) if isinstance(b, (int, float)) else 0.0
            unit_price = float(c) if isinstance(c, (int, float)) else 0.0
            total = float(d) if isinstance(d, (int, float)) else (qty * unit_price)
            if unit_price == 0.0 and total != 0.0 and qty > 0:
                unit_price = total / qty
            item = {
                "name": a_str,
                "quantity": round(qty, 4),
                "unit_price_kes": round(unit_price, 4),
            }
            if section == "produce":
                produce.append(item)
            elif section == "packaging":
                packaging.append(item)
            elif section == "service":
                service.append(item)
            elif section == "other":
                other.append(item)
        elif section == "sales":
            if "invoice amount (usd)" in a_low:
                sales["invoice_amount_usd"] = float(b) if isinstance(b, (int, float)) else 0.0
            elif "credit notes" in a_low:
                sales["credit_notes_kes"] = float(b) if isinstance(b, (int, float)) else 0.0

    shipment_date = str(info.get("Shipment Date") or "2026-01-01").strip()
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", shipment_date):
        shipment_date = "2026-01-01"

    orders.append({
        "order_number": order_num,
        "customer_name": str(info.get("Customer Name") or "Global Fresh Connections").strip(),
        "invoice_number": str(info.get("Invoice Number") or "").strip(),
        "shipment_date": shipment_date,
        "export_country": str(info.get("Export Country") or "Jeddah").strip(),
        "airway_bill_no": str(info.get("Airway Bill No.") or "").strip(),
        "currency": str(info.get("Currency Used") or "USD").strip(),
        "exchange_rate": float(info.get("Exchange Rate (USD/KES)") or 125.0),
        "invoice_amount_usd": round(sales.get("invoice_amount_usd", 0.0), 2),
        "credit_notes_kes": round(sales.get("credit_notes_kes", 0.0), 2),
        "status": "completed",
        "notes": "",
        "produce_items": produce,
        "packaging_items": packaging,
        "service_items": service,
        "other_items": other,
    })

with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(orders, f, indent=2)

# Generate Supabase SQL seed
def sql_str(s):
    return "'" + str(s).replace("'", "''") + "'"

sql_lines = [
    "-- Seed data imported from TAKONA EXPORT SHIPMENT COSTING TEMPLATE.xlsx",
    "-- Run this in the Supabase SQL Editor AFTER running schema.sql",
    "",
]
for o in orders:
    sql_lines.append(
        f"INSERT INTO public.shipments ("
        f"order_number, customer_name, invoice_number, shipment_date, export_country, "
        f"airway_bill_no, currency, exchange_rate, invoice_amount_usd, credit_notes_kes, "
        f"status, notes, produce_items, packaging_items, service_items, other_items"
        f") VALUES ("
        f"{o['order_number']}, {sql_str(o['customer_name'])}, {sql_str(o['invoice_number'])}, "
        f"{sql_str(o['shipment_date'])}, {sql_str(o['export_country'])}, {sql_str(o['airway_bill_no'])}, "
        f"{sql_str(o['currency'])}, {o['exchange_rate']}, {o['invoice_amount_usd']}, {o['credit_notes_kes']}, "
        f"{sql_str(o['status'])}, {sql_str(o['notes'])}, "
        f"{sql_str(json.dumps(o['produce_items']))}::jsonb, "
        f"{sql_str(json.dumps(o['packaging_items']))}::jsonb, "
        f"{sql_str(json.dumps(o['service_items']))}::jsonb, "
        f"{sql_str(json.dumps(o['other_items']))}::jsonb"
        f") ON CONFLICT (order_number) DO NOTHING;"
    )

with open(OUT_SQL, "w", encoding="utf-8") as f:
    f.write("\n".join(sql_lines) + "\n")

print(f"Successfully exported {len(orders)} orders to JSON and SQL.")
for o in orders:
    print(f"  Order No.{o['order_number']}: {o['shipment_date']} | {o['customer_name']} | USD {o['invoice_amount_usd']} | items={len(o['produce_items'])}/{len(o['packaging_items'])}/{len(o['service_items'])}/{len(o['other_items'])}")
