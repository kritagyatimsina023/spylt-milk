"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const VideoPinSecond = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isMobile = useMediaQuery({ query: "(max-width:768px)" });
  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".vd-pin-section",
          start: "top top",
          end: "+=200%",
          scrub: 1.5,
          pin: true,
          // markers: true,
        },
      });

      if (!isMobile) {
        tl.to(".video-box", {
          clipPath: "circle(100% at 50% 50%)",
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [mounted, isMobile] },
  );

  if (!mounted) return null;

  return (
    <section className="vd-pin-section">
      <div
        style={{
          clipPath: isMobile
            ? "circle(100% at 50% 50%)"
            : "circle(6% at 50% 50%)",
        }}
        className="size-full video-box"
      >
        <video
          className=""
          src="/videos/chocolates/chocolate-vid.mp4"
          playsInline
          muted
          loop
          autoPlay
        />
        {/* <div className="abs-center md:scale-100 scale-200">
          <img src="/images/circle-text.svg" alt="" className="spin-circle" />
          <div className="play-btn">
            <img
              src="/images/play.svg"
              className="size-[3vw] ml-[.5vw]"
              alt=""
            />
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default VideoPinSecond;
