"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";
import React from "react";
gsap.registerPlugin(ScrollTrigger);

const MessageSession = () => {
  useGSAP(() => {
    const firstmsgSplit = SplitText.create(".first-message", {
      type: "words",
    });
    const secondmsgSplit = SplitText.create(".second-message", {
      type: "words",
    });
    const paraSplit = SplitText.create(".message-content p", {
      type: "words, lines",
      linesClass: "paragraph-line",
    });
    gsap.to(firstmsgSplit.words, {
      color: "#faeade",
      ease: "power1.in",
      stagger: 1,
      scrollTrigger: {
        trigger: ".message-content",
        start: "top center",
        end: "30% center",
        scrub: true, // for syncing the animation
        // markers: true,
      },
    });
    gsap.to(secondmsgSplit.words, {
      color: "#faeade",
      ease: "power1.in",
      stagger: 1,
      scrollTrigger: {
        trigger: ".second-message",
        start: "top center",
        end: "bottom center",
        scrub: true, // for syncing the animation
        // markers: true,
      },
    });
    const revealtl = gsap.timeline({
      //   delay: 1,
      scrollTrigger: {
        trigger: ".msg-text-scroll",
        start: "top 40%",
        // end: "bottom center",
        // markers: true,
        // scrub: true,
      },
    });
    revealtl.to(".msg-text-scroll", {
      duration: 1,
      ease: "circ.inOut",
      clipPath: "polygon(100% 0%, 0% 0%, 0% 100%, 100% 100%)",
    });
    const paraTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".para",
        // markers: true,
        start: "top center",
      },
    });
    paraTl.from(paraSplit.words, {
      yPercent: 300,
      rotate: 3,
      ease: "power1.inOut",
      stagger: 0.01,
    });
  }, []);
  return (
    <section className="message-content">
      <div className="container mx-auto flex-center py-20 relative  ">
        <div className="h-full w-full ">
          <div className="msg-wrapper">
            <h1 className="first-message">Stir up your fearless past and</h1>
            <div
              style={{
                clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
              }}
              className="msg-text-scroll"
            >
              <div className="bg-light-brown md:pb-5 pb-3 px-5">
                <h1 className="text-red-brown">Fuel up</h1>
              </div>
            </div>
            <h1 className="second-message">
              your future with every gulp of Perfect Protein
            </h1>
          </div>
          <div className="flex-center md:mt-20 mt-10">
            <div className="max-w-md px-10 flex-center overflow-hidden">
              <p className="para">
                Rev up your rebel spirit and feed the adventure of life with
                SPYLT, where you’re one chug away from epic nostalgia and
                fearless fun.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSession;
