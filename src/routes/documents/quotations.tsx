import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentList } from "@/components/DocumentList";
import { quotations } from "@/lib/data";
export const Route = createFileRoute("/documents/quotations")({
  head: () => meta("Quotations", "All price quotations issued to customers."),
  component: () => <DocumentList title="Quotations" subtitle="All price quotes issued to customers." rows={quotations} createTo="/create/quotation" createLabel="New quotation" />,
});
