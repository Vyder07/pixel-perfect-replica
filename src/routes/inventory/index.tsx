import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, Package, AlertTriangle, Wallet } from "lucide-react";
import { Badge, Button, Card, PageHeader, SearchBox, Select, StatCard, Table, Td, meta } from "@/components/kit";
import { products, rm } from "@/lib/data";

export const Route = createFileRoute("/inventory/")({
  head: () => meta("Inventory Stock List", "Current stock levels for all products."),
  component: Inventory,
});

function Inventory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All categories");
  const cats = ["All categories", ...Array.from(new Set(products.map((p) => p.category)))];
  const rows = products.filter((p) => (cat === "All categories" || p.category === cat) && (p.name + p.sku).toLowerCase().includes(q.toLowerCase()));
  const value = products.reduce((s, p) => s + p.cost * p.stock, 0);

  return (
    <>
      <PageHeader title="Inventory Stock List" subtitle="Products, pricing and stock levels." actions={<Link to="/inventory/stock-manager"><Button><Plus className="h-4 w-4" />Adjust stock</Button></Link>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total SKUs" value={String(products.length)} icon={Package} />
        <StatCard label="Stock value (cost)" value={rm(value)} icon={Wallet} />
        <StatCard label="Needs reorder" value={String(products.filter((p) => p.stock <= p.reorder).length)} icon={AlertTriangle} />
      </div>
      <Card>
        <div className="flex flex-wrap gap-3 border-b p-4">
          <SearchBox value={q} onChange={setQ} placeholder="Search SKU or product" />
          <Select options={cats} value={cat} onChange={(e) => setCat(e.target.value)} className="w-48" />
        </div>
        <Table head={["SKU", "Product", "Category", "Cost", "Price", "Stock", "Status"]}>
          {rows.map((p) => (
            <tr key={p.sku}>
              <Td className="font-mono text-xs text-muted-foreground">{p.sku}</Td>
              <Td className="font-medium">{p.name}</Td>
              <Td>{p.category}</Td>
              <Td className="tabular text-muted-foreground">{rm(p.cost)}</Td>
              <Td className="tabular">{rm(p.price)}</Td>
              <Td className="font-semibold tabular">{p.stock}</Td>
              <Td><Badge>{p.stock === 0 ? "Out of stock" : p.stock <= p.reorder ? "Low stock" : "In stock"}</Badge></Td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
