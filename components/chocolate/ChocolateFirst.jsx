"use client";
import React, { useEffect, useState } from "react";
import NavBar from "../NavBar";
import { useMediaQuery } from "react-responsive";
import { SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ChocolateFirst = ({
  flavor,
  miniPic,
  videoMain,
  titles,
  subTitles,
  bgFlavorColor,
}) => {
  const isMobile = useMediaQuery({
    query: "(max-width:768px)",
  });

  useGSAP(() => {
    const headingSplit = SplitText.create(".heading-titles", {
      type: "chars",
    });
    const paraSplit = SplitText.create(".sub-para", {
      type: "words lines",
      linesClass: "paragraph-line",
    });
    const tl = gsap.timeline({
      duration: 1,
    });
    tl.from(headingSplit.chars, {
      yPercent: 230,
      ease: "circ.inOut",
      stagger: 0.02,
    }).from(
      paraSplit.words,
      {
        yPercent: 130,
        ease: "circ.inOut",
        stagger: 0.02,
      },
      "<",
    );

    if (!isMobile) {
      const tlTwo = gsap.timeline({
        scrollTrigger: {
          trigger: ".grid-details",
          start: "25% center",
          end: "top-=325 center",
          // markers: true,
          scrub: 3.6,
        },
      });
      tlTwo.from(".grid-elem", {
        yPercent: -300,
        stagger: 0.1,
        ease: "power1.in",
      });
    }
  }, []);

  // const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  // if (!mounted) {
  //   return <div className="fixed inset-0 w-full h-full bg-black" />;
  // }
  const data = [
    { id: 1, name: "60mg", type: "caffine" },
    { id: 2, name: "20g", type: "protine" },
    { id: 3, name: "0g", type: "suger" },
    { id: 4, name: "90", type: "calorie" },
    { id: 5, name: "zero", type: "lactose" },
  ];

  return (
    <div className="relative min-h-screen  overflow-hidden">
      <div className="fixed inset-0 w-full h-full ">
        {isMobile ? (
          <img
            src={miniPic}
            alt="Chocolate Milk"
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            src={videoMain}
            autoPlay
            playsInline
            muted
            loop
            className="size-full object-cover"
          ></video>
        )}
      </div>

      <div className="relative  z-20 md:-top-30">
        <div className="h-screen flex flex-col justify-center  items-center py-3 gap-24 text-center">
          <div className="flex  flex-col md:flex-row md:justify-between md:w-full md:px-4 gap-3 items-center">
            <div className="overflow-hidden  max-w-2xl">
              <h1 className="uppercase text-start py-1  heading-titles text-milk text-4xl font-bold md:text-8xl">
                {titles}
              </h1>
            </div>
            <div className="overflow-hidden max-w-xs mt-3">
              <p className="inline-block sub-para text-milk font-paragraph text-lg">
                {subTitles}
              </p>
              <button className="bg-milk text-yellow-brown text-lg font-bold uppercase rounded-full px-3 py-2 mt-3">
                find in stores
              </button>
            </div>
          </div>
        </div>

        <div className="min-h-screen overflow-hidden grid-details  w-screen backdrop-blur-[4px] px-4 flex flex-col  justify-center md:items-center">
          <div className="grid grid-cols-2 items-center md:w-full text-center  md:flex md:flex-wrap justify-center md:justify-evenly gap-5">
            {data.map((item) => (
              <div
                key={item.id}
                className="border-5 grid-elem inline-block border-white"
              >
                <h1
                  style={{
                    color: bgFlavorColor,
                  }}
                  className="bg-milk px-1 md:px-4 md:py-3 text-5xl md:text-7xl py-2 font-bold text-yellow-brown"
                >
                  {item.name}
                </h1>
                <p className="uppercase px-2 md:px-4 md:py-3 text-3xl md:text-5xl py-2 text-milk">
                  {item.type}
                </p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden relative text-center mt-3">
            <p className="text-milk text-2xl md:text-3xl">
              *Meanwhile freaking delicious
            </p>
          </div>
        </div>
      </div>

      <NavBar />
      <div className="fixed  md:items-start md:px-10 z-50 bottom-3 flex w-full flex-col items-center gap-3">
        <button className="bg-blue-500 text-white px-10 rounded-full py-3 font-paragraph flex gap-4 items-center">
          <span className="flex flex-col items-center justify-center">
            <span className="text-xs">Buy with</span>
            <span>prime</span>
          </span>
          <span>Add to Cart</span>
        </button>
        <div className="overflow-hidden max-w-xs text-center">
          <p className="inline-block font-paragraph">
            Free delivery & Returns as soon <br /> as Tomorrow jan 25
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChocolateFirst;
