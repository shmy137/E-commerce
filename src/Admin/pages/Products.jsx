import React, { useState } from "react";
import useAdminProduct from "../hooks/useProduct";
import useUpdateProduct from "../hooks/useUpdate";
import Search from "../components/Search";

function Products() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const limit = 5;

  const { data, isLoading, error, isPlaceholderData } = useAdminProduct(
    page,
    limit,
    search,
  );

  const { data: allProductsData } = useAdminProduct(1, 10000, "");

  const products = data?.data || [];
   const allProducts = allProductsData?.data || [];
  const totalPages = data?.pages || 1;
  const totalProducts = data?.items || 0;

  const { mutate, isPending, error: updateError } = useUpdateProduct();

  const [selectedProduct, setSelectedProduct] = useState(null);

  function handleEdit(product) {
    setSelectedProduct({ ...product });
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setSelectedProduct((prev) => ({
      ...prev,
      [name]: name === "price" || name === "quantity" ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { id, ...updatedData } = selectedProduct;

    mutate(
      { id, updatedData },
      {
        onSuccess: () => {
          setSelectedProduct(null);
        },
      },
    );
  }

  if (isLoading) {
    return <p className="p-6 text-gray-500">Loading products...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error.message}</p>;
  }

  const totalStock = allProducts.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0,
  );

  const lowStock = products.filter((product) => {
    const quantity = Number(product.quantity || 0);
    return quantity > 0 && quantity <= 5;
  }).length;

  const outOfStock = products.filter(
    (product) => Number(product.quantity || 0) <= 0,
  ).length;

  function getStockStatus(quantity) {
    if (quantity <= 0) return "out";
    if (quantity <= 5) return "low";
    return "available";
  }

  return (
    <div className="min-h-full bg-gray-50 p-6">
      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your store products and inventory.
        </p>
      </div>

      {/* Stock Summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Products</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">
            {totalProducts}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Stock</p>
          <h3 className="mt-2 text-2xl font-bold text-blue-600">
            {totalStock}
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            Units available across products
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Stock Alerts</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-2xl font-bold text-amber-600">
              {lowStock}
            </span>
            <span className="text-sm text-gray-500">Low</span>
            <span className="text-2xl font-bold text-red-600">
              {outOfStock}
            </span>
            <span className="text-sm text-gray-500">Out</span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-800">All Products</h2>
            <Search
              search={search}
              setSearch={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder="Search product names..."
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] whitespace-nowrap text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-100 text-gray-600">
                <th className="px-6 py-4 text-left font-semibold">Product</th>
                <th className="px-6 py-4 text-left font-semibold">Category</th>
                <th className="px-6 py-4 text-left font-semibold">Price</th>
                <th className="px-6 py-4 text-left font-semibold">Stock</th>
                <th className="px-6 py-4 text-center font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {products.length > 0 ? (
                products.map((product) => {
                  const quantity = Number(product.quantity || 0);
                  const status = getStockStatus(quantity);

                  const stockColor =
                    status === "out"
                      ? "text-red-600"
                      : status === "low"
                        ? "text-amber-600"
                        : "text-green-600";

                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg border border-gray-200 object-cover"
                          />

                          <span className="font-semibold text-gray-800">
                            {product.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {product.category}
                      </td>

                      <td className="px-6 py-4 font-semibold text-gray-800">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </td>

                      <td className={`px-6 py-4 font-semibold ${stockColor}`}>
                        {quantity} units
                      </td>

                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            status === "available"
                              ? "bg-green-50 text-green-600"
                              : status === "low"
                                ? "bg-yellow-50 text-yellow-700"
                                : "bg-red-50 text-red-600"
                          }`}
                        >
                          {status === "available"
                            ? "In Stock"
                            : status === "low"
                              ? "Low Stock"
                              : "Out of Stock"}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleEdit(product)}
                          className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-10 text-center text-gray-500"
                  >
                    {search ? "No products match your search." : "No products found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Product Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Edit Product
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Update product information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg px-3 py-2 text-xl text-gray-500 transition hover:bg-red-50 hover:text-red-500"
              >
                &times;
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: "Product Name", name: "name", type: "text" },
                { label: "Price", name: "price", type: "number" },
                { label: "Quantity", name: "quantity", type: "number" },
                { label: "Category", name: "category", type: "text" },
                { label: "Image URL", name: "image", type: "text" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>

                  <input
                    type={field.type}
                    name={field.name}
                    min={
                      field.name === "price" || field.name === "quantity"
                        ? "0"
                        : undefined
                    }
                    value={selectedProduct[field.name] ?? ""}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              ))}

              {updateError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {updateError.message}
                </p>
              )}

              {/* Modal Actions */}
              <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Page <span className="font-semibold text-gray-800">{page}</span> of{" "}
          <span className="font-semibold text-gray-800">{totalPages}</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={page === 1 || isPlaceholderData}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={page >= totalPages || isPlaceholderData}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Products;
