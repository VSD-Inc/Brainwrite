/** @format */

import React from "react";
import "./PageStyles.css";

const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col xl:w-[23vw] lg:w-[30vw] md:w-[40vw] sm:w-[45vw] w-[90vw] mx-auto text-left xl:text-[1.2vw] lg:text-[1.5vw] md:text-[2vw] sm:text-[2.5vw] text-[4vw] text-orange900 h-full flex-1 xl:p-4 lg:p-3 md:p-2 sm:p-1 p-0">
      <div className="flex-shrink-0 xl:w-20 lg:w-16 md:w-14 sm:w-12 w-10 mb-[1.5vw]">
        <img
          src={`${imgUrl}`}
          alt=""
          className="xl:w-[2.5vw] lg:w-[3.5vw] md:w-[4vw] sm:w-[5vw] w-[8vw] h-auto"
        ></img>
      </div>
      <div className="flex-grow">
        <h1 className="font-extrabold text-[1.2rem] mb-[1vw]">{`${HeaderText}`}</h1>
      </div>
      <div className="flex-grow">
        <p className="font-regular text-base xl:text-xl lg:text-lg md:text-base sm:text-base">{`${pText}`}</p>
      </div>
    </div>
  );
};

const ToolsForSuccesfulBrainstorming = () => {
  return (
    <div className="mt-[5vw] bg-gradient-to-b from-[#FFFFFF] to-[#FFCDAA] w-full flex flex-col items-center py-8 min-h-screen">
      <div className="text-orange900 flex flex-col items-center align-start xl:mb-[2vw] lg:mb-[1.5vw] md:mb-[1vw] sm:mb-[0.5vw] mb-[1vw] w-full text-center">
        <h1 className="text-orange900 leading-[2.5rem] text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl font-poppins mx-[15vw] xl:mb-[4vw] lg:mb-[1.5vw] md:mb-[1vw] sm:mb-[0.5vw] mb-[8vw]">
          Our Tools for {""}
          <span className="font-extrabold">Successful </span>
          Ideation
        </h1>
        <p className="text-base xl:text-2xl lg:text-xl md:text-xl mx-[7vw] xl:mb-[2vw] mb-[8vw]">
          Harness your team's collective intelligence with:
        </p>
      </div>
      <div className="flex flex-wrap gap-[8vw] md:gap-0 lg:gap-0 xl:gap-0 xl:mx-[15vw] lg:mx-[12vw] md:mx-[10vw] sm:mx-[8vw] mx-[5vw] justify-center items-center">
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/2 xl:w-1/2 p-0 ">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/person-icon.svg"
            HeaderText="Anonymity"
            pText="Foster open expression without fear of judgment."
          />
        </div>
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/2 xl:w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/toggle-icon.svg"
            HeaderText="Customizability"
            pText="Tailor the experience to your team’s needs."
          />
        </div>
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/2 xl:w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/folder-icon.svg"
            HeaderText="Organization"
            pText="Unbiased voting followed by collaborative categorization."
          />
        </div>
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/2 xl:w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/eye-icon.svg"
            HeaderText="Focus"
            pText="Structured processes to maintain direction and productivity."
          />
        </div>
      </div>
    </div>
  );
};

export default ToolsForSuccesfulBrainstorming;
