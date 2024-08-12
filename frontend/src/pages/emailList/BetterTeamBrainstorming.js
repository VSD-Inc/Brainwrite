/** @format */

import React from "react";

const BetterTeamBrainstorming = ({ onGetStartedClick }) => {
  return (
    <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start bg-white mx-5 md:mx-10">
      {/* <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start bg-blue-600"> */}
      <div>
        {/* items: */}
        <div className="flex flex-col lg:flex-row items-center justify-center mt-10 lg:-mt-36">
          {/* box 1: */}
          <div className="w-full px-5 lg:px-10 flex flex-col justify-start items-start lg:mx-0 text-left">
            <div>
              <h1 className="font-poppins font-normal text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl mr-[15vw] text-orange900 lg:mr-0 max-w-[580px] mb-0 lg:mb-1">
                Better Team
                <br></br>
                <span className="font-semibold"> Ideation</span>
              </h1>
            </div>
            <div>
              <p className="font-normal mr-0 sm:mr-10 max-w-[360px] text-base xl:text-xl lg:text-xl md:text-base mt-1 mb-[0vh] lg:mb-6 text-orange900">
                Unlock creativity and eliminate bias with our innovative
                brainwriting tool
              </p>
            </div>
            <div
              className="font-semibold text-white mt-6 px-20 py-4 bg-orange500 rounded-full hover:bg-orange300 cursor-pointer hidden lg:block"
              // className="font-semibold text-bwblue mt-12 px-[7vw] py-[2vh] bg-white rounded-xl hover:bg-cyan-700 cursor-pointer hidden lg:block"
              onClick={onGetStartedClick}
            >
              Join the Waitlist
            </div>
          </div>
          <div className="mt-10 lg:mt-0 p-[5%] rounded-3xl w-full  hidden lg:block">
            <video
              className="w-full h-auto object-cover rounded-full "
              src="https://brainwrite-assets.s3.amazonaws.com/landing-page-animation.mov"
              loop
              autoPlay
              muted
            ></video>{" "}
          </div>
        </div>

        <div className="">
          <video
            className="w-[25rem] h-auto object-cover rounded-full block lg:hidden "
            src="https://brainwrite-assets.s3.amazonaws.com/landing-page-animation.mov"
            loop
            autoPlay
            muted
          ></video>{" "}
        </div>
        <div
          className="font-semibold max-w-[165px] text-white mt-20 sm:mt-16 md:mt-10 mx-auto px-2 md:mx-auto sm:mx-auto py-[2vh] bg-orange500 rounded-full hover:bg-orange300 cursor-pointer block lg:hidden"
          onClick={onGetStartedClick}
        >
          Join the Waitlist
        </div>
      </div>
    </div>
  );
};

export default BetterTeamBrainstorming;
