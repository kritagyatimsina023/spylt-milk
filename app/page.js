"use client";

import NavBar from "@/components/NavBar";
import BenefitSection from "@/sections/BenefitSection";
import DetailSection from "@/sections/DetailSection";
import FlavorSection from "@/sections/FlavorSection";
import FooterSection from "@/sections/FooterSection";
import HeroSection from "@/sections/HeroSection";
import MessageSession from "@/sections/MessageSession";
import NutrientsSection from "@/sections/NutrientsSection";
import TestimonialsSection from "@/sections/TestimonialsSection";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ScrollSmoother } from "gsap/ScrollSmoother";
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
export default function Home() {
  useGSAP(() => {
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 3,
      effects: true,
    });
  }, []);
  return (
    <main>
      <NavBar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HeroSection />
          <MessageSession />
          <FlavorSection />
          <NutrientsSection />
          <div>
            <BenefitSection />
            <TestimonialsSection />
          </div>
          <DetailSection />
        </div>
      </div>
    </main>
  );
}
