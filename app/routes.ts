import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("explore", "routes/explore.tsx"),
  route("portfolio", "routes/portfolio.tsx"),
  route("sandbox", "routes/sandbox.tsx"),
  route("auth", "routes/auth.tsx"),
] satisfies RouteConfig;
