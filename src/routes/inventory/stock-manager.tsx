import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Save } from "lucide-react";
import { Badge, Button, Card, Field, Input, PageHeader, Select, Table, Td, meta } from "@/components/kit";
import { products, stockMovements } from "@/lib/data";

export const Route = createFileRoute("/inventory/stock-manager")({
  head: () => meta("Stock Manager", "Record stock in, stock out and adjustments."),
  component: StockManager,
});

function StockManager() {
  const [moves, setMoves] = useState(stockMovements);
  return (
    <>
      <PageHeader title="Stock Manager" subtitle="Record incoming stock, sales outflow and adjustments." />
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card title="New stock movement">
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.currentTarget)) as { item: string; type: string; qty: string; ref: string };
              const p = products.find((x) => x.name === f.item)!;
              setMoves((m) => [{ date: "2026-10-24", sku: p.sku, item: p.name, type: f.type, qty: +f.qty, ref: f.ref, by: "Sam" }, ...m]);
              e.currentTarget.reset();
            }}
          >
            <Field label="Product"><Select name="item" options={products.map((p) => p.name)} /></Field>
            <Field label="Movement type"><Select name="type" options={["In", "Out", "Adjust"]} /></Field>
            <Field label="Quantity"><Input name="qty" type="number" required defaultValue={1} /></Field>
            <Field label="Reference"><Input name="ref" placeholder="PO number, invoice or reason" /></Field>
            <Button type="submit" className="w-full"><Save className="h-4 w-4" />Record movement</Button>
          </form>
        </Card>
        <Card title="Movement history">
          <div className="-m-5">
            <Table head={["Date", "SKU", "Item", "Type", "Qty", "Reference", "By"]}>
              {moves.map((m, i) => (
                <tr key={i}>
                  <Td className="text-muted-foreground">{m.date}</Td>
                  <Td className="font-mono text-xs">{m.sku}</Td>
                  <Td>{m.item}</Td>
                  <Td><Badge>{m.type}</Badge></Td>
                  <Td className="font-semibold tabular">{m.qty}</Td>
                  <Td className="text-muted-foreground">{m.ref}</Td>
                  <Td>{m.by}</Td>
                </tr>
              ))}
            </Table>
          </div>
        </Card>
      </div>
    </>
  );
}
