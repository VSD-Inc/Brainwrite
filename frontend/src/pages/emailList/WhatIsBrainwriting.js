/** @format */

import React from "react";
import "./WhatIsBrainwriting.css"; // Ensure you have the required CSS file

const ListItem = ({ className, children }) => (
  <li
    className={`text-[1vw] text-white mb-[1vw] relative pl-[2vw] ${className}`}
  >
    <span>{children}</span>
  </li>
);

const WhatIsBrainwriting = () => {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full text-center bg-gradient-to-b from-[#0D2A4F]/75 to-[#2389AF]/75 p-[2vw] pt-[1vw]">
      <h1 className="text-[2vw] text-white mb-[2vw] text-70p open-sans-head-reg">
        What is <span className="open-sans-head-eb">Brainwriting?</span>
      </h1>
      <div className="relative max-w-3xl mb-[1vw]">
        <img
          className="top-quote-mark absolute top-0 left-0 w-[5vw] h-[5vw] transform -translate-x-[3vw] -translate-y-[2vw]"
          src={"https://brainwrite-assets.s3.amazonaws.com/quoteMark.svg"}
          alt="Top Quote"
        />
        <div className="relative-quote-container">
          <p className="text-[1.5vw] text-white quote-text">
            Brainwriting is a group creativity technique where participants
            write down their ideas anonymously, allowing for a diverse range of
            suggestions without the influence of dominant voices or social
            biases. This method fosters equal participation and generates a
            broader array of innovative solutions by evaluating ideas on their
            own merits.
          </p>
          <img
            className="bottom-quote-mark"
            src={"https://brainwrite-assets.s3.amazonaws.com/quoteMark.svg"}
            alt="Bottom Quote"
          />
        </div>
      </div>
      <div className="grid grid-cols-5 gap-[1vw] w-full px-[2vw]">
        <div className="col-span-2 flex flex-col">
          <h2 className="text-[1.5vw] mb-[2vw] open-sans-eb">
            TRADITIONAL BRAINSTORMING
          </h2>
          <div className="border-2 p-[1.5vw] rounded-3xl shadow-md text-left flex-1 open-sans-p-b">
            <ul className="list-none p-0 open-sans-p-b">
              <ListItem className="list-item-before list-item-before-fail open-sans-p-b">
                Dominant voices overshadow shy
                <br />
                and diverse perspectives.
              </ListItem>
              <ListItem className="list-item-before list-item-before-fail open-sans-p-b">
                Groupthink and social proof bias
                <br />
                influence idea support.
              </ListItem>
              <ListItem className="list-item-before list-item-before-fail open-sans-p-b">
                Discussions often lack structure,
                <br />
                leading to distractions and
                <br />
                poor follow-through.
              </ListItem>
            </ul>
          </div>
        </div>
        <div className="col-span-3 flex flex-col">
          <h2 className="open-sans-eb text-[1.5vw] mb-[2vw]">BRAINWRITE.IO</h2>
          <div className="bg-[#0D2A4F] p-[1.5vw] rounded-3xl shadow-md text-left flex-1">
            <ul className="list-none p-0 open-sans-head">
              <ListItem className="list-item-before list-item-before-success open-sans-p-b">
                Anonymous participation allows
                <br />
                shy individuals and diverse perspectives to shine.
              </ListItem>
              <ListItem className="list-item-before list-item-before-success open-sans-p-b">
                Brainwrite eliminates social proof bias and groupthink,
                <br />
                ensuring each idea is evaluated on its own merits.
              </ListItem>
              <ListItem className="list-item-before list-item-before-success open-sans-p-b">
                Minimized distractions ensure uninterrupted
                <br />
                idea flow, while Brainwrite's boards help
                <br />
                track, evaluate, and prioritize ideas for implementation.
              </ListItem>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIsBrainwriting;
