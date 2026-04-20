import { createFileRoute } from "@tanstack/react-router";
import AdminDashboard from "@/components/AdminDashboard.jsx";

export const Route = createFileRoute("/")({
  component: AdminDashboard,
  head: () => ({
    meta: [
      { title: "Nova Admin — E-commerce Dashboard" },
      { name: "description", content: "Modern, data-rich admin dashboard for managing orders, products, customers, and analytics." },
    ],
  }),
});
