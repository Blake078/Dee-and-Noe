import { type RouteConfig, index, route } from "@react-router/dev/routes";
export default [
  index("routes/home.tsx"),
  route("products", "routes/products.tsx"),
  route("products/:slug", "routes/product.tsx"),
  route("specials", "routes/specials.tsx"),
  route("deli-grill", "routes/deli-grill.tsx"),
  route("branches", "routes/branches.tsx"),
  route("about-contact", "routes/about-contact.tsx"),
  route("design-system", "routes/design-system.tsx"),
] satisfies RouteConfig;
