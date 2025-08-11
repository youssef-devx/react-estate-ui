import { type RouteConfig, layout, index, route, prefix } from "@react-router/dev/routes";

export default [
  // index("routes/home.tsx"),
  // route("about", "./routes/about.tsx"),
  // route("contact", "./routes/contact.tsx"),
  // route("agents", "./routes/agents.tsx"),
  // route("profile", "./routes/profile.tsx"),

  layout("./routes/layout.tsx", [
    index("routes/home.tsx"),
    route("about", "./routes/about.tsx"),
    route("contact", "./routes/contact.tsx"),
    route("agents", "./routes/agents.tsx"),
    route("profile", "./routes/profile.tsx"),
    route("register", "./routes/register.tsx"),
    route("login", "./routes/login.tsx"),
    // route("property:id", "./routes/property-page.tsx"),
  ]),


  ...prefix("property", [
    route(":id", "./routes/property-page.tsx"),
  ]),
] satisfies RouteConfig;
