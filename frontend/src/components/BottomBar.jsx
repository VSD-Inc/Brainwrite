/** @format */

// src/components/TopBar.js
import React from "react";

function BottomBar() {
  return (
    <div className="bottom-bar">
      <div className="flex justify-between items-center px-8 py-[2.6vh] w-full text-sm font-bold bg-[#0D2A4F] drop-shadow-md">
        <div className="os-semi-bold text-white text-[0.8rem]">
          Brainwrite.io © 2024
        </div>
        <div className="flex items-center space-x-4">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/ig-icon.svg"
            alt="Instagram"
            className="cursor-pointer"
          />
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/x-icon.svg"
            alt="X"
            className="cursor-pointer"
          />
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/linkedin-icon.svg"
            alt="LinkedIn"
            className="cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

export default BottomBar;
