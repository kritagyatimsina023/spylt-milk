import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";

const ExploreMarqueel = () => {
  const spinRef = useRef(null);
  useGSAP(() => {
    const el = spinRef.current;
    const width = el.scrollWidth / 2;

    gsap.fromTo(
      el,
      { x: 0 },
      {
        x: -width,
        duration: 25,
        ease: "linear",
        repeat: -1,
      },
    );
  }, []);
  return (
    <div className=" mt-20 md:mt-5 py-4 flex  h-fit  overflow-hidden w-full">
      <div ref={spinRef} className="flex w-max gap-8  whitespace-nowrap">
        <div className="flex gap-8">
          <span className="text-[7em] md:text-[20em] uppercase font-bold">
            Explore
          </span>
          <span className="text-[7em] md:text-[20em] uppercase text-[#E3A458] font-bold">
            Full
          </span>
          <span className="text-[7em] md:text-[20em] uppercase font-bold">
            Collection
          </span>
        </div>
        <div className="flex gap-8">
          <span className="text-[7em] md:text-[20em] uppercase font-bold">
            Explore
          </span>
          <span className="text-[7em] md:text-[20em] uppercase text-[#E3A458] font-bold">
            Full
          </span>
          <span className="text-[7em] md:text-[20em] uppercase font-bold">
            Collection
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExploreMarqueel;
