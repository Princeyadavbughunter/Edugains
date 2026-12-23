"use client";

import { useState } from "react";
import { AuthCallModal, type ModalMode } from "@/components/AuthCallModal";
import { CaseStudySection } from "@/components/CaseStudySection";
import { EnquirySection } from "@/components/EnquirySection";
import { FeeSection } from "@/components/FeeSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JourneySection } from "@/components/JourneySection";
import { ServicesSection } from "@/components/ServicesSection";

export default function Home() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  return (
    <div className="min-h-screen bg-[#f2f0ed]">
      <HeroSection onOpenModal={(mode) => setModalMode(mode)} />
      <ServicesSection onOpenModal={(mode) => setModalMode(mode)} />
      <JourneySection />
      <EnquirySection />
      <FeeSection onOpenModal={(mode) => setModalMode(mode)} />
      <CaseStudySection />
      <Footer />
      <AuthCallModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
