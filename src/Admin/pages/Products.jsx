
import React, { useState } from "react";
import useAdminProduct from "../hooks/useProduct";
import useUpdateProduct from "../hooks/useUpdate";

function Products() {
  const {
    data: products = [],
    isLoading,
    error,
  } = useAdminProduct();

  const {
    mutate,
    isPending,
    error: updateError,
  } = useUpdateProduct();

  const [selectedProduct, setSelectedProduct] = useState(null);

  // Select product and open modal
  function handleEdit(product) {
    setSelectedProduct({ ...product });
  }

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setSelectedProduct((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  }

  // Update product
  function handleSubmit(e) {
    e.preventDefault();

    const { id, ...updatedData } = selectedProduct;

    mutate(
      { id, updatedData },
      {
        onSuccess: () => {
          setSelectedProduct(null);
        },
      }
    );
  }

  if (isLoading) return <p>Loading products...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Products
      </h1>

      {/* Products List */}
      {products.map((product) => (
        <div
          key={product.id}
          className="mb-4 flex items-center justify-between rounded-lg border p-4"
        >
          <div className="flex items-center gap-4">
            <img
              src={product.image}
              alt={product.name}
              width="80"
              className="rounded"
            />

            <div>
              <h2 className="font-semibold">
                {product.name}
              </h2>

              <p>Price: {product.price}</p>
              <p>Category: {product.category}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleEdit(product)}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Edit
          </button>
        </div>
      ))}

      {/* Edit Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Edit Product
              </h2>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="text-2xl text-gray-500 hover:text-red-600"
              >
                &times;
              </button>
            </div>

            {/* Edit Form */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Product Name */}
              <div>
                <label className="mb-1 block font-medium">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={selectedProduct.name || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg border p-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="mb-1 block font-medium">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={selectedProduct.price ?? ""}
                  onChange={handleChange}
                  className="w-full rounded-lg border p-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-1 block font-medium">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  value={selectedProduct.category || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg border p-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="mb-1 block font-medium">
                  Image URL
                </label>

                <input
                  type="text"
                  name="image"
                  value={selectedProduct.image || ""}
                  onChange={handleChange}
                  className="w-full rounded-lg border p-2 outline-none focus:border-blue-500"
                />
              </div>

              {/* Error */}
              {updateError && (
                <p className="text-sm text-red-600">
                  {updateError.message}
                </p>
              )}

              {/* Modal Buttons */}
              <div className="flex justify-end gap-3 pt-4">

                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Products;
