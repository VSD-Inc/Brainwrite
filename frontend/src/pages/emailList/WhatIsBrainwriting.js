/** @format */

import React from "react";
import "./WhatIsBrainwriting.css"; // Ensure you have the required CSS file

const ListItem = ({ className, children }) => (
  <li
    className={`text-[1vw] text-white mb-[1vw] relative pl-[2vw] ${className}`}
  >
    <span>{children}</span>
  </li>
);

const WhatIsBrainwriting = () => {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full text-center bg-gradient-to-b from-[#0D2A4F] to-[#FFFFFF] p-[2vw] pt-[1vw]">
      <h1 className="text-[2vw] text-white mb-[2vw] text-70p open-sans-head-reg mt-[2vw]">
        Leverage your team’s abilities <br />
        with
        <span className="open-sans-head-eb"> Brainwriting</span>
      </h1>
      <div className="relative max-w-[90vw] mb-[1vw] w-full">
        <div className="grid grid-cols-1 gap-[0.3vw] px-[2vw] container">
          <div className="flex items-center justify-center">
            <hr className="h-[0.2vw] w-full bg-white" />
          </div>
          <div className="flex justify-end w-full mt-[4vw]">
            <div className="bg-white/20 text-center rounded-3xl py-[0.9vw] px-[5vw] mr-[4vw] open-sans-box text-white">
              How does brainwriting
              <span className="open-sans-box-eb"> differ </span>
              from traditional brainstorming?
            </div>
          </div>
          <div className="flex justify-center w-full">
            <div className="text-center mr-[4vw] mb-[3vw] open-sans-dots">
              ...
            </div>
          </div>
          <div className="flex w-full">
            <div className="bg-white text-center rounded-3xl p-[1vw] mx-[4vw] flex items-start">
              <img
                loading="lazy"
                src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg"
                className="shrink-0 max-w-full aspect-[4.76] w-[15vw] ml-[-5vw] mr-[-8vw] mt-[1.2vw]"
                alt="Logo"
              />
              <div className="py-[1vw] px-[4vw] open-sans-box text-[#0D2A4F]">
                Traditional brainstorming involves participants verbally sharing
                ideas in real-time, which can lead to dynamic discussions but
                may be dominated by more vocal individuals. {""}
                <span className="open-sans-box-b text-[#2389AF]">
                  Brainwriting
                </span>
                <span className="text-[#0D2A4F]/50">,</span> on the other hand,
                has participants write down their ideas individually and share
                them in writing,{" "}
                <span className="open-sans-box-b text-[#2389AF]">
                  ensuring equal participation {""}
                </span>
                and{" "}
                <span className="open-sans-box-b text-[#2389AF]">
                  reducing the influence {""}
                </span>
                of group dynamics.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIsBrainwriting;
