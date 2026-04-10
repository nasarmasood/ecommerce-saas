"use client";

import { useState } from "react";
import CustomerTable from "@/components/dashboard/tables/CustomerTable";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joined: string;
  status: "active" | "inactive";
}

const initialCustomers: Customer[] = [
  { id: "1", name: "John Doe", email: "john@example.com", phone: "+1 555-0123", orders: 12, totalSpent: 1250.50, joined: "2023-06-15", status: "active" },
  { id: "2", name: "Jane Smith", email: "jane@example.com", phone: "+1 555-0456", orders: 8, totalSpent: 890.25, joined: "2023-07-20", status: "active" },
  { id: "3", name: "Bob Johnson", email: "bob@example.com", phone: "+1 555-0789", orders: 3, totalSpent: 245.00, joined: "2023-09-10", status: "inactive" },
  { id: "4", name: "Alice Brown", email: "alice@example.com", phone: "+1 555-0321", orders: 15, totalSpent: 1850.75, joined: "2023-05-05", status: "active" },
  { id: "5", name: "Charlie Wilson", email: "charlie@example.com", phone: "+1 555-0654", orders: 1, totalSpent: 45.99, joined: "2024-01-02", status: "active" },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  const filteredCustomers = customers.filter(
    (c) =>
      (c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (statusFilter === "" || c.status === statusFilter)
  );

  const handleStatusChange = (id: string, newStatus: Customer["status"]) => {
    setCustomers(customers.map((c) => (c.id === id ? { ...c, status: newStatus } : c)));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground mb-6">Customers</h1>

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
              placeholder="Search customers..."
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
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      <CustomerTable customers={filteredCustomers} onStatusChange={handleStatusChange} />
    </div>
  );
}
