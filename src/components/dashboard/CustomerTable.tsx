import DataTable, { type Column } from "./DataTable";
import MobileCardList, { type CardField } from "./MobileCardList";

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

interface CustomerTableProps {
  customers: Customer[];
  onStatusChange: (id: string, status: Customer["status"]) => void;
}

export default function CustomerTable({ customers, onStatusChange }: CustomerTableProps) {
  const columns: Column<Customer>[] = [
    {
      key: "customer",
      header: "Customer",
      cell: (c) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-accent">
              {c.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <p className="font-medium text-foreground">{c.name}</p>
        </div>
      ),
    },
    {
      key: "contact",
      header: "Contact",
      cell: (c) => (
        <div>
          <p className="text-sm text-foreground">{c.email}</p>
          <p className="text-sm text-muted-foreground">{c.phone}</p>
        </div>
      ),
    },
    {
      key: "orders",
      header: "Orders",
      cell: (c) => <span className="text-sm text-muted-foreground">{c.orders}</span>,
    },
    {
      key: "totalSpent",
      header: "Total Spent",
      cell: (c) => <span className="text-sm font-medium text-foreground">${c.totalSpent.toFixed(2)}</span>,
    },
    {
      key: "joined",
      header: "Joined",
      cell: (c) => <span className="text-sm text-muted-foreground">{c.joined}</span>,
    },
    {
      key: "status",
      header: "Status",
      cell: (c) => (
        <select
          value={c.status}
          onChange={(e) => onStatusChange(c.id, e.target.value as Customer["status"])}
          className={`px-3 py-1 text-sm font-medium rounded-full border-0 cursor-pointer ${
            c.status === "active"
              ? "bg-status-success/10 text-status-success"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <option value="active" className="bg-white text-foreground">Active</option>
          <option value="inactive" className="bg-white text-foreground">Inactive</option>
        </select>
      ),
    },
  ];

  const fields: CardField<Customer>[] = [
    { label: "Orders", value: (c) => c.orders },
    { label: "Total", value: (c) => <span className="font-medium">${c.totalSpent.toFixed(2)}</span> },
    { label: "Joined", value: (c) => c.joined },
    { label: "Phone", value: (c) => c.phone },
    {
      label: "Status",
      value: (c) => (
        <select
          value={c.status}
          onChange={(e) => onStatusChange(c.id, e.target.value as Customer["status"])}
          className={`px-2 py-1 text-xs font-medium rounded-full border-0 cursor-pointer ${
            c.status === "active"
              ? "bg-status-success/10 text-status-success"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <option value="active" className="bg-white text-foreground">Active</option>
          <option value="inactive" className="bg-white text-foreground">Inactive</option>
        </select>
      ),
    },
  ];

  const emptyState = (
    <div className="bg-white rounded-xl shadow-card p-12 text-center">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-foreground mb-1">No customers found</h3>
      <p className="text-muted-foreground">Customers will appear here when they place orders</p>
    </div>
  );

  return (
    <>
      <DataTable data={customers} columns={columns} keyExtractor={(c) => c.id} emptyState={emptyState} />
      <MobileCardList
        data={customers}
        title={(c) => c.name}
        subtitle={(c) => c.email}
        fields={fields}
        keyExtractor={(c) => c.id}
        emptyState={emptyState}
      />
    </>
  );
}
