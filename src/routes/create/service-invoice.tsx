import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentForm } from "@/components/DocumentForm";
export const Route = createFileRoute("/create/service-invoice")({
  head: () => meta("Create Service Invoice", "Issue a new repair service invoice."),
  component: () => <DocumentForm kind="service" />,
});
