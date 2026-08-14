import { BrowserRouter, Routes, Route } from "react-router-dom";

import ScrollToTop from "./ScrollToTop.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

import MainLayout from "../layout/MainLayout.jsx";

import Home from "../components/Home/Home.jsx";
import About from "../components/About/About.jsx";
import Services from "../components/Services/Services.jsx";
import Contact from "../components/Contact/Contact.jsx";
import Blog from "../components/Blog/Blog.jsx";
import ComingSoon from "../components/ComingSoon/ComingSoon.jsx";

/**
 * AppRouter.jsx
 * Connects -> App.jsx (parent)
 * Mounts   -> ScrollToTop.jsx (resets scroll on every route change)
 * Guards   -> ProtectedRoute.jsx (wraps any route that needs auth)
 * Renders  -> MainLayout.jsx (Header + <Outlet /> + Footer) for public pages
 */
export default function AppRouter() {
  return (
    <BrowserRouter >
    {/* <BrowserRouter basename="/demo"> */}
      <ScrollToTop />
      <Routes>
        {/* Public routes, all sharing the Header/Footer layout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Services />} />
          <Route path="/procurement" element={<Services />} />
          <Route path="/how-it-works" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Bid routes */}
          <Route path="/bids/builder" element={<ComingSoon />} />
          <Route path="/bids/sub-contractor" element={<ComingSoon />} />
          <Route path="/ManPower" element={<ComingSoon />} />

          {/* Registration routes */}
          <Route path="/registration/builder-bid" element={<ComingSoon />} />
          <Route path="/registration/sub-contractor-bid" element={<ComingSoon />} />
          <Route path="/registration/manpower-requirement" element={<ComingSoon />} />
          <Route path="/registration/manpower-supply" element={<ComingSoon />} />
          <Route path="/registration/material-supply" element={<ComingSoon />} />

          {/* Wildcard — any unknown path shows Coming Soon */}
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
