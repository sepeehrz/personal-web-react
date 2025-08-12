import { useEffect, useState } from "react";
import { useRoutes, type RouteObject } from "react-router-dom";

type RouteModule = { default: RouteObject[] };

const routesModules: Record<string, () => Promise<RouteModule>> =
  import.meta.glob("../../modules/**/routes.tsx") as Record<
    string,
    () => Promise<RouteModule>
  >;

const AppRoutes: React.FC = () => {
  const [routes, setRoutes] = useState<RouteObject[]>([]);

  useEffect(() => {
    (async () => {
      const loadedRoutes: RouteObject[] = [];
      for (const key in routesModules) {
        const module: RouteModule = await routesModules[key]();
        loadedRoutes.push(...module.default);
      }
      setRoutes(loadedRoutes);
    })();
  }, []);

  return useRoutes(routes);
};

export default AppRoutes;
