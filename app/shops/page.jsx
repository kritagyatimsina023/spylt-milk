"use client";
import ExploreMarqueel from "@/components/ExploreMarqueel";
import FlavorCards from "@/components/FlavorCards";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { cardData } from "@/constants";

const Shops = () => {
  // const spinRef = useRef(null);
  // useGSAP(() => {
  //   const el = spinRef.current;
  //   const width = el.scrollWidth / 2;

  //   gsap.fromTo(
  //     el,
  //     { x: 0 },
  //     {
  //       x: -width,
  //       duration: 15,
  //       ease: "linear",
  //       repeat: -1,
  //     },
  //   );
  // }, []);

  // return null;
  return (
    <section className="min-h-screen flex flex-col  overflow-hidden">
      {/* <div className=" mt-40 py-4 flex  h-fit  overflow-hidden w-full">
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
      </div> */}
      <ExploreMarqueel />
      <div className=" text-center">
        <p className="font-paragraph">
          Browse all our bold and delicious flavors, ready to fuel your <br />{" "}
          next adventure. discover your favorite today!
        </p>
      </div>
      <div className="  grid items-center justify-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-20 px-5 md:px-2">
        {cardData.map((card, index) => (
          <FlavorCards key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Shops;
