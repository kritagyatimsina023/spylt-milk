import { useMediaQuery } from "react-responsive";
import { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { nutrientLists } from "@/constants";

// Mock data - replace with your actual import
// const nutrientLists = [
//   { label: "Potassium", amount: "245mg" },
//   { label: "Calcium", amount: "500mg" },
//   { label: "Vitamin A", amount: "176mcg" },
//   { label: "Vitamin D", amount: "5mcg" },
//   { label: "Iron", amount: "1mg" },
// ];

const NutritionSection = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

  // const [lists, setLists] = useState(nutrientLists);
  const [isClient, setIsClient] = useState(false);

  // Handle client-side rendering
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    // setLists(nutrientLists);

    // if (isMobile) {
    //   // eslint-disable-next-line react-hooks/set-state-in-effect
    //   setLists(nutrientLists.slice(0, 3));
    // } else {
    //   setLists(nutrientLists);
    // }
  }, [isMobile, isClient]);

  useGSAP(() => {
    if (!isClient) return;

    const titleSplit = SplitText.create(".nutrition-title", {
      type: "chars",
    });
    const paragraphSplit = SplitText.create(".nutrition-description", {
      type: "words, lines",
      linesClass: "paragraph-line",
    });

    const contentTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top center",
        end: "60% center",
        scrub: true,
      },
    });

    contentTl
      .from(titleSplit.chars, {
        yPercent: 130,
        stagger: 0.02,
        ease: "power2.out",
      })
      .from(paragraphSplit.words, {
        yPercent: 300,
        rotate: 3,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
      });

    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top 40%",
        end: "60% center",
        scrub: true,
      },
    });

    titleTl.to(".nutrition-text-scroll", {
      duration: 1,
      opacity: 1,
      clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)",
      ease: "power1.inOut",
    });

    return () => {
      titleSplit.revert();
      paragraphSplit.revert();
    };
  }, [isClient]);

  return (
    <section className="nutrition-section min-h-screen">
      <img
        src="/images/slider-dip.png"
        alt=""
        className="w-full object-cover"
      />

      <img src="/images/big-img.png" alt="" className="big-img" />

      <div className="flex md:flex-row flex-col justify-between md:px-10 px-5 mt-14 md:mt-0">
        <div className="relative inline-block md:translate-y-20">
          <div className="general-title relative flex flex-col justify-center items-center gap-24">
            <div className="overflow-hidden place-self-start">
              <h1 className="nutrition-title">It still does</h1>
            </div>
            <div
              style={{
                clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
              }}
              className="nutrition-text-scroll place-self-start"
            >
              <div className="bg-yellow-brown pb-5 md:pt-0 pt-3 md:px-5 px-3">
                <h2 className="text-milk-yellow">Body Good</h2>
              </div>
            </div>
          </div>
        </div>

        <div className="flex md:justify-center items-center translate-y-5">
          <div className="md:max-w-xs max-w-md">
            <p className="nutrition-description text-lg md:text-right text-balance font-paragraph">
              Milk contains a wide array of nutrients, including vitamins,
              minerals, and protein, and this is lactose free
            </p>
          </div>
        </div>
        <div className="nutrition-box">
          <div className="list-wrapper">
            {nutrientLists.map((nutrient, index) => (
              <div key={index} className="relative flex-1 col-center">
                <div className="mb-1">
                  <p className="nutrient-label md:text-lg font-paragraph">
                    {nutrient.label}
                  </p>
                  <p className="nutrient-subtext font-paragraph text-sm mt-2">
                    up to
                  </p>
                  <p className="nutrient-amount text-2xl md:text-4xl tracking-tighter font-bold">
                    {nutrient.amount}
                  </p>
                </div>

                {index !== nutrientLists.length - 1 && (
                  <div className="spacer-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
