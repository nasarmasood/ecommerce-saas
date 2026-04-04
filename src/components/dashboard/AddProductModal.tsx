"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import type { Product } from "@/types/product";

const productSchema = Yup.object({
  name: Yup.string().min(2, "Name must be at least 2 characters").required("Product name is required"),
  description: Yup.string().min(10, "Description must be at least 10 characters").required("Description is required"),
  price: Yup.number().min(0.01, "Price must be greater than 0").required("Price is required"),
  stock: Yup.number().min(0, "Stock cannot be negative").required("Stock is required"),
  category: Yup.string().required("Category is required"),
  status: Yup.string().oneOf(["active", "draft", "archived"]).required("Status is required"),
});

interface AddProductModalProps {
  onClose: () => void;
  onAdd: (product: Omit<Product, "id">) => void;
  onEdit?: (product: Product) => void;
  product?: Product;
}

export default function AddProductModal({ onClose, onAdd, onEdit, product }: AddProductModalProps) {
  const isEditMode = !!product;

  const formik = useFormik({
    initialValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price ? String(product.price) : "",
      stock: product?.stock ? String(product.stock) : "",
      category: product?.category || "",
      status: product?.status || "active",
    },
    validationSchema: productSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      const productData = {
        name: values.name,
        description: values.description,
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category,
        status: values.status as Product["status"],
      };

      if (isEditMode && product) {
        onEdit?.({ ...productData, id: product.id });
      } else {
        onAdd(productData);
      }
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">{isEditMode ? "Edit Product" : "Add New Product"}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
            >
              <svg className="w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Product Name *
              </label>
              <input
                type="text"
                id="name"
                {...formik.getFieldProps("name")}
                placeholder="Enter product name"
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                  formik.touched.name && formik.errors.name ? "border-status-error" : "border-border"
                }`}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="mt-1 text-sm text-status-error">{formik.errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                Description *
              </label>
              <textarea
                id="description"
                {...formik.getFieldProps("description")}
                rows={3}
                placeholder="Enter product description"
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors resize-none ${
                  formik.touched.description && formik.errors.description ? "border-status-error" : "border-border"
                }`}
              />
              {formik.touched.description && formik.errors.description && (
                <p className="mt-1 text-sm text-status-error">{formik.errors.description}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="price" className="block text-sm font-medium text-foreground mb-2">
                  Price ($) *
                </label>
                <input
                  type="number"
                  id="price"
                  {...formik.getFieldProps("price")}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.price && formik.errors.price ? "border-status-error" : "border-border"
                  }`}
                />
                {formik.touched.price && formik.errors.price && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.price}</p>
                )}
              </div>
              <div>
                <label htmlFor="stock" className="block text-sm font-medium text-foreground mb-2">
                  Stock *
                </label>
                <input
                  type="number"
                  id="stock"
                  {...formik.getFieldProps("stock")}
                  placeholder="0"
                  min="0"
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.stock && formik.errors.stock ? "border-status-error" : "border-border"
                  }`}
                />
                {formik.touched.stock && formik.errors.stock && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.stock}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  {...formik.getFieldProps("category")}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.category && formik.errors.category ? "border-status-error" : "border-border"
                  }`}
                >
                  <option value="">Select category</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Home & Garden">Home & Garden</option>
                  <option value="Sports">Sports</option>
                </select>
                {formik.touched.category && formik.errors.category && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.category}</p>
                )}
              </div>
              <div>
                <label htmlFor="status" className="block text-sm font-medium text-foreground mb-2">
                  Status *
                </label>
                <select
                  id="status"
                  {...formik.getFieldProps("status")}
                  className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-purple/20 focus:border-accent-purple transition-colors ${
                    formik.touched.status && formik.errors.status ? "border-status-error" : "border-border"
                  }`}
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
                {formik.touched.status && formik.errors.status && (
                  <p className="mt-1 text-sm text-status-error">{formik.errors.status}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="flex-1 px-4 py-2.5 bg-accent-purple text-white font-medium rounded-lg hover:bg-accent-purple/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {formik.isSubmitting ? (isEditMode ? "Saving..." : "Adding...") : (isEditMode ? "Save Changes" : "Add Product")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
