import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentList } from "@/components/DocumentList";
import { receipts } from "@/lib/data";
export const Route = createFileRoute("/documents/receipts")({
  head: () => meta("Receipts", "Payment receipts recorded from customers."),
  component: () => <DocumentList title="Receipts" subtitle="Payments received from customers." rows={receipts} />,
});
