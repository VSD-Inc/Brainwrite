/** @format */

import React from "react";

const BetterTeamBrainstorming = ({ onGetStartedClick }) => {
  return (
    <div className="min-h-screen w-[full] text-center relative  flex justify-center lg:items-center items-start">
      <div>
        {/* items: */}
        <div className="flex flex-col lg:flex-row items-center justify-center mr-[10vw] lg:mx-0">
          {/* box 1: */}
          <div className="w-full lg:w-[50vw] px-5 lg:px-10 flex flex-col justify-start items-start gap-8 lg:gap-[4vw] lg:mx-0 text-left">
            <div>
              <h1 className="font-poppins text-[6vw] lg:text-[3.5vw] xl:mr-[20vw] mr-[15vw] text-bwdblue leading-tight lg:mr-0 mr-[43vw]">
                Better Team
                <span className="font-extrabold"> Ideation</span>
              </h1>
            </div>
            <div>
              <p className="font-normal mr-0 lg:mr-[20vw] text-[4vw] lg:text-[1.5vw] md:text-[1.2rem] md:mr-[10vw] sm:text-[1.1rem]">
                Unlock creativity and eliminate bias with our innovative
                brainwriting tool
              </p>
            </div>
            <div
              className="font-semibold text-white mt-4 px-[7vw] py-[2vh] bg-bwblue rounded-xl hover:bg-cyan-700 cursor-pointer hidden lg:block"
              onClick={onGetStartedClick}
            >
              Get started
            </div>
          </div>
          <div className="mt-10 lg:mt-0 p-[5%] rounded-3xl w-full xl:w-[28vw] xl:h-[28vw] lg:w-[30vw] lg:h-[30vw]  bg-gray-400 hidden lg:block">
            {/* box 2 */}
          </div>
        </div>

        <div className="rounded-3xl p-[30vw] mx-[15vw] md:p-[18vw] md:mx-[30vw] sm:p-[18vw] sm:mx-[25vw] bg-gray-400 block lg:hidden mt-[10vh] mb-[10vh]">
          {/* box 2 */}
        </div>
        <div
          className="font-semibold text-white mt-4 mx-[23vw] px-[7vw] md:mx-[35vw] sm:mx-[30vw] py-[2vh] bg-bwblue rounded-xl hover:bg-cyan-700 cursor-pointer block lg:hidden"
          onClick={onGetStartedClick}
        >
          Get started
        </div>
      </div>
    </div>
  );
};

export default BetterTeamBrainstorming;
