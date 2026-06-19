import React from "react";
import SmoothScroll from "@/components/effects/SmoothScroll";
import SpaceBackground from "@/components/effects/SpaceBackground";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import Features from "@/components/sections/Features";
import AIDemo from "@/components/sections/AIDemo";
import HowItWorks from "@/components/sections/HowItWorks";
import SuccessStories from "@/components/sections/SuccessStories";
import Stats from "@/components/sections/Stats";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      {/* Interactive Space Starry Constellation Backdrop */}
      <SpaceBackground />

      {/* Premium Glass Sticky Navigation */}
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <Hero />

        {/* Trust / Partner Section */}
        <Trust />

        {/* Bento Grid Features Section */}
        <Features />

        {/* Interactive AI Playgound Demo */}
        <AIDemo />

        {/* Interactive Lifecycle Timeline */}
        <HowItWorks />

        {/* Success Stories Carousel */}
        <SuccessStories />

        {/* Analytics & Performance Dashboard Charts */}
        <Stats />

        {/* License & Pricing Plans */}
        <Pricing />

        {/* FAQ Center Accordion */}
        <FAQ />
      </main>

      {/* Multi-column Glow Footer */}
      <Footer />
    </SmoothScroll>
  );
}
