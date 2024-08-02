/** @format */

import React from "react";
import "./LeverageYourTeam.css";
import "./PageStyles.css";

const ListItem = ({ className, children }) => (
  <li
    className={`text-[1vw] text-white mb-[1vw] relative pl-[2vw] ${className}`}
  >
    <span>{children}</span>
  </li>
);

const TimelineElement = ({
  textL1,
  textL2,
  index,
  circleColor,
  imageUrl,
  width,
}) => (
  <div className="flex text-white flex-col items-center relative z-10">
    <div className="flex flex-col items-center">
      <img
        src={imageUrl}
        alt={textL1 + " " + textL2}
        className="h-auto mb-[5vw]"
        style={{
          width: width,
        }}
      />
      <div
        className="rounded-full w-[2vw] h-[2vw] mt-[1vw] flex items-center justify-center absolute"
        style={{
          top: "50%",
          transform: "translateY(-100%)",
          backgroundColor: circleColor,
        }}
      >
        <span className="text-[#0D2A4F] semi-bold">{index + 1}</span>
      </div>

      <span className="semi-bold text-base xl:text-xl lg:text-lg md:text-base sm:text-base text-center">
        {textL1}
        <br />
        {textL2}
      </span>
    </div>
  </div>
);

const WhatIsBrainwriting = () => {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full text-center bg-gradient-to-b to-[#0D2A4F] from-[#FFFFFF] p-2 pt-1">
      <h1 className="text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl text-orange900 font-normal mt-2 mb-20 sm:mb-12">
        Leverage your team’s abilities <br className="hidden lg:block" />
        with
        <span className="font-extrabold"> Brainwriting</span>
      </h1>
      <div className="relative max-w-[90vw] mb-[1vw] w-full">
        <div className="grid grid-cols-1 gap-[0.3vw] px-[2vw]">
          <div className="mx-0 lg:mx-[23vw] mb-[5vw]">
            <div className="flex justify-end w-full mt-[4vw]">
              <div className="bg-white/50 text-center rounded-3xl py-2 px-6 mb-6 mr-[2vw] text-base xl:text-xl lg:text-lg md:text-base sm:text-base text-orange900">
                How does brainwrite.io
                <span className="font-extrabold"> work? </span>
              </div>
            </div>
            <div className="flex justify-start w-full">
              <img
                src="https://brainwrite-assets.s3.amazonaws.com/text-typing-bubble.svg"
                alt=". . ."
                className="h-[2rem] lg:h-[3.1vw] md:h-[2.3rem] w-auto"
              ></img>
            </div>
          </div>
          {/* horizontal timeline: */}
          <div className="flex hidden lg:block xl:block mb-20">
            <div className="flex flex-col items-center w-full">
              <div className="flex items-center w-full justify-center mt-[2vw]">
                <div className="relative flex items-center justify-between w-full max-w-[80vw]">
                  <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-white to-[#FFCDAA] h-[0.4vw]" />

                  <TimelineElement
                    textL1={"Launch"}
                    textL2={"a session"}
                    index={0}
                    circleColor="#FFFFFF"
                    imageUrl="https://brainwrite-assets.s3.amazonaws.com/lightbulb-icon.svg"
                    width="2.5vw" // Replace with your image URL
                  />
                  <TimelineElement
                    textL1={"Generate"}
                    textL2={"ideas"}
                    index={1}
                    circleColor="#FFEEE2"
                    imageUrl="https://brainwrite-assets.s3.amazonaws.com/bookmark-icon.svg" // Replace with your image URL
                    width="3vw" // Replace with your image URL
                  />
                  <TimelineElement
                    textL1={"Vote your"}
                    textL2={"favorites"}
                    index={2}
                    circleColor="#FFDEC6"
                    imageUrl="https://brainwrite-assets.s3.amazonaws.com/vote-icon.svg" // Replace with your image URL
                    width="2.5vw" // Replace with your image URL
                  />
                  <TimelineElement
                    textL1={"Save the"}
                    textL2={"results"}
                    index={3}
                    circleColor="#FFCEAD"
                    imageUrl="https://brainwrite-assets.s3.amazonaws.com/rocket-icon.svg" // Replace with your image URL
                    width="1.8vw" // Replace with your image URL
                  />
                </div>
              </div>
            </div>
          </div>
          {/* vertical timeline: */}
          <div className="block sm:block md:block lg:hidden flex flex-col items-center w-full mb-[6vh]">
            <div className="flex items-center w-full justify-center mt-[2vw]">
              <div className="relative flex items-center justify-center w-full max-w-[80vw]">
                <img
                  src="https://brainwrite-assets.s3.amazonaws.com/VerticalTimeline.svg"
                  alt="timeline"
                  className="h-auto w-[50vw] md:w-[30vw] sm:w-[40vw]"
                ></img>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIsBrainwriting;
