"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import VideoPinSecond from "../VideoPinSecond";

const ChocolateThird = ({
  flavor,
  chugColor,
  delightColor,
  bgFlavorColor,
  videosSub,
  bgImg,
}) => {
  const slideRef = useRef(null);

  useGSAP(() => {
    const scrollAmount = slideRef.current.scrollWidth - window.innerWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".choco-scroll",
        start: "2% top",
        end: `+=${scrollAmount + 2000}px`,
        scrub: true,
        pin: true,
        // markers: true,
      },
    });

    tl.to(".para", {
      x: `-${scrollAmount + 1000}px`,
      ease: "power1.out",
      opacity: 0,
    }).to(
      ".vid",
      {
        clipPath: "circle(150vmax at 50% 50%)",
        ease: "power2.inOut",
        opacity: 1,
      },
      "<",
    );
  }, []);
  return (
    <section
      ref={slideRef}
      style={{
        backgroundColor: bgFlavorColor,
      }}
      className="h-screen choco-scroll relative z-40 bg-[#563424] overflow-hidden"
    >
      <img src={bgImg} alt="" />

      <div className=" mt-10  z-20  abs-center   flex items-center justify-start w-screen  overflow-hidden">
        <div
          className="flex para items-center space-x-3 uppercase md:text-[15em]  font-bold text-8xl 
        leading-none flex-nowrap w-[270vw] pl-[10vw]"
        >
          <span
            style={{
              color: chugColor,
            }}
            className={` shrink-0`}
          >
            chug
          </span>
          <span className="text-white shrink-0">spylt</span>
          <span className="text-white shrink-0">with</span>
          <span
            style={{
              color: delightColor,
            }}
            className=" shrink-0"
          >
            delight
          </span>

          {/* <div className="relative ">
            <VideoPinSecond />
          </div> */}
          {/* <div
            style={{ clipPath: "circle(2% at 50% 50%)" }}
            className="vid fixed inset-0 z-50 overflow-hidden"
          >
            <video
              src="/videos/chocolates/chocolate-vid.mp4"
              autoPlay
              muted
              loop
              className="w-full h-full object-cover"
            />
          </div> */}
        </div>
      </div>
      <div
        style={{
          clipPath: "circle(5% at 50% 50%)",
        }}
        className="vid fixed opacity-5 inset-0 z-10 w-screen h-screen overflow-hidden pointer-events-none"
      >
        <video
          src={videosSub}
          autoPlay
          playsInline
          muted
          loop
          className="object-cover w-full h-full"
        ></video>
      </div>
    </section>
  );
};

export default ChocolateThird;
