"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import ProductVisual from "./components/ProductVisual";
import Pillars from "./components/Pillars";
import Company from "./components/Company";
import SocialProof from "./components/SocialProof";
import DemoVideo from "./components/DemoVideo";
import DemoLauncher from "./components/DemoLauncher";
import InteractiveDemo from "./components/InteractiveDemo";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AmbientAudio from "./components/AmbientAudio";
import { StageId } from "./components/demo/DemoSidebar";

export default function Home() {
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoStage, setDemoStage] = useState<StageId>("onboarding");

  return (
    <div className="flex flex-col flex-1">
      <Navbar
        onLaunchDemo={() => {
          setDemoStage("onboarding");
          setDemoOpen(true);
        }}
      />
      <main className="flex-1">
        <Hero />
        <Problem />
        <ProductVisual />
        <Pillars />
        <Company />
        <SocialProof />
        <DemoVideo />
        <DemoLauncher
          onStartDemo={() => {
            setDemoStage("onboarding");
            setDemoOpen(true);
          }}
        />
        <CTA />
      </main>
      <Footer />
      <AmbientAudio />
      <InteractiveDemo
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        activeStage={demoStage}
        onStageChange={setDemoStage}
      />
    </div>
  );
}
