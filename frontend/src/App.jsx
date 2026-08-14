import AppRouter from "./router/AppRouter.jsx";
import ProtectedRoute from "./router/ProtectedRoute.jsx";
import ScrollToTop from "./router/ScrollToTop.jsx";

/**
 * App.jsx
 * Connects:
 * - router/AppRouter.jsx (Main Application Routing)
 * - router/ProtectedRoute.jsx (Exported/referenced for protected route guards)
 * - router/ScrollToTop.jsx (Scroll handler)
 *
 * Folder Structure:
 * - App.jsx -> AppRouter.jsx -> MainLayout.jsx -> Home (parent: components/Home/Home.jsx)
 * -> Home (child: shared/components/home/Home.jsx)
 */
export { ProtectedRoute, ScrollToTop };

function App() {
  return <AppRouter />;
}

export default App;
