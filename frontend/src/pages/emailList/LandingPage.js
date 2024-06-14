/** @format */

import React from "react";
import WhatIsBrainwriting from "./WhatIsBrainwriting";
import DiversityOfThought from "./DiversityOfThought";
import ToolsForSuccesfulBrainstorming from "./ToolsForSuccesfulBrainstorming";
import ReadyToTransform from "./ReadyToTransform";
import "./LandingPage.css";

const pages = [
  <WhatIsBrainwriting />,
  <DiversityOfThought />,
  <ToolsForSuccesfulBrainstorming />,
  <ReadyToTransform />,
];

const LandingPage = () => {
  return (
    <div className="scroll-container">
      {pages.map((Page, index) => (
        <div key={index} className="scroll-page">
          {Page}
        </div>
      ))}
    </div>
  );
};

export default LandingPage;
