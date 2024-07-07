/** @format */

import React from "react";
import "./PageStyles.css";
import "./DrawbacksOfTraditional.css";

const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col max-w-md mx-[2vw] lg:mx-[0vw] text-left text-[20px] xl:text-[1.1vw] lg:text-[1.2vw] md:text-[2vw] sm:text-[2.5vw] text-bwdblue h-full">
      <div className="flex-shrink-0 w-[26vw] xl:w-[5vw] lg:w-[5vw] md:w-[4vw] sm:w-[5vw] mb-[3vw] xl:mb-[1.5vw] lg:mb-[2vw] md:mb-[2.5vw] sm:mb-[3vw]">
        <img src={`${imgUrl}`} alt="" className="w-full h-auto"></img>
      </div>
      <div className="flex-grow mb-[0vw] xl:mb-[1vw] lg:mb-[1.5vw] md:mb-[2vw] sm:mb-[2.5vw]">
        <h1 className="font-extrabold text-[1.5rem] lg:text-[1.1rem]">{`${HeaderText}`}</h1>
      </div>
      <div className="flex-grow">
        <p className="text-regular text-[1rem] lg:text-[0.9rem]">{`${pText}`}</p>
      </div>
    </div>
  );
};

const AdvantageItem = ({ imgUrl, title, description }) => {
  return (
    <div className="flex items-center gap-[4vw] lg:gap-[1.7vw]">
      <img
        src={imgUrl}
        alt="Check"
        className="w-[10vw] xl:w-[2.5vw] lg:w-[3vw] md:w-[3.5vw] sm:w-[4vw] h-auto"
      />
      <div className="leading-[1.4rem]">
        <h1 className="font-semibold md:font-extrabold text-[1.3rem] xl:text-[1rem]">
          {title}
        </h1>
        <p className="font-regular text-[0.9rem] leading-[1.3rem] xl:text-[1rem]">
          {description}
        </p>
      </div>
    </div>
  );
};

const DrawbacksOfTraditional = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen w-full text-center mt-[15vw] lg:mt-[2vw]">
        {/* bg-white sm:bg-red-500 md:bg-orange-500 lg:bg-yellow-500 xl:bg-green-500"> */}
        <div className="sticky-header mx-[8vw] mb-[15vw] lg:mb-[2vw]">
          <h1 className="text-[#0D2A4F] font-extrabold text-[1.8rem] xl:text-[3.8vw] lg:text-[4vw] md:text-[4.5vw] sm:text-[5vw]">
            Drawbacks {""} <br className="lg:hidden" />
            <span className="text-[#0D2A4F] font-normal">
              of Traditional <br />
              Brainstorming
            </span>
          </h1>
        </div>
        <div className="flex flex-col xl:flex-row justify-center xl:space-x-[9vw] lg:space-x-[0vw] md:space-x-[0vw] sm:space-x-[0vw] gap-[4vw] mx-[3vw] xl:mx-[15vw] lg:mx-[10vw] md:mx-[8vw] sm:mx-[5vw] mt-[3vw] items-stretch">
          <div className="flex flex-col items-start justify-between h-full mb-6 xl:mb-0 lg:mb-0 md:mb-0 sm:mb-0">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+85.svg"
              HeaderText="Poor Structure"
              pText="Traditional brainstorming sessions often lack structure, leading to distractions, overlooked ideas, and poor follow-through, reducing overall productivity."
            />
          </div>
          <div className="flex flex-col items-start justify-between h-full mb-6 xl:mb-0 lg:mb-0 md:mb-0 sm:mb-0">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+123.svg"
              HeaderText="Dominant Voices"
              pText="Dominant voices can overshadow shy and diverse perspectives, stifling a full spectrum of ideas and limiting creativity in brainstorming sessions."
            />
          </div>
          <div className="flex flex-col items-start justify-between h-full">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+124.svg"
              HeaderText="Groupthink"
              pText="Groupthink and social proof can bias support for ideas, increasing conformity to the majority opinion and lessening innovative and valuable contributions."
            />
          </div>
        </div>
        <div>
          <div className="block sm:block md:block lg:hidden w-[80vw] sm:w-[78vw] mt-[6vw]">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/squig-condensed.svg"
              alt=""
              className="w-full"
            />
          </div>

          <div className="hidden sm:hidden md:hidden lg:block xl:w-[80vw] lg:w-[70vw] md:w-[75vw] mt-[6vw]">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/Line+4.svg"
              alt=""
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row ] xl:gap-[0vw] lg:gap-[3vw] md:gap-[2vw] sm:gap-[1.5vw] mt-[3vw] text-[#0D2A4F] lg:mx-[8vw] lg:ml-[15vw] justify-between">
        <div className="text-[1.8rem] mx-[12vw xl:text-[2rem] lg:text-[2rem] md:text-[1.8rem] sm:text-[1.8rem] mb-[8vw]">
          <h1 className="font-normal">Advantages of {""}</h1>
          <p className="font-extrabold mt-[-0.8vw]">Brainwriting</p>
        </div>
        <div className="mx-[8vw] lg:mx-[4vw] flex-1 flex flex-col space-y-[8vw] lg:space-y-[3vw] text-left text-[1.3vw] xl:text-[1.3vw] lg:text-[1.5vw] md:text-[1.8vw] sm:text-[2vw]">
          <AdvantageItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
            title="Equal Contribution:"
            description="Anonymity ensures all voices are heard equally."
          />
          <AdvantageItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
            title="Unbiased Evaluation:"
            description="Removes social proof, fostering unbiased idea assessment."
          />
          <AdvantageItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
            title="Clear Follow-Through:"
            description="Robust tracking and prioritization ensure valuable ideas are implemented."
          />
        </div>
      </div>
    </div>
  );
};

export default DrawbacksOfTraditional;
