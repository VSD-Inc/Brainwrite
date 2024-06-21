/** @format */

import React from "react";
import "./BetterTeamBrainstorming.css"; // Make sure to create this CSS file

const BetterTeamBrainstorming = ({ onGetStartedClick }) => {
  return (
    <div className="container flex flex-col items-center justify-center min-h-screen w-full text-center relative">
      <div className="absolute top-[21%] bottom-[30%] w-full px-[5%] flex justify-between">
        <div className="content-box pt-0 pr-[5%] pb-0 rounded-3xl text-left flex flex-col justify-between items-start">
          <div>
            <h1 className="heading better-team-text" style={{ margin: "0" }}>
              Better Team
              <span className="brainstorming-text"> Brainstorming</span>
            </h1>
            <p className="description open-sans-reg">
              Unlock creativity and eliminate bias with our innovative
              brainwriting tool
            </p>
          </div>
          <div
            className="get-started-button-large mt-auto px-4 py-2 bg-[#2389AF] rounded-xl hover:bg-cyan-700 cursor-pointer"
            style={{ margin: "0" }}
            onClick={onGetStartedClick}
          >
            <span>Get started</span>
          </div>
        </div>
        <div className="info-box border-2 p-[5%] rounded-3xl shadow-md text-left bg-gray-400">
          {/* Add content for the second box here */}
        </div>
      </div>
    </div>
  );
};

export default BetterTeamBrainstorming;
