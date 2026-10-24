import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentForm } from "@/components/DocumentForm";
export const Route = createFileRoute("/create/quotation")({
  head: () => meta("Create Quotation", "Prepare a new customer quotation."),
  component: () => <DocumentForm kind="quotation" />,
});
