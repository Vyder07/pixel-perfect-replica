import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentForm } from "@/components/DocumentForm";
export const Route = createFileRoute("/create/sales-invoice")({
  head: () => meta("Create Sales Invoice", "Issue a new hardware sales invoice."),
  component: () => <DocumentForm kind="sales" />,
});
