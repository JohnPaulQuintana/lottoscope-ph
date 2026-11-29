
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router";

import LandingPage from "./pages/LandingPage";
import PlatformLayout from "./layouts/PlatformLayout";
import PlatformPage from "./pages/PlatformPage";
import DrawResultsPage from "./pages/DrawResultsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import PredictionsPage from "./pages/PredictionsPage";
import CombinationAnalyzerPage from "./pages/CombinationAnalyzerPage";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});

const platformLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/app",
  component: PlatformLayout,
});

const overviewRoute = createRoute({
  getParentRoute: () => platformLayoutRoute,
  path: "/",
  component: PlatformPage,
});

const drawResultsRoute = createRoute({
  getParentRoute: () => platformLayoutRoute,
  path: "/results",
  component: DrawResultsPage,
});

const analyticsRoute = createRoute({
  getParentRoute: () => platformLayoutRoute,
  path: "/analytics",
  component: AnalyticsPage,
});

const predictionsRoute = createRoute({
  getParentRoute: () => platformLayoutRoute,
  path: "/predictions",
  component: PredictionsPage,
});

const analyzerRoute = createRoute({
  getParentRoute: () => platformLayoutRoute,
  path: "/analyzer",
  component: CombinationAnalyzerPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  platformLayoutRoute.addChildren([
    overviewRoute,
    drawResultsRoute,
    analyticsRoute,
    predictionsRoute,
    analyzerRoute
  ]),
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
