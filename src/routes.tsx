import type { ReactNode } from "react";
import { createBrowserRouter } from "react-router-dom";
import type {
  IndexRouteObject,
  NonIndexRouteObject,
} from "react-router-dom";
import DashboardRoute from "./pages/dashboard/route";

type RouteMeta = {
  name?: string;
  hideInMenu?: boolean;
  hideChildrenInMenu?: boolean;
  icon?: ReactNode;
  permissions?: string | string[] | boolean;
};

export type RouteItem =
  | (IndexRouteObject & RouteMeta)
  | (Omit<NonIndexRouteObject, "children"> &
      RouteMeta & {
        children?: RouteItem[];
      });

const routeItems: RouteItem[] = [
  {
    path: "/",
    element: <DashboardRoute />,
    name: "Dashboard",
  },
];

const router = createBrowserRouter(routeItems);

export default router;
