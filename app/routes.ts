import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("links", "routes/links.tsx"),
  route("resources/healthcheck", "routes/resources.healthcheck.ts"),
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
