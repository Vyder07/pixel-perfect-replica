import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentList } from "@/components/DocumentList";
import { invoices } from "@/lib/data";
export const Route = createFileRoute("/documents/invoices")({
  head: () => meta("Invoices", "Sales and service invoices issued."),
  component: () => <DocumentList title="Invoices" subtitle="Sales and service invoices." rows={invoices} createTo="/create/sales-invoice" createLabel="New invoice" />,
});
