import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Eye, Pencil, Trash2, Plus } from "lucide-react";
import { Button, Card, Field, Input, Modal, PageHeader, SearchBox, Table, Td, Textarea, meta } from "@/components/kit";
import { customers as seed, rm, type Customer } from "@/lib/data";

export const Route = createFileRoute("/customers")({
  head: () => meta("Customers", "Manage customer records and transaction history."),
  component: Customers,
});

function Customers() {
  const [list, setList] = useState(seed);
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Customer | null>(null);
  const [view, setView] = useState<Customer | null>(null);
  const [del, setDel] = useState<Customer | null>(null);
  const rows = list.filter((c) => (c.name + c.email + c.phone).toLowerCase().includes(q.toLowerCase()));
  const blank: Customer = { id: "", name: "", phone: "", email: "", address: "", total: 0 };

  return (
    <>
      <PageHeader title="Customers" subtitle={`${list.length} customers on file`} actions={<Button onClick={() => setEdit(blank)}><Plus className="h-4 w-4" />Add customer</Button>} />
      <Card>
        <div className="border-b p-4"><SearchBox value={q} onChange={setQ} placeholder="Search name, phone or email" /></div>
        <Table head={["Customer Name", "Phone Number", "Email Address", "Total Transactions", ""]}>
          {rows.map((c) => (
            <tr key={c.id}>
              <Td>
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-primary-soft text-xs font-semibold text-primary">{c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <span className="font-medium">{c.name}</span>
                </div>
              </Td>
              <Td className="text-muted-foreground">{c.phone}</Td>
              <Td className="text-muted-foreground">{c.email}</Td>
              <Td className="font-medium tabular">{rm(c.total)}</Td>
              <Td>
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" aria-label="View" onClick={() => setView(c)}><Eye className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label="Edit" onClick={() => setEdit(c)}><Pencil className="h-4 w-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label="Delete" className="hover:text-destructive" onClick={() => setDel(c)}><Trash2 className="h-4 w-4" /></Button>
                </div>
              </Td>
            </tr>
          ))}
        </Table>
      </Card>

      <Modal open={!!view} onClose={() => setView(null)} title="Customer details">
        {view && (
          <dl className="grid grid-cols-2 gap-4 text-sm">
            {([["Name", view.name], ["Phone", view.phone], ["Email", view.email], ["Address", view.address], ["Total transactions", rm(view.total)], ["Customer ID", view.id]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-xs text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
        )}
      </Modal>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "Edit customer" : "Add customer"}
        footer={<><Button variant="outline" onClick={() => setEdit(null)}>Cancel</Button><Button form="cust-form" type="submit">Save</Button></>}
      >
        {edit && (
          <form
            id="cust-form"
            className="grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
              const next = { ...edit, ...f };
              setList((l) => (edit.id ? l.map((c) => (c.id === edit.id ? next : c)) : [...l, { ...next, id: `C${String(l.length + 1).padStart(3, "0")}` }]));
              setEdit(null);
            }}
          >
            <Field label="Name" className="sm:col-span-2"><Input name="name" required defaultValue={edit.name} /></Field>
            <Field label="Phone"><Input name="phone" defaultValue={edit.phone} /></Field>
            <Field label="Email"><Input name="email" type="email" defaultValue={edit.email} /></Field>
            <Field label="Address" className="sm:col-span-2"><Textarea name="address" defaultValue={edit.address} /></Field>
          </form>
        )}
      </Modal>

      <Modal open={!!del} onClose={() => setDel(null)} title="Delete customer" footer={<><Button variant="outline" onClick={() => setDel(null)}>Cancel</Button><Button variant="danger" onClick={() => { setList((l) => l.filter((c) => c.id !== del!.id)); setDel(null); }}>Delete</Button></>}>
        <p className="text-sm">Delete <strong>{del?.name}</strong>? This cannot be undone.</p>
      </Modal>
    </>
  );
}
