/** @format */

import React from "react";
import "./PageStyles.css";
import "./DiversityOfThought.css";

const ListItem = ({ className, children }) => (
  <li
    className={`text-[1vw] text-white mb-[1vw] relative pl-[2vw] ${className}`}
  >
    <span>{children}</span>
  </li>
);

const DiversityOfThought = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full text-center bg-white">
      <div className="sticky-header">
        <h1 className="text-[#0D2A4F] diversity-head-eb">
          Diversity{" "}
          <span className="text-[#0D2A4F] diversity-head-reg">of Thought</span>
        </h1>
        <p className="text-[1.3vw] semi-bold text-[#0D2A4F]">
          Harness your team's collective intelligence; <br />
          <span className="regular">embrace a wider spectrum of ideas.</span>
        </p>
      </div>
      <div className="content">
        <div className="grid-container box-text-size">
          <div className="flex flex-col items-center increased-margin box fixed-height">
            <img
              className="check-mark"
              src={"https://brainwrite-assets.s3.amazonaws.com/CheckMark.svg"}
              alt="Bottom Quote"
            />
            <div className="staggered-box-text bg-opacity-dark-cyan p-6 rounded-2xl shadow-lg text-[#0D2A4F] box-content">
              Our platform promotes anonymity and recognizes individual
              contributions, ensuring innovative ideas from every corner of your
              organization.
            </div>
          </div>
          <div className="flex flex-col items-center increased-margin staggered box fixed-height">
            <img
              className="check-mark"
              src={"https://brainwrite-assets.s3.amazonaws.com/CheckMark.svg"}
              alt="Bottom Quote"
            />
            <div className="staggered-box-text bg-[#0D2A4F] p-6 text-white rounded-2xl shadow-lg box-content">
              Brainwriting fosters more creative ideas by providing a structured
              platform for diverse perspectives.
            </div>
          </div>
          <div className="flex flex-col items-center increased-margin box fixed-height">
            <img
              className="check-mark"
              src={"https://brainwrite-assets.s3.amazonaws.com/CheckMark.svg"}
              alt="Bottom Quote"
            />
            <div className="staggered-box-text bg-[#2389AF] text-white p-6 rounded-2xl shadow-lg box-content">
              Embracing diverse viewpoints leads to more comprehensive and
              innovative solutions.
            </div>
          </div>
          <div className="flex flex-col items-center increased-margin staggered box fixed-height">
            <img
              className="check-mark"
              src={"https://brainwrite-assets.s3.amazonaws.com/CheckMark.svg"}
              alt="Bottom Quote"
            />
            <div className="staggered-box-text bg-[#0D2A4F] text-white opacity-50 p-6 rounded-2xl shadow-lg box-content">
              Inclusive brainstorming harnesses the unique strengths of every
              team member.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiversityOfThought;
