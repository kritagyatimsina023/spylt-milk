import CardAbout from "@/components/CardAbout";
import CardTwoAbout from "@/components/CardTwoAbout";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import React, { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";

const BrandSection = () => {
  const isTablet = useMediaQuery({
    query: "(max-width:768px)",
  });
  const cardCompo = useRef(null);
  const [mounted, setMounted] = useState(false);

  // useEffect(() => {
  //   // eslint-disable-next-line react-hooks/set-state-in-effect
  //   setMounted(true);
  // }, []);

  useGSAP(() => {
    const brandHeadingSplit = SplitText.create(".brandHeading", {
      type: "words",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".brandSection",
        start: "-40% 30%",
        end: "bottom center",
        scrub: 3,
        // markers: true,
      },
    });
    tl.from(brandHeadingSplit.words, {
      yPercent: -340,
      ease: "power2.out",
      stagger: 0.02,
    });
    const cardTl = gsap.timeline({
      scrollTrigger: {
        trigger: cardCompo.current,
        start: "-20% 50%",
        end: "bottom center",
        scrub: 3,
        // markers: true,
      },
    });
    cardTl
      .to(
        ".cardAbout",
        {
          rotate: 1,
          yPercent: -30,
          ease: "power2.out",
        },
        "<",
      )
      .to(
        ".cardAboutOne",
        {
          rotate: 13,
          yPercent: -30,
          ease: "power2.out",
        },
        "<",
      )
      .to(
        ".cardAboutTwo",
        {
          rotate: 1,
          yPercent: -30,
          ease: "power2.out",
        },
        "<",
      );
  }, []);

  // if (!mounted) return null;
  return (
    <section className="h-screen brandSection overflow-hidden relative z-50 bg-[#f9eade]">
      <div className="overflow-hidden">
        <h1 className="text-center brandHeading  text-5xl font-bold mt-10 py-10 uppercase ">
          brand ethos
        </h1>
      </div>

      <div className="overflow-hidden  px-8 md:px-4 flex flex-col gap-6  items-center ">
        <p className="font-paragraph text-center md:max-w-3xl">
          Our brand celebrates staying young. If there is anything adventurous,
          unconventional, or excitingly unexpected we’re down. And while
          e-mails, taxes, and mortgages must be sent, let us not forget the most
          important thing to send… “it.” Our brand is a testament to the power
          of laughter, the thrill of adrenaline, and the camaraderie gained
          through shared mayhem and mischief
        </p>
        <p className="font-paragraph text-center md:max-w-3xl">
          SPYLT is the kid who pushed the limits who got their life together,
          settled down without settling, and never forgot the essence of what
          made them THEM. <br /> #MilktheMostOutOfLife
        </p>
      </div>
      <div
        ref={cardCompo}
        className=" flex flex-col cardCompo  px-10  items-center  mt-10"
      >
        {isTablet ? (
          <>
            <CardAbout
              className={"rotate-1"}
              text={"Recapture Your Youth"}
              num={"01"}
            />
            <CardAbout
              className={
                "-rotate-1 border-t-4  border-[#f9eade] -translate-y-2 "
              }
              text={"Break some rules"}
              num={"02"}
            />
            <CardAbout
              className={
                "rotate-1 max-w-md leading-8  border-t-4  border-[#f9eade] -translate-y-2  "
              }
              text={"Rediscover what youre capable of"}
              num={"03"}
            />
          </>
        ) : (
          <div className="flex justify-center  items-center  mt-25 w-full ">
            <CardTwoAbout
              className={"cardAbout -rotate-25 "}
              text={"Recapture Your Youth"}
              num={"01"}
            />
            <CardTwoAbout
              className={
                "-translate-x-10 cardAboutOne -translate-y-9 border-l-3 border-[#F9EADE] border-b-3 -rotate-13"
              }
              text={"Break some rules"}
              num={"02"}
            />
            <CardTwoAbout
              className={
                "-translate-x-25 cardAboutTwo border-l-3 border-[#F9EADE] border-t-3  rotate-13"
              }
              text={"Rediscover what you're capable of"}
              num={"03"}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default BrandSection;
