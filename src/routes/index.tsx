import { createFileRoute } from "@tanstack/react-router";
// @ts-expect-error - JSX component without explicit prop types
import AdminDashboard from "@/components/AdminDashboard";

export const Route = createFileRoute("/")({
  component: AdminDashboard,
  head: () => ({
    meta: [
      { title: "Nova Admin — E-commerce Dashboard" },
      { name: "description", content: "Modern, data-rich admin dashboard for managing orders, products, customers, and analytics." },
    ],
  }),
});
