import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { Billing } from "./pages/Billing";
import { Purchases } from "./pages/Purchases";
import { Customers } from "./pages/Customers";
import { Khata } from "./pages/Khata";
import { Reports } from "./pages/Reports";
import { HowToUse } from "./pages/HowToUse";
import { Products } from "./pages/Products";
import { StockAdjustments } from "./pages/StockAdjustments";
import { Admin } from "./pages/Admin";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/app",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "billing", element: <Billing /> },
      { path: "purchases", element: <Purchases /> },
      { path: "customers", element: <Customers /> },
      { path: "khata", element: <Khata /> },
      { path: "reports", element: <Reports /> },
      { path: "how-to-use", element: <HowToUse /> },
      { path: "products", element: <Products /> },
      { path: "stock-adjustments", element: <StockAdjustments /> },
      { path: "admin", element: <Admin /> },
    ],
  },
]);
