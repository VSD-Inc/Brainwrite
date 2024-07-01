/** @format */

import React from "react";
import "./PageStyles.css";

const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col xl:w-[22vw] lg:w-[30vw] md:w-[40vw] sm:w-[45vw] w-[90vw] mx-auto text-left xl:text-[1.2vw] lg:text-[1.5vw] md:text-[2vw] sm:text-[2.5vw] text-[4vw] text-[#0D2A4F] h-full flex-1 xl:p-4 lg:p-3 md:p-2 sm:p-1 p-0">
      <div className="flex-shrink-0 xl:w-20 lg:w-16 md:w-14 sm:w-12 w-10 mb-[1.5vw]">
        <img
          src={`${imgUrl}`}
          alt=""
          className="xl:w-[2.5vw] lg:w-[3.5vw] md:w-[4vw] sm:w-[5vw] w-[8vw] h-auto"
        ></img>
      </div>
      <div className="flex-grow">
        <h1 className="extra-bold">{`${HeaderText}`}</h1>
      </div>
      <div className="flex-grow">
        <p className="regular">{`${pText}`}</p>
      </div>
    </div>
  );
};

const ToolsForSuccesfulBrainstorming = () => {
  return (
    <div className="bg-white sm:bg-red-500 md:bg-orange-500 lg:bg-yellow-500 xl:bg-green-500 2xl:bg-blue-500 w-full h-full">
      <div className="text-[#0D2A4F] flex flex-col items-center align-start xl:mt-[4vw] lg:mt-[3vw] md:mt-[2vw] sm:mt-[1vw] mt-[2vw] xl:mb-[4vw] lg:mb-[3vw] md:mb-[2vw] sm:mb-[1vw] mb-[2vw] w-full text-center">
        <div className="sticky-header">
          <h1 className="text-[#0D2A4F] diversity-head-reg xl:mb-[2vw] lg:mb-[1.5vw] md:mb-[1vw] sm:mb-[0.5vw] mb-[1vw]">
            Our Tools for {""}
            <span className="diversity-head-eb">Successful </span>
            Ideation
          </h1>
          <p className="actual-semi-bold xl:text-[1.3vw] lg:text-[1.5vw] md:text-[2vw] sm:text-[2.5vw] text-[3vw]">
            Harness your team's collective intelligence with:
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-[0vw] xl:mx-[15vw] lg:mx-[12vw] md:mx-[10vw] sm:mx-[8vw] mx-[5vw]">
        <div className="w-full sm:w-full md:w-1/2 lg:w-1/2 xl:w-1/2 p-0">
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
