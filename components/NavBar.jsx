"use client";
import React, { useState } from "react";
import NavBarInternal from "./NavBarInternal";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const NavBar = () => {
  const [cross, setCross] = useState(false);
  const isTablet = useMediaQuery({
    query: "(max-width:768px)",
  });

  return (
    <>
      <nav className="fixed top-0 flex  w-full justify-between items-center left-0 z-80 md:p-9 p-3">
        <img src="/images/nav-logo.svg" alt="" className="md:w-24 w-20 " />
        <div
          onClick={() => setCross((prev) => !prev)}
          className={`flex flex-col ${cross ? "bg-white" : ""} transition-all duration-700 ease-in justify-center items-center cursor-pointer rounded-full p-3 gap-2`}
        >
          <span
            className={`block ${cross ? "w-5" : "w-10"}  h-0.5 bg-black transition-transform duration-700 ${
              cross ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block ${cross ? "w-5" : "w-10"}  h-0.5 bg-black transition-transform duration-700 ${
              cross ? "-rotate-45 -translate-y-1" : ""
            }`}
          ></span>
        </div>
        <button className="bg-white px-4 py-2 rounded-full uppercase font-bold">
          {" "}
          find in stories
        </button>
      </nav>
      <NavBarInternal crossVal={cross} setCross={setCross} />
    </>
  );
};

export default NavBar;
