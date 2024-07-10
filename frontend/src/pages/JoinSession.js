/** @format */

import React from "react";
import BottomBar from "../components/BottomBar.jsx";

const JoinSession = () => {

  return (
    <div>
      <div className="h-[100vh] w-[100vw] flex justify-center items-center">
        <div className="flex flex-col items-center">
          <img className="w-[16vw] max-w-[80px] h-auto m-10" src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg" alt="Brainwrite B Logo" />
          <div className="mb-4">
            <div className="flex flex-col items-center">
              <input className="appearance-none border border-gray-400 rounded-lg w-[90vw] max-w-[335px] h-[50px] py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline font-medium" id="username" type="text" placeholder="Enter Session ID">
              </input>
              <button className="items-center m-4 justify-center bg-bwblue hover:bg-bwdblue text-white font-medium px-4 py-2 rounded-full w-[90vw] max-w-[335px] h-[50px]">
                Join
              </button>
            </div>
          </div>
        </div>
      </div >
      <BottomBar />
    </div>
  );
};

export default JoinSession;
