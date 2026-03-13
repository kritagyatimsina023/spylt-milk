"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";
import { useMediaQuery } from "react-responsive";

const ChocolateSecond = ({ bgIngredients, ingradients, cans, flavor }) => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger);
    const headingSplit = SplitText.create(".header-nutrition", {
      type: "chars",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".choco-second",
        start: "-10% center",
        end: "top-=400 center",
        scrub: 4.6,
        markers: true,
        duration: 3,
      },
    });
    tl.from(
      headingSplit.chars,
      {
        yPercent: 100,
        stagger: 0.06,
        ease: "power1.out",
      },
      "<",
    );
    tl.to(
      ".ingreidients",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "power1.inOut",
        duration: 2,
      },
      "<+=0.85",
    );

    if (!isMobile) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".choco-second",
          start: "top top",
          pin: true,
          end: "bottom top",
          // markers: true,
          scrub: 1.2,
        },
      });
      tl.from(".img-can", {
        rotateY: 360,
        yPercent: 200,
        ease: "power1.out",
      });
    }
  }, []);
  const data = [
    {
      id: 1,
      imgLinks: "/images/chocolates/ultrafiltered.svg",
      label: "Ultrafiltered Skim Milk",
    },
    {
      id: 2,
      imgLinks: "/images/chocolates/VitaminA.svg",
      label: "vitamin A and palmitate",
    },
    { id: 3, imgLinks: "/images/chocolates/calcium.svg", label: "calcium" },
    {
      id: 4,
      imgLinks: "/images/chocolates/vitaminD3.svg",
      label: "vitamin D3",
    },
    { id: 5, imgLinks: "/images/chocolates/caffine.svg", label: "caffine" },
    { id: 5, imgLinks: "/images/chocolates/potassium.svg", label: "potassium" },
  ];
  return (
    <section className=" bg-[#FAEADE] choco-second min-h-screen relative md:flex md:flex-row jusitfy-center items-center gap-20">
      <div className=" flex flex-col items-center justify-center py-20 ">
        <div className=" leading-5 header-nutrition overflow-hidden  pb-3">
          <h1 className="text-black  overflow-hidden uppercase text-5xl md:text-7xl font-bold">
            Nutrition &
          </h1>
          <div
            style={{
              backgroundColor: `${bgIngredients}`,
              clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
            }}
            className={` -rotate-[5deg] ingreidients px-1 py-2 -translate-y-2`}
          >
            <h2 className="uppercase   text-5xl md:text-7xl text-milk font-bold">
              Ingreidients
            </h2>
          </div>
        </div>
        <div className="para overflow-hidden max-w-xs inline-block mt-8">
          <p className="font-paragraph text-center">
            Milk contains a wide array of nutrients, including vitamins, mineral
            protein, healthy fats and antioxidants
          </p>
        </div>
        <div className="grid grid-cols-3 grid-rows-2 gap-4 px-4">
          {data.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center  p-3">
              <img src={item.imgLinks} alt="" />
              <div className=" max-w-sm text-center">
                <p className="text-center uppercase font-bold">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center flex flex-col items-center">
        <div className="flex  items-center">
          <img src={ingradients} alt="" className="md:w-[500px]" />
          <div className="can-wrapper">
            <img
              className="hidden img-can md:block w-[400px] -translate-x-5"
              src={cans}
              alt=""
            />
          </div>
        </div>
        <h1 className="underline text-black  uppercase font-bold">
          full Ingreidients List
        </h1>
      </div>
    </section>
  );
};

export default ChocolateSecond;
