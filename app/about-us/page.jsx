"use client";
import AboutClient from "@/sections/AboutClient";
import BrandSection from "@/sections/BrandSection";
import FooterSection from "@/sections/FooterSection";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger, SplitText } from "gsap/all";
import React from "react";
gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);

const AboutUs = () => {
  //   useGSAP(() => {
  //     ScrollSmoother.create({
  //       wrapper: "#smooth-wrapper",
  //       content: "#smooth-content",
  //       smooth: 3,
  //       effects: true,
  //     });
  //   }, []);
  useGSAP(() => {
    const headingTwo = SplitText.create(".headingTwo", {
      type: "words lines",
      linesClass: "paragraph-line",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".headingTwoDiv",
        start: "top 30%",
        end: "bottom bottom",
        scrub: 4,
        // pin: true,
        // markers: true,
      },
    });
    tl.fromTo(
      headingTwo.words,
      { yPercent: 120 },
      {
        yPercent: 0,
        ease: "power2.out",
        stagger: 0.02,
        duration: 5,
      },
    ).to(headingTwo.words, {
      yPercent: -120,
      ease: "power2.in",
      stagger: 0.02,
      duration: 5,
    });
  }, []);

  return (
    <section className="min-h-screen relative z-30">
      <div className="w-screen h-full fixed z-30 ">
        <img
          className="w-full h-full object-cover"
          src="/About/about.webp"
          alt=""
        />
      </div>
      <div className="relative z-30 flex flex-col items-center justify-center h-full text-white  min-h-screen">
        <h1 className="text-6xl uppercase absolute bottom-30 font-bold">
          About Spylt
        </h1>
      </div>
      {/* <div className="relative headingOneDiv z-50 flex flex-col items-center justify-center h-full text-white backdrop-blur-[2px]  min-h-screen">
        <div className="overflow-hidden bg-amber-300/10 headingOneInt">
          <h2 className="px-4 headingOne  font-bold  text-5xl md:text-6xl uppercase text-center">
            Back in the day, you'd catch us at the skatepark, football field, or
            bombing down slopes—we just couldn't sit still. And one thing was
            guaranteed: we were chugging chocolate milk.
          </h2>
        </div>
      </div> */}
      <AboutClient
        text={` Back in the day, you'd catch us at the skatepark, football field, or
            bombing down slopes—we just couldn't sit still. And one thing was
            guaranteed: we were chugging chocolate milk.`}
      />
      <div className="relative z-40 headingTwoDiv flex flex-col items-center justify-center h-full text-white backdrop-blur-[2px] min-h-screen ">
        <div className="overflow-hidden">
          <h2 className="px-4 font-bold headingTwo  text-5xl md:text-6xl uppercase text-center">
            Now, we're a bit older but still all about milking the most out of
            life. SPYLT takes us down memory lane, fueling our bodies with high
            protein, caffeine,and no sugar. Let's keep the good times rolling!
          </h2>
        </div>
      </div>
      <BrandSection />
      <div className="relative z-40">
        <img className="bg-[#222123]" src="/images/footer-dip.png" alt="" />
        <FooterSection />
      </div>
    </section>
  );
};

export default AboutUs;
