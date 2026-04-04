import DataTable, { type Column } from "./DataTable";
import MobileCardList, { type CardField } from "./MobileCardList";

interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
}

interface OrderTableProps {
  orders: Order[];
  onStatusChange: (id: string, status: Order["status"]) => void;
}

export default function OrderTable({ orders, onStatusChange }: OrderTableProps) {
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

  const columns: Column<Order>[] = [
    {
      key: "order",
      header: "Order",
      cell: (o) => <span className="font-medium text-foreground">{o.id}</span>,
    },
    {
      key: "customer",
      header: "Customer",
      cell: (o) => (
        <div>
          <p className="font-medium text-foreground">{o.customer}</p>
          <p className="text-sm text-muted-foreground">{o.email}</p>
        </div>
      ),
    },
    {
      key: "items",
      header: "Items",
      cell: (o) => <span className="text-sm text-muted-foreground">{o.items} items</span>,
    },
    {
      key: "total",
      header: "Total",
      cell: (o) => <span className="text-sm font-medium text-foreground">${o.total.toFixed(2)}</span>,
    },
    {
      key: "status",
      header: "Status",
      cell: (o) => (
        <select
          value={o.status}
          onChange={(e) => onStatusChange(o.id, e.target.value as Order["status"])}
          className={`px-3 py-1 text-sm font-medium rounded-full border-0 cursor-pointer ${getStatusColor(o.status)}`}
        >
          <option value="pending" className="bg-white text-foreground">Pending</option>
          <option value="processing" className="bg-white text-foreground">Processing</option>
          <option value="shipped" className="bg-white text-foreground">Shipped</option>
          <option value="delivered" className="bg-white text-foreground">Delivered</option>
          <option value="cancelled" className="bg-white text-foreground">Cancelled</option>
        </select>
      ),
    },
    {
      key: "date",
      header: "Date",
      cell: (o) => <span className="text-sm text-muted-foreground">{o.date}</span>,
    },
  ];

  const fields: CardField<Order>[] = [
    { label: "Customer", value: (o) => o.customer },
    { label: "Items", value: (o) => o.items },
    { label: "Total", value: (o) => <span className="font-medium">${o.total.toFixed(2)}</span> },
    { label: "Date", value: (o) => o.date },
  ];

  return (
    <>
      <DataTable data={orders} columns={columns} keyExtractor={(o) => o.id} />
      <MobileCardList
        data={orders}
        title={(o) => (
          <div className="flex items-center justify-between">
            <span>{o.id}</span>
            <select
              value={o.status}
              onChange={(e) => onStatusChange(o.id, e.target.value as Order["status"])}
              className={`px-3 py-1 text-xs font-medium rounded-full border-0 cursor-pointer ${getStatusColor(o.status)}`}
            >
              <option value="pending" className="bg-white text-foreground">Pending</option>
              <option value="processing" className="bg-white text-foreground">Processing</option>
              <option value="shipped" className="bg-white text-foreground">Shipped</option>
              <option value="delivered" className="bg-white text-foreground">Delivered</option>
              <option value="cancelled" className="bg-white text-foreground">Cancelled</option>
            </select>
          </div>
        )}
        subtitle={(o) => o.email}
        fields={fields}
        keyExtractor={(o) => o.id}
      />
    </>
  );
}
