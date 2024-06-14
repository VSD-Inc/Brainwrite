/** @format */

// src/components/TopBar.js
import React from "react";

function TopBar() {
  return (
    <div className="flex flex-wrap justify-between self-stretch px-8 py-4 w-full text-sm font-bold text-center bg-white shadow-sm">
      <img
        loading="lazy"
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd"
        className="shrink-0 my-auto max-w-full aspect-[4.76] w-[120px]"
        alt="Logo"
      />
      <div className="button-img">
        <div className="flex gap-3">
          <div className="login-button px-6 py-2 whitespace-nowrap rounded-2xl border-2 border-sky-950 text-sky-950 hover:bg-gray-100 cursor-pointer">
            Login
          </div>
          <div className="get-started-button px-4 py-2 text-white bg-cyan-600 rounded-2xl hover:bg-cyan-700 cursor-pointer">
            Get started
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
