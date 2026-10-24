import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Printer, Trash2, Plus, Download } from "lucide-react";
import { Badge, Button, Card, PageHeader, SearchBox, Select, Table, Td, Modal } from "@/components/kit";
import { rm, type DocRow } from "@/lib/data";

export function DocumentList({ title, subtitle, rows, createTo, createLabel }: { title: string; subtitle: string; rows: DocRow[]; createTo?: string; createLabel?: string }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [view, setView] = useState<DocRow | null>(null);
  const statuses = ["All statuses", ...Array.from(new Set(rows.map((r) => r.status)))];
  const filtered = useMemo(
    () => rows.filter((r) => (status === "All statuses" || r.status === status) && (r.number + r.customer).toLowerCase().includes(q.toLowerCase())),
    [rows, q, status],
  );
  const hasType = rows.some((r) => r.type);

  return (
    <>
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={<>
          <Button variant="outline"><Download className="h-4 w-4" />Export</Button>
          {createTo && <Link to={createTo}><Button><Plus className="h-4 w-4" />{createLabel}</Button></Link>}
        </>}
      />
      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b p-4">
          <SearchBox value={q} onChange={setQ} placeholder="Search number or customer" />
          <Select options={statuses} value={status} onChange={(e) => setStatus(e.target.value)} className="w-44" />
          <span className="ml-auto text-xs text-muted-foreground">{filtered.length} records</span>
        </div>
        <Table head={["Number", ...(hasType ? ["Type"] : []), "Customer", "Date", "Amount", "Status", ""]}>
          {filtered.map((r) => (
            <tr key={r.id}>
              <Td className="font-mono text-xs font-medium text-primary">{r.number}</Td>
              {hasType && <Td>{r.type}</Td>}
              <Td>{r.customer}</Td>
              <Td className="text-muted-foreground">{r.date}</Td>
              <Td className="font-medium tabular">{rm(r.amount)}</Td>
              <Td><Badge>{r.status}</Badge></Td>
              <Td className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" aria-label="View" onClick={() => setView(r)}><Eye className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label="Print"><Printer className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label="Delete" className="hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </Td>
            </tr>
          ))}
        </Table>
      </Card>
      <Modal open={!!view} onClose={() => setView(null)} title={view?.number ?? ""} footer={<><Button variant="outline" onClick={() => setView(null)}>Close</Button><Button><Printer className="h-4 w-4" />Print PDF</Button></>}>
        {view && (
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-xs text-muted-foreground">Customer</dt><dd className="font-medium">{view.customer}</dd></div>
            <div><dt className="text-xs text-muted-foreground">Date</dt><dd>{view.date}</dd></div>
            <div><dt className="text-xs text-muted-foreground">Amount</dt><dd className="font-semibold tabular">{rm(view.amount)}</dd></div>
            <div><dt className="text-xs text-muted-foreground">Status</dt><dd><Badge>{view.status}</Badge></dd></div>
          </dl>
        )}
      </Modal>
    </>
  );
}
