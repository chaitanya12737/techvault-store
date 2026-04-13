import { Layout } from "@/components/Layout";
import { PageLoader } from "@/components/LoadingSpinner";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ProductsPage = lazy(() => import("@/pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage"));
const CartPage = lazy(() => import("@/pages/CartPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const CheckoutSuccessPage = lazy(() => import("@/pages/CheckoutSuccessPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const SignupPage = lazy(() => import("@/pages/SignupPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const OrdersPage = lazy(() => import("@/pages/OrdersPage"));
const OrderDetailPage = lazy(() => import("@/pages/OrderDetailPage"));

const rootRoute = createRootRoute({
  component: () => (
    <AuthProvider>
      <CartProvider>
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </Layout>
      </CartProvider>
    </AuthProvider>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
  validateSearch: (search: Record<string, string | undefined>) => ({
    q: search.q as string | undefined,
    category: search.category as string | undefined,
    sortBy: search.sortBy as string | undefined,
    minPrice: search.minPrice as string | undefined,
    maxPrice: search.maxPrice as string | undefined,
    minRating: search.minRating as string | undefined,
  }),
});
const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$productId",
  component: ProductDetailPage,
});
const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cart",
  component: CartPage,
});
const checkoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout",
  component: CheckoutPage,
});
const checkoutSuccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/checkout/success",
  component: CheckoutSuccessPage,
  validateSearch: (search: Record<string, string | undefined>) => ({
    order: search.order as string | undefined,
  }),
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/login",
  component: LoginPage,
  validateSearch: (search: Record<string, string | undefined>) => ({
    returnUrl: search.returnUrl as string | undefined,
  }),
});
const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/signup",
  component: SignupPage,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/dashboard",
  component: DashboardPage,
});
const ordersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/orders",
  component: OrdersPage,
});
const orderDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/account/orders/$orderId",
  component: OrderDetailPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  productsRoute,
  productDetailRoute,
  cartRoute,
  checkoutRoute,
  checkoutSuccessRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  ordersRoute,
  orderDetailRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
