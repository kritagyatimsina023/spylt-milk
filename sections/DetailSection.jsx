import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import React from "react";
import FooterSection from "./FooterSection";

const DetailSection = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".heading", {
      type: "chars",
    });
    const paraSplit = SplitText.create(".font-paragraph", {
      type: "words lines ",
      linesClass: "paragraph-line",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".footer-section",
        start: "top top",
        end: "35% top",
        // markers: true,
        scrub: true,
      },
    });
    tl.from(titleSplit.chars, {
      yPercent: 140,
      stagger: 0.02,
      ease: "circ.out",
    })
      .to(".corner", {
        clipPath: "polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)",
        ease: "circ.out",
      })
      .from(paraSplit.words, {
        yPercent: 140,
        stagger: 0.02,
        ease: "circ.out",
      });
  }, []);

  return (
    <section className="footer-section overflow-hidden">
      <img src="/images/footer-dip.png" alt="" className="w-full" />
      <div className="relative flex  justify-center md:mt-5 items-center py-3">
        {/* SVG image */}
        <img src="/images/detail.svg" alt="" className="w-full " />
        {/* Headings overlayed on SVG */}
        <div className="absolute left-4 p-5 mt-4 md:p-0 md:mt-0  ">
          <div className="uppercase overflow-hidden">
            <h1 className="text-2xl heading xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-white leading-tight">
              Right around
            </h1>
          </div>
          <div
            style={{
              clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
            }}
            className="overflow-hidden corner rotate-2 sm:rotate-3 bg-light-brown uppercase inline-block w-fit mt-1"
          >
            <h1 className="text-2xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl pb-0.5 sm:pb-1 md:pb-2 lg:pb-3 px-1.5 sm:px-2 md:px-3 text-start font-bold leading-tight">
              the corner
            </h1>
          </div>
          <div className="overflow-hidden max-w-[250px] xs:max-w-[280px] sm:max-w-sm md:max-w-md leading-snug sm:leading-5 md:leading-6 mt-3 sm:mt-4 md:mt-6 lg:mt-8">
            <p className="text-white font-paragraph text-xs xs:text-base sm:text-lg md:text-xl lg:text-2xl">
              Buy our drinks at your local store or{" "}
              <br className="hidden sm:block" />
              get them delivered (to your door)
            </p>
          </div>
          <div className="max-w-xs my-2 sm:mt-3 md:mt-5 lg:mt-8 xl:mt-10">
            <button className="bg-[#222123] text-milk rounded-full px-3 xs:px-4 sm:px-6 md:px-8 lg:px-11 py-1 xs:py-1.5 sm:py-2 md:py-2.5 lg:py-3 uppercase text-[10px] xs:text-xs sm:text-sm md:text-base hover:bg-[#3a393b] transition-colors">
              find in stores
            </button>
          </div>
        </div>
      </div>
      <FooterSection />
    </section>
  );
};

export default DetailSection;
