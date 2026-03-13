"use client";

import { flavorlists } from "@/constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

const FlavorSlider = () => {
  const sliderRef = useRef();
  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });
  const cardRef = useRef(null);
  const drinkRef = useRef(null);

  useGSAP(() => {
    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth;
    console.log(sliderRef.current.scrollWidth);
    console.log("THis is inner width", window.innerWidth);
    console.log("This is calculated value", scrollAmount);

    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".flavor-section",
          start: "2% top",
          end: `+=${scrollAmount + 1000}px`,
          scrub: true,
          pin: true,
          //   markers: true,
        },
      });
      tl.to(".flavor-section", {
        x: `-${scrollAmount + 1000}px`,
        ease: "power1.inOut",
      });
    }
    const titleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "bottom 80%",
        //   markers: true,
        scrub: true,
      },
    });
    titleTl
      .to(".first-text-split", {
        xPercent: -30,
        ease: "power1.inOut",
      })
      .to(
        ".flavor-text-scroll",
        {
          xPercent: -22,
          ease: "power1.inOut",
        },
        "<", //start at the same time as the first animation plays (-=0.5) (the animation will play just before 0.5sec of the previous animation)
      )
      .to(
        ".second-text-split",
        {
          xPercent: -10,
          ease: "power1.inOut",
        },
        "<",
      );
  }, []);
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const drink = card.querySelector(".drinks");

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    console.log("x", x); // change
    console.log("Rect width", rect.width); // same
    const centerX = rect.width / 10;
    console.log("CenterX", centerX); // same

    const moveX = gsap.utils.clamp(-1, 1, (x - centerX) / centerX);
    console.log("MoveX", moveX);

    if (!isTablet) {
      gsap.to(drink, {
        x: -moveX * 40,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  const handleMouseLeave = (e) => {
    const drink = e.currentTarget.querySelector(".drinks");
    gsap.killTweensOf(drink);
    gsap.to(drink, {
      x: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  };
  return (
    <div ref={sliderRef} className="slider-wrapper bg-milk">
      <div className="flavors bg-milk ">
        {flavorlists.map((flavor) => (
          <div
            // onMouseMove={handleMouseMove}
            // onMouseLeave={handleMouseLeave}
            key={flavor.name}
            className={`relative z-30 lg:w-[50vw] w-96
                lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation}`}
          >
            <Link
              // className={`relative z-30 lg:w-[50vw] w-96
              // lg:h-[70vh] md:w-[90vw] md:h-[50vh] h-80 flex-none ${flavor.rotation}`}
              href={`${flavor.slug}`}
              key={flavor.name}
            >
              <img src={`/images/${flavor.color}-bg.svg`} className="" alt="" />
              <img
                src={`images/${flavor.color}-drink.webp`}
                alt=""
                className="drinks pointer-events-none"
              />
              <img
                src={`images/${flavor.color}-elements.webp`}
                className="elements"
                alt=""
              />
              <h1 className="absolute bottom-20 md:bottom-0 lg:bottom-30">
                {flavor.name}
              </h1>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;
