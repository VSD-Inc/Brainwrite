/** @format */

import React from "react";
import "./PageStyles.css";
const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col w-[22vw] mx-auto text-left text-[1.2vw] text-[#0D2A4F] h-full flex-1 p-4">
      <div className="flex-shrink-0 w-20 mb-[1.5vw]">
        <img src={`${imgUrl}`} alt="" className="w-[2.5vw] h-auto"></img>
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
    <div className="bg-gradient-to-b from-[#FFFFFF] to-[#FFCDAA] w-full h-full">
      <div className="text-[#0D2A4F] flex flex-col items-center align-start mt-[4vw] mb-[4vw] w-full text-center">
        <div className="sticky-header">
          <h1 className="text-[#0D2A4F] diversity-head-reg mb-[2vw]">
            Our Tools for {""}
            <span className=" diversity-head-eb">Successful </span>
            Ideation
          </h1>
          <p className="actual-semi-bold text-[1.3vw]">
            Harness your team's collective intelligence with:
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-[0vw] mx-[15vw]">
        <div className="w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/person-icon.svg"
            HeaderText="Anonymity"
            pText="Foster open expression without fear of judgment."
          />
        </div>
        <div className="w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/toggle-icon.svg"
            HeaderText="Customizability"
            pText="Tailor the experience to your team’s needs."
          />
        </div>
        <div className="w-1/2 p-0">
          <ListItem
            imgUrl="https://brainwrite-assets.s3.amazonaws.com/folder-icon.svg"
            HeaderText="Organization"
            pText="Unbiased voting followed by collaborative categorization."
          />
        </div>
        <div className="w-1/2 p-0">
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
