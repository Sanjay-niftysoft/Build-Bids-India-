import { Navigate, Outlet } from "react-router-dom";

/**
 * Guards private routes.
 * Wrap protected <Route> elements with this inside AppRouter.jsx:
 *
 *   <Route element={<ProtectedRoute isAllowed={isLoggedIn} />}>
 *     <Route path="/dashboard" element={<DashboardPage />} />
 *   </Route>
 *
 * Swap the isAllowed check below for your real auth logic
 * (context, redux, localStorage token, etc).
 */
export default function ProtectedRoute({
  isAllowed = true,
  redirectTo = "/login",
  children,
}) {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }

  // Supports being used with nested <Route> (Outlet) or wrapping a single child.
  return children ? children : <Outlet />;
}
