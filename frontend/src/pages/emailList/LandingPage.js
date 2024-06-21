/** @format */

import React from "react";
import BetterTeamBrainstorming from "./BetterTeamBrainstorming";
import WhatIsBrainwriting from "./WhatIsBrainwriting";
import DiversityOfThought from "./DiversityOfThought";
import ToolsForSuccesfulBrainstorming from "./ToolsForSuccesfulBrainstorming";
import ReadyToTransform from "./ReadyToTransform";
import useScrollTo from "../../hooks/useScrollTo"; // Import the custom hook
import "./LandingPage.css";

const LandingPage = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <div className="scroll-container">
      <div className="scroll-page">
        <BetterTeamBrainstorming onGetStartedClick={scrollToReadyToTransform} />
      </div>
      <div className="scroll-page">
        <WhatIsBrainwriting />
      </div>
      <div className="scroll-page">
        <DiversityOfThought />
      </div>
      <div className="scroll-page">
        <ToolsForSuccesfulBrainstorming />
      </div>
      <div className="scroll-page" ref={readyToTransformRef}>
        <ReadyToTransform />
      </div>
    </div>
  );
};

export default LandingPage;
