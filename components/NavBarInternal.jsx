"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { NavBarData } from "@/constants";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProgramArr } from "@/constants";

const NavBarInternal = ({ crossVal, setCross }) => {
  const [activeImg, setActiveImg] = useState(NavBarData[0].linkImg);
  const [programArrVal, setProgramArrVal] = useState([]);
  const [isProgram, setIsProgram] = useState(false);
  const liRef = useRef([]);
  const imgRef = useRef(null);
  const router = useRouter();
  let tl = useRef(null);
  const sectionRef = useRef(null);
  const imgWrapperRef = useRef(null);
  useGSAP(() => {
    tl.current = gsap
      .timeline({ paused: true })
      .from(
        sectionRef.current,
        {
          yPercent: -200,
          ease: "power.out",
          duration: 1.4,
        },
        "<",
      )
      .from(
        liRef.current,
        {
          xPercent: -300,
          ease: "power2.out",
          duration: 1,
          stagger: 0.2,
        },
        "<+=0.4",
      )
      .from(
        imgRef.current,
        {
          opacity: 0,
          scale: 1.05,
          ease: "power1.in",
          duration: 0.6,
        },
        "<+=0.4",
      );
  }, []);

  useEffect(() => {
    if (!imgWrapperRef.current) return;

    gsap.killTweensOf(imgWrapperRef.current);

    gsap.fromTo(
      imgWrapperRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
    );
  }, [activeImg]);

  useEffect(() => {
    if (!tl.current) return;
    crossVal ? tl.current.play() : tl.current.reverse();
  }, [crossVal]);

  const handleMouseEnter = (idx, linkImg) => {
    if (isProgram) return;
    setActiveImg(linkImg);
    liRef.current.forEach((li, i) => {
      if (!li) return;
      gsap.to(li, {
        opacity: i === idx ? 1 : 0.5,
        duration: 0.3,
        ease: "power1.out",
      });
    });
  };

  const handleMouseLeave = () => {
    if (isProgram) {
      setActiveImg("/images/Nav/Programs.png");
      return;
    }
    liRef.current.forEach((li) => {
      if (!li) return;
      gsap.to(li, {
        opacity: 1,
        duration: 0.3,
        ease: "power1.out",
      });
    });
    setActiveImg("/images/Nav/image-1.webp");
  };
  const handleNavigation = (linkSrc) => {
    if (!linkSrc) return;
    if (linkSrc === "/programs") {
      setIsProgram(true);
      setActiveImg("/images/Nav/Programs.png");
      return;
    }
    setIsProgram(false);
    setCross(false);
    setTimeout(() => {
      router.push(linkSrc);
    }, 1400);
  };
  const handleClick = () => {
    setIsProgram(false);
    setActiveImg("/images/Nav/image-1.webp");
  };
  return (
    <section
      ref={sectionRef}
      className={`h-screen w-screen fixed z-50 flex bg-[#F9EADE] ${
        crossVal ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* LEFT MENU */}
      <div className="bg-[#F9EADE] w-full flex flex-col items-center gap-8 justify-center">
        <ul className="uppercase font-bold flex flex-col gap-1 text-8xl text-center">
          {NavBarData.map((data, idx) => (
            <li
              key={idx}
              ref={(el) => (liRef.current[idx] = el)}
              onMouseEnter={() => handleMouseEnter(idx, data.linkImg)}
              onMouseLeave={() => {
                handleMouseLeave(idx);
                // setActiveImg("/images/Nav/image-1.webp");
              }}
              className="cursor-pointer"
            >
              <span
                className="cursor-pointer"
                onClick={() => handleNavigation(data.linkSrc || "/")}
              >
                {data.title}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex gap-8">
          <span>Youtube</span>
          <span>Instagram</span>
          <span>TikTok</span>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div ref={imgWrapperRef} className="w-full relative overflow-hidden">
        <div ref={imgRef} className="absolute inset-0">
          <Image
            fill
            className={`object-cover transition-opacity duration-500 ${
              isProgram ? "opacity-40" : "opacity-100"
            }`}
            src={activeImg}
            alt=""
            priority
          />
        </div>
        {isProgram && (
          <div className="absolute inset-0 z-40 flex flex-col gap-5 items-center justify-center pointer-events-auto">
            <ul className="uppercase font-bold flex flex-col gap-4 text-7xl text-center">
              {ProgramArr.map((data, idx) => (
                <li
                  key={idx}
                  className="cursor-pointer hover:opacity-60 transition"
                >
                  <span onClick={() => handleNavigation(data.linkSrc || "/")}>
                    {data.name}
                  </span>
                </li>
              ))}
            </ul>
            <button
              onClick={handleClick}
              className="px-9 cursor-pointer text-milk"
            >
              Cross sign
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default NavBarInternal;
