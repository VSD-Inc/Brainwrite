/** @format */

import React from "react";
import "./PageStyles.css";
import "./DrawbacksOfTraditional.css";

const ListItem = ({ imgUrl, HeaderText, pText }) => {
  return (
    <div className="flex flex-col max-w-md mx-auto text-left text-[20px] text-[#0D2A4F] h-full">
      <div className="flex-shrink-0 w-20 mb-[3vw]">
        <img src={`${imgUrl}`} alt="" className="w-full h-auto"></img>
      </div>
      <div className="flex-grow mb-4">
        <h1 className="extra-bold">{`${HeaderText}`}</h1>
      </div>
      <div className="flex-grow">
        <p className="regular">{`${pText}`}</p>
      </div>
    </div>
  );
};

const DiversityOfThought = () => {
  return (
    <div>
      <div className="flex flex-col items-center justify-center min-h-screen w-full text-center mt-[5vw]">
        <div className="sticky-header">
          <h1 className="text-[#0D2A4F] diversity-head-eb">
            Drawbacks {""}
            <span className="text-[#0D2A4F] diversity-head-reg">
              of Traditional <br />
              Brainstorming
            </span>
          </h1>
        </div>

        <div className="flex justify-center space-x-[9vw] mx-40 mt-[3vw] items-stretch">
          <div className="flex flex-col items-start justify-between h-full">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+85.svg"
              HeaderText="Poor Structure"
              pText="Traditional brainstorming sessions often lack structure, leading to distractions, overlooked ideas, and poor follow-through, reducing overall productivity."
            />
          </div>
          <div className="flex flex-col items-start justify-between h-full">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+123.svg"
              HeaderText="Dominant Voices"
              pText="Dominant voices can overshadow shy and diverse perspectives, stifling a full spectrum of ideas and limiting creativity and effectiveness in brainstorming sessions."
            />
          </div>
          <div className="flex flex-col items-start justify-between h-full">
            <ListItem
              imgUrl="https://brainwrite-assets.s3.amazonaws.com/Group+124.svg"
              HeaderText="Groupthink"
              pText="Groupthink and social proof can bias support for ideas, increasing conformity to the majority opinion and lessening innovative and valuable contributions."
            />
          </div>
        </div>

        <div className="w-[80vw] mt-[6vw]">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/Line+4.svg"
            alt=""
            className="w-full h-auto"
          ></img>
        </div>
      </div>

      <div className="flex mx-[12vw] gap-[4vw] mt-[3vw] text-[#0D2A4F]">
        <div className="text-[2.5vw] ">
          <h1 className="regular">Advantages of {""}</h1>
          <p className="extra-bold mt-[-0.8vw]">Brainwriting</p>
        </div>
        <div className="ml-[1vw] flex-1 flex flex-col space-y-[2vw] text-left text-[1.3vw]">
          <div className="flex items-center gap-[1.6vw]">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
              alt="Check"
              className="w-[2.7vw] h-auto"
            />
            <div>
              <h1 className="extra-bold">Equal Contribution:</h1>
              <p className="regular">
                Anonymity ensures all voices are heard equally.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-[1.6vw]">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
              alt="Check"
              className="w-[2.7vw] h-auto"
            />
            <div>
              <h1 className="extra-bold">Unbiased Evaluation:</h1>
              <p className="regular">
                Removes social proof, fostering unbiased idea assessment.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-[1.6vw]">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/blue-check.svg"
              alt="Check"
              className="w-[2.7vw] h-auto"
            />
            <div>
              <h1 className="extra-bold">Clear Follow-Through:</h1>
              <p className="regular">
                Robust tracking and prioritization ensure valuable ideas are
                implemented.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiversityOfThought;
