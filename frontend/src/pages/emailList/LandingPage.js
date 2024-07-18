/** @format */

import React from "react";
import BetterTeamBrainstorming from "./BetterTeamBrainstorming";
import LeverageYourTeam from "./LeverageYourTeam";
import DrawbacksOfTraditional from "./DrawbacksOfTraditional";
import ToolsForSuccesfulBrainstorming from "./ToolsForSuccesfulBrainstorming";
import ReadyToTransform from "./ReadyToTransform";
import useScrollTo from "../../hooks/useScrollTo";
import "./LandingPage.css";
import BottomBar from "../../components/BottomBar.jsx";

const LandingPage = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();
  const [BetterTeamBrainstormingRef, scrollToBetterTeamBrainstorming] =
    useScrollTo();

  return (
    <div className="scroll-container w-full h-full overflow-auto scroll-smooth text-poppins bg-white ">
      <div className="flex flex-col justify-center items-center w-full">
        <div ref={BetterTeamBrainstormingRef} className="w-full">
          <BetterTeamBrainstorming
            onGetStartedClick={scrollToReadyToTransform}
          />
        </div>
        <div className="w-full">
          <LeverageYourTeam />
        </div>
        <div className="w-full">
          <DrawbacksOfTraditional />
        </div>
        <div className="w-full">
          <ToolsForSuccesfulBrainstorming />
        </div>
        <div ref={readyToTransformRef} className="w-full">
          <ReadyToTransform
            onBackToTopClick={scrollToBetterTeamBrainstorming}
          />
        </div>
        <BottomBar />
      </div>
    </div>
  );
};

export default LandingPage;
