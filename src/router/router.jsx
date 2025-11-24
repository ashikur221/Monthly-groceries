import Dashboard from "@/components/admin/Dashboard";
import AdminLayout from "@/layout/AdminLayout";
import Layout from "@/layout/Layout";
import About from "@/pages/about/About";
import Blog from "@/pages/blog/Blog";
import BlogDetails from "@/pages/blogDetails/BlogDetails";
import Cart from "@/pages/cart/Cart";
import CheckoutPage from "@/pages/checkout/CheckoutPage";
import ContactUs from "@/pages/contact/ContactUs";
import Home from "@/pages/home/Home";
import ProductDetails from "@/pages/productDetails/ProductDetails";
import Shop from "@/pages/shop/Shop";
import HowShoppingWorks from "@/pages/shoppingWorks/HowShoppingWorks";
import WishList from "@/pages/wishlist/WishList";

import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about-us",
        element: <About />,
      },
      {
        path: "/how-shopping-works",
        element: <HowShoppingWorks />,
      },
      {
        path: "/blog",
        element: <Blog/>,
      },
      {
        path: "/blog/:id",
        element: <BlogDetails/>,
      },
      {
        path: "/contact",
        element: <ContactUs/>,
      },
      {
        path: "/shop",
        element: <Shop />,
      },
      {
        path: "/product-details/:id",
        element: <ProductDetails />,
      },
      {
        path: "/wishlist",
        element: <WishList/>,
      },
      {
        path: "/cart",
        element: <Cart/>,
      },
      {
        path: "/checkout",
        element: <CheckoutPage/>,
      },
    ],
  },
  // Admin routes
  {
    path: "/dashboard",
    element: <AdminLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />, // ✅ Fixed typo
      },
    ],
  },
]);

export default router;
