// Placeholder data. Replace with API calls to the Python/SQLite backend.

export type DocStatus = "Draft" | "Sent" | "Paid" | "Overdue" | "Delivered" | "Accepted" | "Pending";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  total: number;
}

export interface DocRow {
  id: string;
  number: string;
  customer: string;
  date: string;
  amount: number;
  status: DocStatus;
  type?: string;
}

export interface Product {
  sku: string;
  name: string;
  category: string;
  cost: number;
  price: number;
  stock: number;
  reorder: number;
}

export const company = {
  name: "TechFix Computer Solutions Sdn Bhd",
  regNo: "202301045678 (1512345-K)",
  address: "23, Jalan SS 2/24, 47300 Petaling Jaya, Selangor",
  phone: "+60 3-7865 4321",
  email: "accounts@techfix.my",
  website: "www.techfix.my",
  sstNo: "W10-2301-32000123",
  bank: "Maybank Berhad",
  accountName: "TechFix Computer Solutions Sdn Bhd",
  accountNo: "5142 6789 0123",
  swift: "MBBEMYKL",
};

export const customers: Customer[] = [
  { id: "C001", name: "Ahmad Faizal bin Rahman", phone: "+60 12-345 6789", email: "faizal.rahman@gmail.com", address: "Shah Alam, Selangor", total: 12480 },
  { id: "C002", name: "Lim Wei Jie", phone: "+60 16-778 2310", email: "weijie.lim@outlook.com", address: "Subang Jaya, Selangor", total: 4320.5 },
  { id: "C003", name: "Bright Accounting Services", phone: "+60 3-5631 8890", email: "admin@brightacc.com.my", address: "Petaling Jaya, Selangor", total: 38750 },
  { id: "C004", name: "Priya Nair", phone: "+60 17-212 9045", email: "priya.nair@yahoo.com", address: "Cheras, Kuala Lumpur", total: 1890 },
  { id: "C005", name: "Greenleaf Kindergarten", phone: "+60 3-8076 1122", email: "office@greenleafkids.my", address: "Puchong, Selangor", total: 15600 },
  { id: "C006", name: "Tan Chee Keong", phone: "+60 19-388 4471", email: "ck.tan@techmail.my", address: "Klang, Selangor", total: 760 },
  { id: "C007", name: "Nexus Logistics Sdn Bhd", phone: "+60 3-3343 7788", email: "it@nexuslog.com.my", address: "Port Klang, Selangor", total: 64200 },
  { id: "C008", name: "Siti Nurhaliza Osman", phone: "+60 13-655 0921", email: "siti.osman@gmail.com", address: "Bangsar, Kuala Lumpur", total: 2350 },
];

const names = customers.map((c) => c.name);
const statuses: Record<string, DocStatus[]> = {
  QT: ["Draft", "Sent", "Accepted", "Sent", "Pending"],
  RC: ["Paid", "Paid", "Paid", "Paid", "Paid"],
  DO: ["Delivered", "Pending", "Delivered", "Delivered", "Pending"],
  INV: ["Paid", "Sent", "Overdue", "Paid", "Draft"],
};

function makeDocs(prefix: string, base: number): DocRow[] {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `${prefix}-${i}`,
    number: `${prefix}-2026-${String(base - i).padStart(4, "0")}`,
    customer: names[(i * 3 + base) % names.length]!,
    date: `2026-10-${String(23 - i * 2 > 0 ? 23 - i * 2 : 1).padStart(2, "0")}`,
    amount: Math.round(((i * 937 + base * 13) % 8800) + 180) + (i % 2 ? 0.5 : 0),
    status: statuses[prefix]![i % 5]!,
    ...(prefix === "INV" ? { type: i % 3 === 0 ? "Service" : "Sales" } : {}),
  }));
}

export const quotations = makeDocs("QT", 148);
export const receipts = makeDocs("RC", 312);
export const deliveryOrders = makeDocs("DO", 96);
export const invoices = makeDocs("INV", 427);

export const products: Product[] = [
  { sku: "LP-ASU-V16", name: "ASUS Vivobook 16 i5-1335U 16GB/512GB", category: "Laptops", cost: 2350, price: 2899, stock: 8, reorder: 3 },
  { sku: "LP-LEN-T14", name: "Lenovo ThinkPad T14 Gen 4 i7", category: "Laptops", cost: 4800, price: 5699, stock: 2, reorder: 3 },
  { sku: "DT-DEL-OP7", name: "Dell OptiPlex 7010 SFF i5", category: "Desktops", cost: 2600, price: 3199, stock: 5, reorder: 2 },
  { sku: "MN-LG-24", name: 'LG 24" IPS Monitor 24MP400', category: "Monitors", cost: 380, price: 499, stock: 14, reorder: 5 },
  { sku: "SS-SAM-1T", name: "Samsung 990 EVO 1TB NVMe SSD", category: "Storage", cost: 320, price: 429, stock: 22, reorder: 8 },
  { sku: "RM-KIN-16", name: "Kingston FURY 16GB DDR5 5600", category: "Memory", cost: 165, price: 229, stock: 0, reorder: 6 },
  { sku: "PR-HP-4103", name: "HP LaserJet Pro MFP 4103fdw", category: "Printers", cost: 1550, price: 1899, stock: 3, reorder: 2 },
  { sku: "NW-TPL-AX55", name: "TP-Link Archer AX55 WiFi 6 Router", category: "Networking", cost: 260, price: 349, stock: 11, reorder: 4 },
  { sku: "AC-LOG-MK", name: "Logitech MK295 Silent Combo", category: "Accessories", cost: 78, price: 119, stock: 31, reorder: 10 },
  { sku: "UP-APC-1K", name: "APC Back-UPS 1000VA", category: "Power", cost: 420, price: 559, stock: 4, reorder: 4 },
];

export const services = [
  { code: "SV-DIAG", name: "Diagnostic & Inspection", price: 50 },
  { code: "SV-OS", name: "OS Reinstall + Drivers", price: 120 },
  { code: "SV-CLEAN", name: "Internal Cleaning & Thermal Paste", price: 90 },
  { code: "SV-DATA", name: "Data Recovery (Standard)", price: 350 },
  { code: "SV-SCREEN", name: "Laptop Screen Replacement (Labour)", price: 80 },
];

export const stockMovements = [
  { date: "2026-10-23", sku: "SS-SAM-1T", item: "Samsung 990 EVO 1TB", type: "In", qty: 10, ref: "PO-0231", by: "Sam" },
  { date: "2026-10-22", sku: "LP-ASU-V16", item: "ASUS Vivobook 16", type: "Out", qty: 2, ref: "INV-2026-0425", by: "Aina" },
  { date: "2026-10-21", sku: "RM-KIN-16", item: "Kingston FURY 16GB", type: "Out", qty: 4, ref: "INV-2026-0423", by: "Sam" },
  { date: "2026-10-20", sku: "MN-LG-24", item: 'LG 24" Monitor', type: "Adjust", qty: -1, ref: "Damaged", by: "Aina" },
  { date: "2026-10-19", sku: "AC-LOG-MK", item: "Logitech MK295", type: "In", qty: 20, ref: "PO-0229", by: "Sam" },
];

export const monthlyRevenue = [
  { m: "May", v: 38200 }, { m: "Jun", v: 42100 }, { m: "Jul", v: 39800 },
  { m: "Aug", v: 51300 }, { m: "Sep", v: 47600 }, { m: "Oct", v: 55900 },
];

export const rm = (n: number) =>
  "RM " + n.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
