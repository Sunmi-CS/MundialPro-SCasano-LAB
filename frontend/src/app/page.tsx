"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { PointsSection } from "@/components/PointsSection";
import { LeaderboardSection } from "@/components/LeaderboardSection";
import { RoomsSection } from "@/components/RoomsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { LoginModal } from "@/components/LoginModal";
import { RegisterModal } from "@/components/RegisterModal";

export default function Home() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const openLogin = () => { setShowRegister(false); setShowLogin(true); };
  const openRegister = () => { setShowLogin(false); setShowRegister(true); };

  const scrollToRanking = () => {
    const el = document.getElementById("ranking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar onLogin={openLogin} onRegister={openRegister} />

      <HeroSection onRegister={openRegister} onRanking={scrollToRanking} />
      <FeaturesSection />
      <HowItWorksSection />
      <PointsSection />
      <LeaderboardSection />
      <RoomsSection />
      <CTASection onRegister={openRegister} onLogin={openLogin} />
      <Footer />

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={openRegister}
        />
      )}
      {showRegister && (
        <RegisterModal
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={openLogin}
        />
      )}
    </div>
  );
}
