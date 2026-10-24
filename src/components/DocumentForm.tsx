import { useState } from "react";
import { Plus, Trash2, Save, Printer } from "lucide-react";
import { Button, Card, Field, Input, PageHeader, Select, Textarea } from "@/components/kit";
import { customers, products, services, rm } from "@/lib/data";

type Line = { desc: string; qty: number; price: number };
export type DocKind = "quotation" | "delivery" | "sales" | "service";

const cfg: Record<DocKind, { title: string; prefix: string; subtitle: string }> = {
  quotation: { title: "Create Quotation", prefix: "QT-2026-0149", subtitle: "Prepare a price quote for a customer." },
  delivery: { title: "Create Delivery Order", prefix: "DO-2026-0097", subtitle: "Record goods delivered to a customer." },
  sales: { title: "Create Sales Invoice", prefix: "INV-2026-0428", subtitle: "Bill a customer for hardware and products." },
  service: { title: "Create Service Invoice", prefix: "INV-2026-0428", subtitle: "Bill a customer for repair and service work." },
};

export function DocumentForm({ kind }: { kind: DocKind }) {
  const c = cfg[kind];
  const isService = kind === "service";
  const isDO = kind === "delivery";
  const catalog = isService ? services.map((s) => ({ name: s.name, price: s.price })) : products.map((p) => ({ name: p.name, price: p.price }));
  const [lines, setLines] = useState<Line[]>([
    { desc: catalog[0]!.name, qty: 1, price: catalog[0]!.price },
    { desc: catalog[3]!.name, qty: isService ? 1 : 2, price: catalog[3]!.price },
  ]);
  const [discount, setDiscount] = useState(0);
  const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const tax = (sub - discount) * (isService ? 0.08 : 0.1);
  const total = sub - discount + tax;
  const set = (i: number, patch: Partial<Line>) => setLines((ls) => ls.map((l, j) => (j === i ? { ...l, ...patch } : l)));

  return (
    <>
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        actions={<><Button variant="outline">Save draft</Button><Button variant="outline"><Printer className="h-4 w-4" />Preview</Button><Button><Save className="h-4 w-4" />Save & issue</Button></>}
      />
      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <Card title="Details">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Customer"><Select options={customers.map((x) => x.name)} /></Field>
              <Field label="Document number"><Input defaultValue={c.prefix} className="font-mono" /></Field>
              <Field label="Issue date"><Input type="date" defaultValue="2026-10-24" /></Field>
              <Field label={kind === "quotation" ? "Valid until" : isDO ? "Delivery date" : "Due date"}><Input type="date" defaultValue="2026-11-07" /></Field>
              {isService && <>
                <Field label="Device"><Input defaultValue="HP Pavilion 14 Laptop" /></Field>
                <Field label="Serial number"><Input defaultValue="5CD2341XYZ" className="font-mono" /></Field>
                <Field label="Reported problem" className="md:col-span-2"><Textarea defaultValue="Not booting, fan noise, slow performance." /></Field>
              </>}
              {isDO && <Field label="Delivery address" className="md:col-span-2"><Textarea defaultValue="Bright Accounting Services, 12 Jalan 14/22, Petaling Jaya" /></Field>}
            </div>
          </Card>

          <Card title={isService ? "Services & parts" : "Items"} action={<Button size="sm" variant="soft" onClick={() => setLines((l) => [...l, { desc: catalog[1]!.name, qty: 1, price: catalog[1]!.price }])}><Plus className="h-3.5 w-3.5" />Add line</Button>}>
            <div className="space-y-2">
              <div className="hidden grid-cols-[1fr_80px_120px_120px_36px] gap-3 px-1 text-xs font-medium text-muted-foreground md:grid">
                <span>Description</span><span>Qty</span>{!isDO && <><span>Unit price</span><span className="text-right">Amount</span></>}
              </div>
              {lines.map((l, i) => (
                <div key={i} className="grid grid-cols-[1fr_80px_36px] items-center gap-3 md:grid-cols-[1fr_80px_120px_120px_36px]">
                  <Select options={catalog.map((x) => x.name)} value={l.desc} onChange={(e) => set(i, { desc: e.target.value, price: catalog.find((x) => x.name === e.target.value)!.price })} />
                  <Input type="number" min={1} value={l.qty} onChange={(e) => set(i, { qty: +e.target.value })} />
                  {!isDO && <>
                    <Input type="number" value={l.price} onChange={(e) => set(i, { price: +e.target.value })} className="hidden md:block" />
                    <span className="hidden text-right text-sm font-medium tabular md:block">{rm(l.qty * l.price)}</span>
                  </>}
                  <Button variant="ghost" size="icon" aria-label="Remove" onClick={() => setLines((ls) => ls.filter((_, j) => j !== i))}><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Notes & terms">
            <Textarea defaultValue={isService ? "30-day warranty on labour. Parts follow manufacturer warranty." : "Goods sold are not returnable. Payment within 14 days."} />
          </Card>
        </div>

        <div className="space-y-6">
          {!isDO ? (
            <Card title="Summary" className="xl:sticky xl:top-24">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular">{rm(sub)}</dd></div>
                <div className="flex items-center justify-between gap-4"><dt className="text-muted-foreground">Discount</dt><dd><Input type="number" value={discount} onChange={(e) => setDiscount(+e.target.value)} className="h-8 w-28 text-right" /></dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">{isService ? "SST 8%" : "SST 10%"}</dt><dd className="tabular">{rm(tax)}</dd></div>
                <div className="flex justify-between border-t pt-3 text-base font-bold"><dt>Total</dt><dd className="tabular text-primary">{rm(total)}</dd></div>
              </dl>
            </Card>
          ) : (
            <Card title="Delivery">
              <div className="space-y-4">
                <Field label="Driver / courier"><Input defaultValue="In-house — Hafiz" /></Field>
                <Field label="Vehicle no."><Input defaultValue="WVX 4821" /></Field>
                <p className="text-xs text-muted-foreground">Total items: {lines.reduce((s, l) => s + l.qty, 0)}</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
