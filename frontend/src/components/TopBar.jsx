/** @format */

// src/components/TopBar.js
import React from "react";
import "./TopBar.css";

function TopBar() {
  return (
    <div className="top-bar open-sans-button-eb flex flex-wrap justify-between self-stretch px-8 py-[2.4vh] w-full text-sm font-bold text-center bg-white drop-shadow-md">
      <img
        loading="lazy"
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd"
        className="shrink-0 my-auto max-w-full aspect-[4.76] w-[120px]"
        alt="Logo"
      />
      <div className="button-img">
        <div className="flex gap-3">
          {/* <div className="login-button w-32 px-6 py-2 whitespace-nowrap rounded-lg border-2 border-sky-950 text-sky-950 hover:bg-gray-100 cursor-pointer">
            Login
          </div>
          <div className="get-started-button w-32 px-4 py-2 text-white bg-[#2389AF] rounded-lg hover:bg-cyan-700 cursor-pointer">
            Get started
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default TopBar;
