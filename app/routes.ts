import { type RouteConfig, index, route } from "@react-router/dev/routes";
export default [
  index("routes/home.tsx"),
  route("spending", "routes/spendingRoute.tsx"),
  route("stats", "routes/statsRoute.tsx"),
  route("quantri", "routes/adminRoute.tsx"),
] satisfies RouteConfig;
