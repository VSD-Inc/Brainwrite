/** @format */

import React from "react";
import "./WhatIsBrainwriting.css"; // Ensure you have the required CSS file

const ListItem = ({ className, children }) => (
  <li className={`text-[22px] text-white mb-4 relative pl-10 ${className}`}>
    <span>{children}</span>
  </li>
);

const WhatIsBrainwriting = () => {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen w-full text-center bg-gradient-to-b from-[#0D2A4F]/75 to-[#2389AF]/75 p-8 pt-2">
      <h1 className="text-[70px] text-white mb-8 text-70p">
        What is <span className="open-sans-head-eb">Brainwriting?</span>
      </h1>
      <div className="relative max-w-3xl mb-8">
        <img
          className="top-quote-mark absolute top-0 left-0 w-15 h-15 transform -translate-x-8 -translate-y-4"
          src={"https://brainwrite-assets.s3.amazonaws.com/quoteMark.svg"}
          alt="Top Quote"
        />
        <div className="relative-quote-container">
          <p className="text-xl text-white open-sans-head-b quote-text">
            Brainwriting is a group creativity technique where participants
            write down their ideas anonymously, allowing for a diverse range of
            suggestions without the influence of dominant voices or social
            biases. This method fosters equal participation and generates a
            broader array of innovative solutions by evaluating ideas on their
            own merits.
          </p>
          <span className="bottom-quote-container">
            <span>.</span>
            <img
              className="bottom-quote-mark"
              src={"https://brainwrite-assets.s3.amazonaws.com/quoteMark.svg"}
              alt="Bottom Quote"
            />
          </span>{" "}
        </div>
      </div>
      <div className="grid grid-cols-5 gap-12 w-full px-8">
        <div className="col-span-2 flex flex-col">
          <h2 className="text-25px mb-4 open-sans-head-eb">
            TRADITIONAL BRAINSTORMING
          </h2>
          <div className="border-2 p-6 rounded-3xl shadow-md text-left flex-1">
            <ul className="list-none p-0 open-sans-head-b">
              <ListItem className="list-item-before list-item-before-fail">
                Dominant voices overshadow shy
                <br />
                and diverse perspectives.
              </ListItem>
              <ListItem className="list-item-before list-item-before-fail">
                Groupthink and social proof bias
                <br />
                influence idea support.
              </ListItem>
              <ListItem className="list-item-before list-item-before-fail">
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
          <h2 className="open-sans-head-eb text-25px mb-4">BRAINWRITE.IO</h2>
          <div className="bg-[#0D2A4F] p-6 rounded-3xl shadow-md text-left flex-1">
            <ul className="list-none p-0 open-sans-head">
              <ListItem className="list-item-before list-item-before-success">
                Anonymous participation allows
                <br />
                shy individuals and diverse perspectives to shine.
              </ListItem>
              <ListItem className="list-item-before list-item-before-success">
                Brainwrite eliminates social proof bias and groupthink,
                <br />
                ensuring each idea is evaluated on its own merits.
              </ListItem>
              <ListItem className="list-item-before list-item-before-success">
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
