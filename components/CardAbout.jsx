import React, { useEffect } from "react";

const CardAbout = ({ className, text, num }) => {
  useEffect(() => {}, []);
  return (
    <div
      className={`bg-[#F2D5C0] w-85 flex justify-start   gap-4 px-10 py-5 rounded-lg ${className}`}
    >
      <span className="font-paragraph text-sm text-[#DFC1AD]">{num}</span>
      <h1 className={`font-bold  uppercase text-3xl  max-w-sm `}>{text}</h1>
    </div>
  );
};

export default CardAbout;
