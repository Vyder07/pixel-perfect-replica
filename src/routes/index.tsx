import { createFileRoute, Link } from "@tanstack/react-router";
import { Wallet, FileClock, Users, AlertTriangle, FilePlus2, Wrench, Truck, FileText } from "lucide-react";
import { Badge, Card, PageHeader, StatCard, Table, Td, meta } from "@/components/kit";
import { invoices, quotations, products, customers, monthlyRevenue, rm } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => meta("Dashboard", "Business overview for your computer sales and repair shop."),
  component: Dashboard,
});

const actions = [
  { label: "New Quotation", to: "/create/quotation", icon: FileText },
  { label: "Sales Invoice", to: "/create/sales-invoice", icon: FilePlus2 },
  { label: "Service Invoice", to: "/create/service-invoice", icon: Wrench },
  { label: "Delivery Order", to: "/create/delivery-order", icon: Truck },
] as const;

function Dashboard() {
  const outstanding = invoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  const low = products.filter((p) => p.stock <= p.reorder);
  const max = Math.max(...monthlyRevenue.map((m) => m.v));
  const recent = [...invoices.slice(0, 4), ...quotations.slice(0, 3)].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader title="Good morning, Sam" subtitle="Here's what's happening at TechFix today." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (Oct)" value={rm(55900)} hint="+17.4% vs September" icon={Wallet} />
        <StatCard label="Outstanding" value={rm(outstanding)} hint={`${invoices.filter((i) => i.status !== "Paid").length} unpaid invoices`} icon={FileClock} />
        <StatCard label="Customers" value={String(customers.length)} hint="2 new this month" icon={Users} />
        <StatCard label="Low stock items" value={String(low.length)} hint="Below reorder level" icon={AlertTriangle} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Quick actions">
          <div className="grid grid-cols-2 gap-3">
            {actions.map((a) => (
              <Link key={a.to} to={a.to} className="group flex flex-col items-center gap-2 rounded-xl border bg-muted/40 p-4 text-center text-sm font-medium transition hover:-translate-y-0.5 hover:border-ring hover:bg-primary-soft">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-card text-primary shadow-soft"><a.icon className="h-5 w-5" /></span>
                {a.label}
              </Link>
            ))}
          </div>
        </Card>
        <Card title="Revenue — last 6 months" className="lg:col-span-2">
          <div className="flex h-48 items-end gap-4">
            {monthlyRevenue.map((m) => (
              <div key={m.m} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs text-muted-foreground tabular">{(m.v / 1000).toFixed(1)}k</span>
                <div className="w-full rounded-t-lg bg-primary/80 transition hover:bg-primary" style={{ height: `${(m.v / max) * 140}px` }} />
                <span className="text-xs font-medium">{m.m}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Recent documents" className="lg:col-span-2" action={<Link to="/documents/invoices" className="text-xs font-medium text-primary hover:underline">View all</Link>}>
          <div className="-m-5">
            <Table head={["Number", "Customer", "Date", "Amount", "Status"]}>
              {recent.map((r) => (
                <tr key={r.id}>
                  <Td className="font-mono text-xs text-primary">{r.number}</Td>
                  <Td>{r.customer}</Td>
                  <Td className="text-muted-foreground">{r.date}</Td>
                  <Td className="tabular">{rm(r.amount)}</Td>
                  <Td><Badge>{r.status}</Badge></Td>
                </tr>
              ))}
            </Table>
          </div>
        </Card>
        <Card title="Stock alerts">
          <ul className="space-y-3">
            {low.map((p) => (
              <li key={p.sku} className="flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0"><div className="truncate font-medium">{p.name}</div><div className="font-mono text-xs text-muted-foreground">{p.sku}</div></div>
                <Badge>{p.stock === 0 ? "Out of stock" : "Low stock"}</Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
