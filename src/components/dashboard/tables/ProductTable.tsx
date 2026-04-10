import type { Product } from "@/types/product";
import DataTable, { type Column } from "./DataTable";
import MobileCardList, { type CardField } from "./MobileCardList";

interface ProductTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: ProductTableProps) {
  const columns: Column<Product>[] = [
    {
      key: "product",
      header: "Product",
      cell: (p) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">{p.name}</p>
            <p className="text-sm text-muted-foreground truncate max-w-[150px]">{p.description}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      cell: (p) => <span className="text-sm text-muted-foreground">{p.category}</span>,
    },
    {
      key: "price",
      header: "Price",
      cell: (p) => <span className="text-sm font-medium text-foreground">${p.price.toFixed(2)}</span>,
    },
    {
      key: "stock",
      header: "Stock",
      cell: (p) => (
        <span className={`text-sm text-muted-foreground ${p.stock === 0 ? "text-status-error" : ""}`}>
          {p.stock} in stock
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (p) => <StatusBadge status={p.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      cell: (p) => (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(p)}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title="Edit"
          >
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(p)}
            className="p-2 hover:bg-status-error/10 rounded-lg transition-colors"
            title="Delete"
          >
            <svg className="w-4 h-4 text-status-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      ),
    },
  ];

  const fields: CardField<Product>[] = [
    { label: "Category", value: (p) => p.category },
    { label: "Price", value: (p) => <span className="font-medium">${p.price.toFixed(2)}</span> },
    { label: "Stock", value: (p) => <span className={p.stock === 0 ? "text-status-error" : ""}>{p.stock}</span> },
    { label: "Status", value: (p) => <StatusBadge status={p.status} /> },
  ];

  const emptyState = (
    <div className="bg-white rounded-xl shadow-card p-12 text-center">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
        <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      </div>
      <h3 className="text-lg font-medium text-foreground mb-1">No products found</h3>
      <p className="text-muted-foreground">Get started by adding your first product</p>
    </div>
  );

  return (
    <>
      <DataTable data={products} columns={columns} keyExtractor={(p) => p.id} emptyState={emptyState} />
      <MobileCardList
        data={products}
        title={(p) => p.name}
        subtitle={(p) => p.description}
        fields={fields}
        actions={(p) => (
          <>
            <button
              onClick={() => onEdit(p)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span className="text-sm text-muted-foreground">Edit</span>
            </button>
            <button
              onClick={() => onDelete(p)}
              className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-status-error/10 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4 text-status-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span className="text-sm text-status-error">Delete</span>
            </button>
          </>
        )}
        keyExtractor={(p) => p.id}
        emptyState={emptyState}
      />
    </>
  );
}

function StatusBadge({ status }: { status: Product["status"] }) {
  const styles = {
    active: "bg-status-success/10 text-status-success",
    draft: "bg-status-warning/10 text-status-warning",
    archived: "bg-muted text-muted-foreground",
  };

  return (
    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
