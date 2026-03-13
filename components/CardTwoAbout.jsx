import React from "react";

const CardTwoAbout = ({ className, text, num }) => {
  return (
    <div
      className={`${className} bg-[#F2D5C0] w-xs max-w-md  flex flex-col justify-between -rotate-5 px-4 py-5   h-54 rounded-3xl`}
    >
      <span className="font-paragraph text-xl">{num}</span>
      <h1 className=" md:text-md max-w-45 uppercase leading-9 text-md  font-bold text-4xl">
        {text}
      </h1>
    </div>
  );
};

export default CardTwoAbout;
// import React from "react";

// const CardTwoAbout = ({ className = "", text, num }) => {
//   return (
//     <div
//       className={`bg-[#F2D5C0] flex flex-col justify-between
//       px-4 py-5 rounded-3xl
//       w-full max-w-xs sm:max-w-sm
//       h-auto min-h-[220px]
//       transition-transform duration-300
//       ${className}`}
//     >
//       <span className="font-paragraph text-lg md:text-xl text-[#DFC1AD]">
//         {num}
//       </span>

//       <h1
//         className="uppercase font-bold leading-tight
//         text-xl max-w-50 sm:text-2xl md:text-3xl"
//       >
//         {text}
//       </h1>
//     </div>
//   );
// };

// export default CardTwoAbout;
