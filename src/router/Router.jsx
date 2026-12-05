import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Navbar from "../components/Navbar.jsx";
import Products from "../pages/Products.jsx";
import Footer from "../pages/Footer.jsx";
import FeaturedProducts from "../pages/FeaturedProducts.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Register from "../pages/Register.jsx";
import Login from "../pages/Login.jsx";
import Cart from "../pages/Cart.jsx";
import Profile from "../pages/Profile.jsx";
import ScrolltoTop from "../components/scrolltoTop.jsx";
import About from "../pages/About.jsx";
import NotFound from "../pages/NotFound.jsx";
import Checkout from "../pages/Checkout.jsx";
import OrderSuccess from "../pages/OrderSuccess.jsx";
import Orders from "../pages/Order.jsx";
import Wishlist from "../pages/Wishlist.jsx";
import PublicRoute from "../components/PublicRoute.jsx";
import AdminLogin from "../Admin/pages/AdminLogin.jsx";
import AdminDashboard from "../Admin/pages/AdminDashboard.jsx";
import AdminLayout from "../Admin/pages/Layout.jsx";
import AdminProducts from "../Admin/pages/Products.jsx";
import AdminOrders from "../Admin/pages/Orders.jsx";
import AdminCustomers from "../Admin/pages/Customers.jsx";
import AdminProtectedRoute from "../Admin/components/AdminProtectedRoute.jsx";
import Dashboard from "../Admin/pages/AdminDashboard.jsx";
import Customers from "../Admin/pages/Customers.jsx";

function Router() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  return (
    <div>
      <ScrolltoTop />
      {!isAdminRoute && <Navbar />}
      <main className={isAdminRoute ? "" : "pt-16"}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <FeaturedProducts />
                <Footer />
              </>
            }
          />

          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/cart" element={<Cart />} />

          <Route path="/wishlist" element={<Wishlist />} />

          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* <Route path="/register" element={<Register />} /> */}
          {/* <Route path="/login" element={<Login />} /> */}

          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/orders" element={<Orders />} />

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace   />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="customers" element={<Customers />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default Router;
