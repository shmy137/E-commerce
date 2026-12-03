import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useProduct from "../hooks/useProdcut.js";
import useCart from "../hooks/useCart.js";
import useAuth from "../hooks/useAuth.js";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/productcard.jsx";

function ProductDetails() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: product, isLoading, error } = useProduct(id);

  const { addToCart, cartItems } = useCart();

  const [selectedSize, setSelectedSize] = useState("");
  const [message, setMessage] = useState("");

  const { data: products = [] } = useProducts();
  

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!product) return <p>Product not found</p>;

  const suggestedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const isAlreadyInCart = Boolean(
    selectedSize &&
    cartItems.some(
      (item) => item.id === product.id && item.size === selectedSize,
    ),
  );

  const handleAddToCart = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!selectedSize) {
      setMessage("Please select a size");
      return;
    }

    if (isAlreadyInCart) {
      setMessage("This product and size are already in your cart.");
      return;
    }

    const added = addToCart(product, selectedSize);
    setMessage(added ? "Product added to cart!" : " Out of Stock");
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-xl"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <p className="text-gray-500 mt-4">{product.description}</p>

          <h2 className="text-2xl font-bold mt-6">₹{product.price}</h2>

          <p className="mt-6 font-semibold">Select Size</p>

          <div className="flex gap-3 mt-3 flex-wrap">
            {product.sizes?.map((size) => (
              <button
                key={size}
                onClick={() => {
                  setSelectedSize(size);
                  setMessage("");
                }}
                className={`border px-4 py-2 rounded-lg ${
                  selectedSize === size
                    ? "bg-primary text-white"
                    : "border-gray-300"
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={isAlreadyInCart}
            className="mt-8 inline-flex w-full max-w-sm self-start items-center justify-center rounded-md bg-primary px-7 py-3.5 text-base font-semibold text-background transition-colors hover:bg-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          >
            {isAlreadyInCart ? "Already in Cart" : "Add to Cart"}
          </button>

          {message && <p className="mt-3 text-sm">{message}</p>}
        </div>
      </div>
      <div>
        {suggestedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl m-10 font-bold">You May Also Like</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6  mx-5">
              {suggestedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
