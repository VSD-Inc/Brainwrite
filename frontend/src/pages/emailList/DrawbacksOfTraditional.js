/** @format */

import React from "react";
import "./PageStyles.css";
import "./DrawbacksOfTraditional.css";

const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col max-w-md mx-[2vw] lg:mx-[0vw] text-left text-[20px] xl:text-[1.1vw] lg:text-[1.2vw] md:text-[2vw] sm:text-[2.5vw] text-orange900 h-full">
      <div className="flex-shrink-0 w-[26vw] xl:w-[5vw] lg:w-[5vw] md:w-[4vw] sm:w-[5vw] mb-[3vw] xl:mb-[1.5vw] lg:mb-[2vw] md:mb-[2.5vw] sm:mb-[3vw]">
        <img
          src={`${imgUrl}`}
          alt=""
          className="w-full h-auto min-w-[100px]"
        ></img>
      </div>
      <div className="flex-grow mb-[0vw] xl:mb-[1vw] lg:mb-[1.5vw] md:mb-[2vw] sm:mb-[2.5vw]">
        <h1 className="font-extrabold text-2xl">{`${HeaderText}`}</h1>
      </div>
      <div className="flex-grow">
        <p className="text-regular text-base xl:text-xl lg:text-lg md:text-base sm:text-base">{`${pText}`}</p>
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
        className="w-[32px] xl:w-[50px] lg:w-[40px] m:w-[40px] sm-[32px] h-auto"
      />
      <div className="leading-[1.4rem]">
        <h1 className="font-semibold md:font-extrabold text-orange900 text-xl">{title}</h1>
        <p className="font-regular text-base xl:text-xl lg:text-lg md:text-base sm:text-base leading-[1.3rem]">
          {description}
        </p>
      </div>
    </div>
  );
};

const DrawbacksOfTraditional = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen w-full text-center mt-[15vw] lg:mt-[2vw] bg-white">
        {/* bg-white sm:bg-red-500 md:bg-orange-500 lg:bg-yellow-500 xl:bg-green-500"> */}
        <div className="mx-[8vw] mb-8 lg:mb-4 mt-2 sm:mt-10">
          <h1 className="text-orange900 font-extrabold text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl">
            Drawbacks {""} <br className="lg:hidden" />
            <span className="text-orange900 font-normal">
              of Traditional <br />
              Brainstorming
            </span>
          </h1>
        </div>
        <div className="flex flex-col xl:flex-row justify-center xl:space-x-[9vw] lg:space-x-[0vw] md:space-x-[0vw] sm:space-x-[0vw] gap-[4vw] mx-[3vw] xl:mx-[15vw] lg:mx-[10vw] md:mx-[8vw] sm:mx-[5vw] mt-[3vw] items-stretch">
          <div className="flex flex-col items-start justify-between h-full mb-6 xl:mb-0 lg:mb-0 md:mb-0 sm:mb-0 ">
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
          <div className="block sm:block md:block lg:hidden w-[80vw] sm:w-[78vw] m-10 my-20">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/squig-condensed.svg"
              alt=""
              className="w-full"
            />
          </div>

          <div className="hidden sm:hidden md:hidden lg:block xl:w-[80vw] lg:w-[70vw] md:w-[75vw] my-12">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/Line+4.svg"
              alt=""
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row ] xl:gap-[0vw] lg:gap-[3vw] md:gap-[2vw] sm:gap-[1.5vw] mt-[3vw] text-orange900 lg:mx-[8vw] lg:ml-[15vw] justify-between">
        <div className="mx-auto text-3xl xl:text-4xl lg:text-4xl md:text-3xl sm:text-2xl mb-[8vw]">
          <h1 className="font-normal">Advantages of {""}</h1>
          <p className="font-extrabold">Brainwriting</p>
        </div>
        <div className="mx-10 flex-1 flex flex-col space-y-[8vw] lg:space-y-[3vw] text-left font-regular">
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
