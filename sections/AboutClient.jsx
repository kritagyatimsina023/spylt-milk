"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";
gsap.registerPlugin(ScrollTrigger, SplitText);

const AboutClient = ({ text }) => {
  useGSAP(() => {
    const headingOne = SplitText.create(".headingOne", {
      type: "words lines",
      linesClass: "paragraph-line",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".headingOneDiv",
        start: "top 30%",
        end: "bottom bottom",
        scrub: 4,
        // markers: true,
      },
    });
    tl.fromTo(
      headingOne.words,
      { yPercent: 120 },
      {
        yPercent: 0,
        ease: "power2.out",
        stagger: 0.02,
        duration: 5,
      },
    ).to(headingOne.words, {
      yPercent: -120,
      ease: "power2.in",
      stagger: 0.02,
      duration: 5,
    });
  }, []);
  return (
    <div className="relative headingOneDiv z-40 flex flex-col items-center justify-center h-full text-white backdrop-blur-[2px] min-h-screen ">
      <div className="overflow-hidden headingOneInt">
        <h2 className="px-4 headingOne  font-bold  text-5xl md:text-6xl uppercase text-center">
          {text}
        </h2>
      </div>
    </div>
  );
};

export default AboutClient;
