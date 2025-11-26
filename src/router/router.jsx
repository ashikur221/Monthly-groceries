import ClientOrder from "@/components/admin/ClientOrder";
import Dashboard from "@/components/admin/Dashboard";
import ManageAddress from "@/components/admin/ManageAddress";
import OrderHistory from "@/components/admin/OrderHistory";
import PasswordManager from "@/components/admin/PasswordManager";
import PaymentMethod from "@/components/admin/PaymentMethod";
import AdminLayout from "@/layout/AdminLayout";
import ClientDashboardLayout from "@/layout/ClientDashboardLayout";
import Layout from "@/layout/Layout";
import About from "@/pages/about/About";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import OtpForm from "@/pages/auth/OtpForm";
import PasswordReset from "@/pages/auth/PasswordReset";
import SignIn from "@/pages/auth/SignIn";
import SignUp from "@/pages/auth/SignUp";
import Blog from "@/pages/blog/Blog";
import BlogDetails from "@/pages/blogDetails/BlogDetails";
import Cart from "@/pages/cart/Cart";
import CheckoutPage from "@/pages/checkout/CheckoutPage";
import ContactUs from "@/pages/contact/ContactUs";
import DeliveryArea from "@/pages/deliveryArea/DeliveryArea";
import ErrorPage from "@/pages/ErrorPage";
import Home from "@/pages/home/Home";
import ProductDetails from "@/pages/productDetails/ProductDetails";
import Shop from "@/pages/shop/Shop";
import HowShoppingWorks from "@/pages/shoppingWorks/HowShoppingWorks";
import WishList from "@/pages/wishlist/WishList";

import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([

  // frontline pages routes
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
        element: <Blog />,
      },
      {
        path: "/blog/:id",
        element: <BlogDetails />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/products",
        element: <Shop />,
      },
      {
        path: "/delivery-area",
        element: <DeliveryArea />,
      },
      {
        path: "/product-details/:id",
        element: <ProductDetails />,
      },
      {
        path: "/wishlist",
        element: <WishList />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/auth/sign-in",
        element: <SignIn/>,
      },
      {
        path: "/auth/sign-up",
        element: <SignUp/>,
      },
      {
        path: "/auth/otp",
        element: <OtpForm/>,
      },
      {
        path: "/auth/forgot-password",
        element: <ForgotPassword/>,
      },
      {
        path: "/auth/password-reset",
        element: <PasswordReset/>,
      },
    ],
  },
  // client Dashboard routes
  {
    path: "/dashboard",
    element: <ClientDashboardLayout />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "my-orders",
        element: <ClientOrder />
      },
      {
        path: "orders-history",
        element: <OrderHistory />
      },
      {
        path: "manage-address",
        element: <ManageAddress />
      },
      {
        path: "payment-method",
        element: <PaymentMethod />
      },
      {
        path: "password-manager",
        element: <PasswordManager />
      }
    ],
  },
  {
    path: "*",
    element: <ErrorPage />
  }
]);

export default router;
