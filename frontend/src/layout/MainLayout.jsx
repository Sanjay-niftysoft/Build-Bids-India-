import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import RequirementModal from "../shared/components/home/Home.jsx";

export default function MainLayout() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header onOpenRequirementModal={() => setModalOpen(true)} />
      <main className="flex-1">
        <Outlet context={{ openRequirementModal: () => setModalOpen(true) }} />
      </main>
      <Footer />
    </div>
  );
}
