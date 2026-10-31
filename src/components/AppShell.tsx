import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FileText, FilePlus2, Users, Boxes, BarChart3, Settings,
  ChevronDown, PanelLeftClose, PanelLeft, Bell, Search, Receipt,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Footer } from "@/components/Footer";

type Item = { label: string; to: string };
type Group = { label: string; icon: React.ComponentType<{ className?: string }>; to?: string; items?: Item[] };

const nav: Group[] = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/" },
  { label: "Documents", icon: FileText, items: [
    { label: "Quotations", to: "/documents/quotations" },
    { label: "Receipts", to: "/documents/receipts" },
    { label: "Delivery Orders", to: "/documents/delivery-orders" },
    { label: "Invoices", to: "/documents/invoices" },
  ] },
  { label: "Sales and Invoices", icon: FilePlus2, items: [
    { label: "Create Quotation", to: "/create/quotation" },
    { label: "Create Delivery Order", to: "/create/delivery-order" },
    { label: "Create Sales Invoice", to: "/create/sales-invoice" },
    { label: "Create Service Invoice", to: "/create/service-invoice" },
  ] },
  { label: "Customers", icon: Users, to: "/customers" },
  { label: "Products and Inventory", icon: Boxes, items: [
    { label: "Inventory Stock List", to: "/inventory" },
    { label: "Stock Manager", to: "/inventory/stock-manager" },
  ] },
  { label: "Reports", icon: BarChart3, to: "/reports" },
  { label: "Settings", icon: Settings, items: [{ label: "Company Settings", to: "/settings/company" }] },
];

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(nav.map((g) => [g.label, !!g.items?.some((i) => i.to === path)])),
  );

  const linkCls = (active: boolean) =>
    cn(
      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
      active ? "bg-sidebar-accent font-semibold text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent/70",
    );

  return (
    <div className="flex min-h-screen w-full">
      <aside className={cn("sticky top-0 flex h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200", collapsed ? "w-16" : "w-64")}>
        <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-4">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><Receipt className="h-4 w-4" /></span>
          {!collapsed && <span className="font-bold tracking-tight">Local Invoicer</span>}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {nav.map((g) => {
            const Icon = g.icon;
            if (g.to) {
              return (
                <Link key={g.label} to={g.to} title={g.label} className={linkCls(path === g.to)}>
                  <Icon className="h-4 w-4 shrink-0" />{!collapsed && g.label}
                </Link>
              );
            }
            const groupActive = g.items!.some((i) => i.to === path);
            return (
              <div key={g.label}>
                <button
                  title={g.label}
                  onClick={() => (collapsed ? setCollapsed(false) : setOpen((o) => ({ ...o, [g.label]: !o[g.label] })))}
                  className={cn(linkCls(false), "w-full", groupActive && "text-primary")}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <><span className="flex-1 text-left">{g.label}</span><ChevronDown className={cn("h-4 w-4 transition-transform", open[g.label] && "rotate-180")} /></>}
                </button>
                {!collapsed && open[g.label] && (
                  <div className="ml-5 mt-1 space-y-0.5 border-l pl-3">
                    {g.items!.map((i) => (
                      <Link key={i.to} to={i.to} className={cn(linkCls(path === i.to), "py-1.5")}>{i.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <button onClick={() => setCollapsed((c) => !c)} className="m-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-sidebar-accent">
          {collapsed ? <PanelLeft className="h-4 w-4" /> : <><PanelLeftClose className="h-4 w-4" />Collapse</>}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-card/80 px-6 backdrop-blur">
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search documents, customers, products…" className="h-10 w-full rounded-lg bg-muted pl-9 pr-3 text-sm outline-none focus:ring-4 focus:ring-ring/20" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative grid h-9 w-9 place-items-center rounded-lg hover:bg-accent" aria-label="Notifications">
              <Bell className="h-4 w-4" /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
            </button>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">SW</span>
              <div className="hidden text-sm leading-tight lg:block"><div className="font-medium">Sam Wilson</div><div className="text-xs text-muted-foreground">Administrator</div></div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 lg:p-8 animate-in fade-in">{children}</main>
        <Footer />
      </div>
    </div>
  );
}
