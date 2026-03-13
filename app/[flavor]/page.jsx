import ChocolateFirst from "@/components/chocolate/ChocolateFirst";
import ChocolateSecond from "@/components/chocolate/ChocolateSecond";
import ChocolateThird from "@/components/chocolate/ChocolateThird";
import FlavorSlider from "@/components/FlavorSlider";
import NavBar from "@/components/NavBar";
import FlavorSection from "@/sections/FlavorSection";
import { headers } from "next/headers";
import React from "react";
import { availableLinks, flavorData } from "@/constants";
import { notFound } from "next/navigation";
import ScrollToTop from "@/lib/ScrollToTop";

const ChocolateMilk = async ({ params }) => {
  const { flavor } = await params;
  console.log(flavor);
  const flavorItem = flavorData.find((item) => item.links === flavor);
  if (!flavorItem) notFound();

  const {
    title: titles,
    subTitle: subTitles,
    miniPic,
    videosMain: videoMain,
    videosSub,
    ingradients,
    cans,
    bgIngredients,
    chugColor,
    delightColor,
    bgFlavorColor,
    bgImageFlavor,
  } = flavorItem;

  //   const pathname = headers().get("x-pathname");
  //   console.log(pathname);
  return (
    <section className="min-h-screen relative z-80 ">
      <ScrollToTop />
      <ChocolateFirst
        miniPic={miniPic}
        videoMain={videoMain}
        flavor={flavor}
        titles={titles}
        subTitles={subTitles}
        bgFlavorColor={bgFlavorColor}
      />
      <ChocolateSecond
        bgIngredients={bgIngredients}
        ingradients={ingradients}
        cans={cans}
        flavor={flavor}
      />
      <ChocolateThird
        bgImg={bgImageFlavor}
        chugColor={chugColor}
        delightColor={delightColor}
        bgFlavorColor={bgFlavorColor}
        videosSub={videosSub}
        flavor={flavor}
      />
      <div className="w-[200vw] bg-milk relative z-40">
        <FlavorSection />
      </div>
      {/* <div className="fixed inset-0 h-full w-full">
        {isMobile ? (
          <img
            src="/images/chocolates/chocolate-small.webp"
            alt=""
            className=" w-full h-full object-cover"
          />
        ) : (
          <video
            src="/videos/chocolates/chocolate-vid.mp4"
            autoPlay
            playsInline
            muted
            loop
            className="size-full object-cover"
          ></video>
        )}
      </div>
      <div className="relative z-20 -top-30 flex flex-col justify-center items-center py-3 gap-24 text-center h-screen  ">
        <div className="flex flex-col md:flex-row md:justify-between  md:w-full md:px-4 gap-3 items-center">
          <div className="overflow-hidden">
            <h1 className="uppercase text-milk text-4xl font-bold">
              chocolate milk
            </h1>
          </div>
          <div className="overflow-hidden max-w-xs mt-3">
            <p className="inline-block text-milk font-paragraph text-lg">
              SPYLT Chocolate Milk is a sweet (but not too sweet) pick-me-up
              with 60mg of caffeine. Chug up morning, noon, or whenever you need
              a chocolatey kick in the
            </p>
            <button className="bg-milk text-yellow-brown text-lg font-bold uppercase rounded-full px-3 py-2">
              find in stores
            </button>
          </div>
        </div>
      </div>
      <div className="backdrop-blur-[4px] relative px-4 h-screen flex flex-col justify-center md:items-center  ">
        <div className=" grid grid-cols-2 items-center  md:w-full text-center md:flex md:flex-wrap justify-center md:justify-between gap-5">
          {data.map((item) => (
            <div key={item.id} className="border-5 inline-block border-white">
              <h1 className="bg-milk px-1 md:px-4 md:py-3 text-5xl md:text-7xl py-2 font-bold text-yellow-brown">
                {item.name}
              </h1>
              <p className="uppercase px-2 md:px-4 md:py-3 text-3xl md:text-5xl py-2 text-milk">
                {item.type}
              </p>
            </div>
          ))}
        </div>
        <div className="overflow-hidden relative  text-center mt-3">
          <p className="text-milk text-2xl md:text-3xl">
            *Meanwhile freaking decilious
          </p>
        </div>
      </div>
      <NavBar />
      <div className="fixed z-50 bottom-3 flex  w-full flex-col  items-center gap-3">
        <button className="bg-blue-500 text-white px-10 rounded-full py-3 flex gap-4 items-center">
          <span className="flex flex-col items-center justify-center">
            <span className="text-xs">Buy with</span>
            <span>prime</span>{" "}
          </span>
          <span>Add to Cart</span>
        </button>
        <div className="overflow-hidden max-w-xs text-center">
          <p className="inline-block">
            Free delivery & Returns as soon <br /> as Tomorrow jan 25
          </p>
        </div>
      </div> */}
    </section>
  );
};

export default ChocolateMilk;
