/** @format */

import React from "react";

const BetterTeamBrainstorming = ({ onGetStartedClick }) => {
  return (
    <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start bg-white">
      {/* <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start bg-blue-600"> */}
      <div>
        {/* items: */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:mr-0 mr-[10vw] mt-10 lg:mt-auto space-x-20 bg-">
          {/* box 1: */}
          <div className="w-full lg:w-[50vw] px-5 lg:px-10 flex flex-col justify-start items-start lg:mx-0 text-left">
            <div>
              <h1 className="font-poppins text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl mr-[15vw] text-orange900 lg:mr-0 max-w-[580px] mb-0 lg:mb-4">
                {/* <h1 className="font-poppins text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl mr-[15vw] text-white lg:mr-0 max-w-[580px] mb-0 lg:mb-4"> */}
                Better Team
                <br></br>
                <span className="font-extrabold"> Ideation</span>
              </h1>
            </div>
            <div>
              <p className="font-normal mr-0 sm:mr-10 max-w-[360px] text-base xl:text-xl lg:text-xl md:text-base mt-2 mb-[0vh] lg:mb-6 text-orange900">
                {/* <p className="font-normal mr-0 sm:mr-10 max-w-[360px] text-base xl:text-xl lg:text-xl md:text-base mt-2 mb-[0vh] lg:mb-6 text-white"> */}
                Unlock creativity and eliminate bias with our innovative
                brainwriting tool
              </p>
            </div>
            <div
              className="font-semibold text-white mt-12 px-[7vw] py-[2vh] bg-bwblue rounded-xl hover:bg-cyan-700 cursor-pointer hidden lg:block"
              // className="font-semibold text-bwblue mt-12 px-[7vw] py-[2vh] bg-white rounded-xl hover:bg-cyan-700 cursor-pointer hidden lg:block"
              onClick={onGetStartedClick}
            >
              Get started
            </div>
          </div>
          <div className="mt-10 lg:mt-0 p-[5%] rounded-3xl w-full  hidden lg:block">
            <video
              className="w-full h-auto object-cover w-[30rem] rounded-full "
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
          className="font-semibold max-w-[165px] text-white mt-20 sm:mt-16 md:mt-10 mx-auto px-2 md:mx-auto sm:mx-auto py-[2vh] bg-bwblue rounded-xl hover:bg-cyan-700 cursor-pointer block lg:hidden"
          onClick={onGetStartedClick}
        >
          Get started
        </div>
      </div>
    </div>
  );
};

export default BetterTeamBrainstorming;
