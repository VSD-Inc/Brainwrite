/** @format */

// src/components/TopBar.js
import React from "react";
import "./TopBar.css";

function TopBar() {
  return (
    <div className="top-bar open-sans-button-eb py-4 w-full text-sm font-bold text-center bg-white drop-shadow-md">
      <div className="mx-5 md:mx-10 lg:mx-20 flex justify-between">
        <img
          loading="lazy"
          src="https://brainwrite-assets.s3.amazonaws.com/logo-orange-nocirc.svg"
          className="my-auto h-[48px]"
          alt="Logo"
        />
        <div className="button-img">
          <div className="flex justify-center items-center gap-4">
            <div className="login-button w-32 px-6 py-2 rounded-lg border border-orange900 text-orange900 text-base font-normal hover:bg-orange900 hover:border-orange900 hover:text-white cursor-pointer">
              Sign in
            </div>
            <div className="get-started-button w-32 px-6 py-2 text-orange500 bg-orange100 rounded-lg hover:bg-orange500 hover:text-white cursor-pointer whitespace-nowrap text-base font-normal border border-orange100 hover:border-orange500">
              Sign up
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
