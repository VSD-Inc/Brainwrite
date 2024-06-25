/** @format */

import React from "react";
import BetterTeamBrainstorming from "./BetterTeamBrainstorming";
import LeverageYourTeam from "./LeverageYourTeam";
import DrawbacksOfTraditional from "./DrawbacksOfTraditional";
import ToolsForSuccesfulBrainstorming from "./ToolsForSuccesfulBrainstorming";
import ReadyToTransform from "./ReadyToTransform";
import useScrollTo from "../../hooks/useScrollTo";
import "./LandingPage.css";

const LandingPage = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();
  const [BetterTeamBrainstormingRef, scrollToBetterTeamBrainstorming] =
    useScrollTo();

  return (
    <div className="scroll-container">
      <div className="scroll-page" ref={BetterTeamBrainstormingRef}>
        <BetterTeamBrainstorming onGetStartedClick={scrollToReadyToTransform} />
      </div>
      <div className="leverage-resize">
        <LeverageYourTeam />
      </div>
      <div className="drawbacks-resize">
        <DrawbacksOfTraditional />
      </div>
      <div className="scroll-page">
        <ToolsForSuccesfulBrainstorming />
      </div>
      <div className="scroll-page" ref={readyToTransformRef}>
        <ReadyToTransform onBackToTopClick={scrollToBetterTeamBrainstorming} />
      </div>
    </div>
  );
};

export default LandingPage;
