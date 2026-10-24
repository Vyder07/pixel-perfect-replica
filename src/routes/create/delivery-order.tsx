import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentForm } from "@/components/DocumentForm";
export const Route = createFileRoute("/create/delivery-order")({
  head: () => meta("Create Delivery Order", "Record a new delivery order."),
  component: () => <DocumentForm kind="delivery" />,
});
