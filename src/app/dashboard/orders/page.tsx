"use client";

import { useState } from "react";
import OrderTable from "@/components/dashboard/tables/OrderTable";

interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
}

const initialOrders: Order[] = [
  { id: "#1001", customer: "John Doe", email: "john@example.com", items: 3, total: 156.99, status: "delivered", date: "2024-01-15" },
  { id: "#1002", customer: "Jane Smith", email: "jane@example.com", items: 2, total: 89.50, status: "shipped", date: "2024-01-14" },
  { id: "#1003", customer: "Bob Johnson", email: "bob@example.com", items: 1, total: 45.00, status: "processing", date: "2024-01-14" },
  { id: "#1004", customer: "Alice Brown", email: "alice@example.com", items: 5, total: 234.99, status: "pending", date: "2024-01-13" },
  { id: "#1005", customer: "Charlie Wilson", email: "charlie@example.com", items: 2, total: 120.00, status: "cancelled", date: "2024-01-12" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredOrders = orders.filter(
    (o) =>
      (o.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.id.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (statusFilter === "" || o.status === statusFilter)
  );

  const handleStatusChange = (id: string, newStatus: Order["status"]) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
  };

  const getStatusColor = (status: Order["status"]) => {
    const colors = {
      pending: "bg-status-warning/10 text-status-warning",
      processing: "bg-accent-blue/10 text-accent-blue",
      shipped: "bg-accent-purple/10 text-accent-purple",
      delivered: "bg-status-success/10 text-status-success",
      cancelled: "bg-status-error/10 text-status-error",
    };
    return colors[status];
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Orders</h1>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-card p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1 relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Order Table */}
      <OrderTable orders={filteredOrders} onStatusChange={handleStatusChange} />
    </div>
  );
}
