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
import BuilderBids from "../components/Builderbids/Builderbids.jsx";
import SubContractorBids from "../components/Subcontractorbidswrapper/Subcontractorbidswrapper.jsx";
import Manpower from "../components/ManPower/Manpower";
import BuilderBidRegistration from "../components/BuilderBidRegistration/BuilderBidRegistration.jsx";
import ContractorRegistration from "../components/ContractorRegistration/ContractorRegistration.jsx";
import LabourSupplierRegistration from "../components/LabourSupplierRegistration/LabourSupplierRegistration.jsx";
import MaterialSupplierRegistration from "../components/MaterialSupplierRegistration/MaterialSupplierRegistration.jsx";
import EquipmentRentalRegistration from "../components/EquipmentRentalRegistration/EquipmentRentalRegistration.jsx";
import ConsultantRegistration from "../components/ConsultantRegistration/ConsultantRegistration.jsx";
import TenderSubmission from "../components/TenderSubmission/TenderSubmission.jsx";
import ContractorBidSubmission from "../components/ContractorBidSubmission/ContractorBidSubmission.jsx";
import ManpowerRequirementRegistration from "../components/ManpowerRequirementRegistration/ManpowerRequirementRegistration.jsx";

/**
 * AppRouter.jsx
 * Connects -> App.jsx (parent)
 * Mounts   -> ScrollToTop.jsx (resets scroll on every route change)
 * Guards   -> ProtectedRoute.jsx (wraps any route that needs auth)
 * Renders  -> MainLayout.jsx (Header + <Outlet /> + Footer) for public pages
 */
export default function AppRouter() {
  return (
    <BrowserRouter>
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
          <Route path="/bids/builder" element={<BuilderBids />} />
          <Route path="/bids/sub-contractor" element={<SubContractorBids />} />
          <Route path="/ManPower" element={<Manpower />} />

          {/* Registration routes */}
          <Route path="/BuilderBidRegistration" element={<BuilderBidRegistration />} />
          {/* <Route path="/registration/builder-bid" element={<BuilderBidRegistration />} /> */}
          <Route path="/registration/sub-contractor-bid" element={<ContractorRegistration />} />
          <Route path="/registration/manpower-requirement" element={<ManpowerRequirementRegistration />} />
          <Route path="/registration/manpower-supply" element={<LabourSupplierRegistration />} />
          <Route path="/registration/material-supply" element={<MaterialSupplierRegistration />} />
          <Route path="/registration/equipment-rental" element={<EquipmentRentalRegistration />} />
          <Route path="/registration/consultant" element={<ConsultantRegistration />} />
          <Route path="/tender-submission" element={<TenderSubmission />} />
          <Route path="/contractor-bid-submission" element={<ContractorBidSubmission />} />

          {/* Wildcard — any unknown path shows Coming Soon */}
          <Route path="*" element={<ComingSoon />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
