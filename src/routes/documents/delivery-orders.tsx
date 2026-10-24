import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/kit";
import { DocumentList } from "@/components/DocumentList";
import { deliveryOrders } from "@/lib/data";
export const Route = createFileRoute("/documents/delivery-orders")({
  head: () => meta("Delivery Orders", "Goods delivery records for customers."),
  component: () => <DocumentList title="Delivery Orders" subtitle="Goods delivered to customers." rows={deliveryOrders} createTo="/create/delivery-order" createLabel="New delivery order" />,
});
