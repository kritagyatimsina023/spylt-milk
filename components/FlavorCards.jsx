import Link from "next/link";
import React from "react";

const FlavorCards = ({ card }) => {
  return (
    <div className="relative group flex cursor-pointer flex-col items-center h-96 sm:h-[450px] md:h-[500px] lg:h-[540px]  w-full max-w-[650px] mx-auto">
      <Link href={`/${card.links}`}>
        <div className="absolute inset-0 rounded-4xl overflow-hidden">
          <img
            src={card.bg}
            alt={card.name}
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="relative w-full text-center text-white font-bold uppercase text-2xl sm:text-3xl md:text-4xl py-4">
          {card.name}
        </h1>
        <div className="relative  flex justify-center w-full h-full mt-4 px-4">
          <img
            src={card.cans}
            className="h-full max-h-[280px] md:max-h-[380px] sm:max-h-[320px] md:max-h-[360px] lg:max-h-[400px] w-auto object-contain group-hover:rotate-10 transition-all duration-600 ease-in-out"
            alt=""
          />
        </div>
      </Link>
      <img
        src={card.cansPart}
        className="absolute opacity-0 group-hover:opacity-100 transition-all duration-600 ease-in-out top-7"
        alt=""
      />
    </div>
  );
};

export default FlavorCards;
