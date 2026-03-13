"use client";

import FlavorSlider from "@/components/FlavorSlider";
import FlavorTitle from "@/components/FlavorTitle";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const FlavorSection = () => {
  return (
    <section className="flavor-section">
      <div className="h-full bg-[#F9EADE] w-screen flex lg:flex-row flex-col items-center relative">
        <div className="lg:w-[57%] flex-none h-80 lg:h-full  md:mt-20 xl:mt-0 ">
          {/* title  */}
          <FlavorTitle />
        </div>
        <div className="h-full">
          <FlavorSlider />
        </div>
      </div>
    </section>
  );
};

export default FlavorSection;
