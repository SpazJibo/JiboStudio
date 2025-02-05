import { type RouteConfig, index, layout } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

const rootRoutes = await flatRoutes({ ignoredRouteFiles: ["routes/home.tsx"] });

const routes = await flatRoutes({ rootDirectory: "routes/blog/" });

const blogRoutes = routes.map((route) => {
  return {
    id: route.id,
    file: route.file,
    path: route.file.includes("mdx") ? "blog/" + route.path : route.path,
    index: undefined,
    caseSensitive: undefined,
  };
});

console.log("!!! blog routes: ", blogRoutes);
export default [
  layout("layouts/Layout.tsx", [
    index("./routes/home.tsx"),
    ...rootRoutes,
    ...blogRoutes,
  ]),
] satisfies RouteConfig;
