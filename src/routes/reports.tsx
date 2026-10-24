import { createFileRoute } from "@tanstack/react-router";
import { Download, TrendingUp, Receipt, Wrench, Percent } from "lucide-react";
import { Button, Card, PageHeader, Select, StatCard, Table, Td, meta } from "@/components/kit";
import { customers, monthlyRevenue, products, rm } from "@/lib/data";

export const Route = createFileRoute("/reports")({
  head: () => meta("Reports", "Sales, service and inventory performance reports."),
  component: Reports,
});

function Reports() {
  const max = Math.max(...monthlyRevenue.map((m) => m.v));
  const top = [...customers].sort((a, b) => b.total - a.total).slice(0, 5);
  const cats = Object.entries(products.reduce<Record<string, number>>((a, p) => ({ ...a, [p.category]: (a[p.category] ?? 0) + p.price * (12 - Math.min(p.stock, 11)) }), {})).sort((a, b) => b[1] - a[1]);
  const catMax = cats[0]?.[1] ?? 1;

  return (
    <>
      <PageHeader title="Reports" subtitle="Performance overview" actions={<><Select options={["Last 6 months", "This year", "Last year"]} className="w-40" /><Button variant="outline"><Download className="h-4 w-4" />Export PDF</Button></>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={rm(monthlyRevenue.reduce((s, m) => s + m.v, 0))} icon={TrendingUp} />
        <StatCard label="Sales invoices" value="284" icon={Receipt} />
        <StatCard label="Service jobs" value="143" icon={Wrench} />
        <StatCard label="Gross margin" value="22.6%" icon={Percent} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Monthly revenue">
          <div className="space-y-3">
            {monthlyRevenue.map((m) => (
              <div key={m.m} className="flex items-center gap-3 text-sm">
                <span className="w-10 text-muted-foreground">{m.m}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${(m.v / max) * 100}%` }} /></div>
                <span className="w-24 text-right tabular">{rm(m.v)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Sales by category">
          <div className="space-y-3">
            {cats.map(([c, v]) => (
              <div key={c} className="flex items-center gap-3 text-sm">
                <span className="w-24 truncate text-muted-foreground">{c}</span>
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary/70" style={{ width: `${(v / catMax) * 100}%` }} /></div>
                <span className="w-24 text-right tabular">{rm(v)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Top customers" className="lg:col-span-2">
          <div className="-m-5">
            <Table head={["#", "Customer", "Email", "Total"]}>
              {top.map((c, i) => (
                <tr key={c.id}><Td className="text-muted-foreground">{i + 1}</Td><Td className="font-medium">{c.name}</Td><Td className="text-muted-foreground">{c.email}</Td><Td className="font-semibold tabular">{rm(c.total)}</Td></tr>
              ))}
            </Table>
          </div>
        </Card>
      </div>
    </>
  );
}
