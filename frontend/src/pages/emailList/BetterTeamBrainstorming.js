/** @format */

import React from "react";
import "./BetterTeamBrainstorming.css"; // Make sure to create this CSS file

const BetterTeamBrainstorming = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full text-center bg-white ">
      <div className="grid grid-cols-2 gap-[10vw] w-full max-w-[600vw] px-[2vw] container-move-up">
        <div className="p-[2vw] rounded-3xl text-left flex-1">
          <h1 className="mb-[1vw] better-team-text">
            Better Team
            <span className="brainstorming-text"> Brainstorming</span>
          </h1>
          <p className="open-sans-reg">
            Unlock creativity and eliminate bias with our innovative
            brainwriting tool
          </p>
          <div className="get-started-button-large px-4 py-200 bg-[#2389AF] rounded-xl hover:bg-cyan-700 cursor-pointer">
            <span>Get started</span>
          </div>
        </div>
        <div className="border-2 p-[2vw] rounded-3xl shadow-md text-left flex-1 open-sans-p-b bg-gray-400">
          {/* Add content for the second box here */}
        </div>
      </div>
    </div>
  );
};

export default BetterTeamBrainstorming;
