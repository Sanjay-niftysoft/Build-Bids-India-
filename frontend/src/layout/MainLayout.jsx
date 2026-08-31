import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import QuickEnquiryWidget from "../shared/components/QuickEnquiryWidget.jsx";

export default function MainLayout() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-hidden w-full relative">
      <Header onOpenRequirementModal={() => setModalOpen(true)} />
      <main className="flex-1 overflow-x-hidden w-full relative pt-[112px]">
        <Outlet context={{ openRequirementModal: () => setModalOpen(true) }} />
      </main>
      <Footer />
      <QuickEnquiryWidget />
    </div>
  );
}
