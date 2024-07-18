/** @format */

import React from "react";

const BetterTeamBrainstorming = ({ onGetStartedClick }) => {
  return (
    <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start bg-white">
      <div>
        {/* items: */}
        <div className="flex flex-col lg:flex-row items-center justify-center lg:mr-0 mr-[10vw] mt-10 lg:mt-auto space-x-20">
          {/* box 1: */}
          <div className="w-full lg:w-[50vw] px-5 lg:px-10 flex flex-col justify-start items-start lg:mx-0 text-left">
            <div>
              <h1 className="font-poppins text-3xl xl:text-xlheader lg:text-lgheader md:text-4xl sm:text-3xl mr-[15vw] text-bwdblue lg:mr-0 max-w-[580px] mb-0 lg:mb-4">
                Better Team
                <br></br>
                <span className="font-extrabold"> Ideation</span>
              </h1>
            </div>
            <div>
              <p className="font-normal mr-0 sm:mr-10 max-w-[360px] text-base xl:text-xl lg:text-xl md:text-base mt-2 mb-0 lg:mb-6">
                Unlock creativity and eliminate bias with our innovative
                brainwriting tool
              </p>
            </div>
            <div
              className="font-semibold text-white mt-12 px-[7vw] py-[2vh] bg-bwblue rounded-xl hover:bg-cyan-700 cursor-pointer hidden lg:block"
              onClick={onGetStartedClick}
            >
              Get started
            </div>
          </div>
          <div className="mt-10 lg:mt-0 p-[5%] rounded-3xl w-full xl:w-[28vw] xl:h-[28vw] lg:w-[30vw] lg:h-[30vw]  bg-gray-400 hidden lg:block">
            {/* box 2 */}
          </div>
        </div>

        <div className="rounded-3xl p-[10vw] mx-[10vw] h-[240px] md:p-[8vw] md:mx-[15vw] sm:p-[8vw] sm:mx-[12vw] bg-gray-400 block lg:hidden mt-20 sm:mt-10">
          {/* box 2 */}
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
