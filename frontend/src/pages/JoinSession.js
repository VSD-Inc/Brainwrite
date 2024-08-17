/** @format */

import React, { useState, useEffect } from "react";
import BottomBar from "../components/BottomBar.jsx";
import { joinRoom } from "../actions/rooms.js";
import { checkUserAuth } from "../actions/auth.js";

import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import * as routes from "../constants/routeNames.js";

const JoinSession = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [roomCode, setRoomCode] = useState(""); // State to manage room code input
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const checkAuthStatus = async () => {
    console.log("Checking user auth");
    const authenticated = await dispatch(checkUserAuth(user, navigate));
    if (!authenticated) {
      navigate(routes.login);
    }
  };

  useEffect(() => {
    if (!user) {
      console.log(!user);
      navigate(routes.login);
    } else {
      if (user) {
        checkAuthStatus();
      }
    }
  }, []);

  const joinClicked = () => {
    if (user) {
      if (roomCode.length == 4) {
        dispatch(joinRoom(user, roomCode, navigate));
      } else {
        if (roomCode == 0) {
          console.log("Please enter 4 character session ID (Case Sensitive).");
        } else {
          console.log("Session ID must be 4 characters (Case Sensitive).");
        }
      }
    }
  };

  return (
    <div>
      <div className="h-[100vh] w-[100vw] flex justify-center items-center">
        <div className="flex flex-col items-center">
          <img
            className="w-[16vw] max-w-[80px] h-auto m-10"
            src="https://brainwrite-assets.s3.amazonaws.com/logo-orange.svg"
            alt="Brainwrite B Logo"
          />
          <div className="mb-4">
            <div className="flex flex-col items-center">
              <input
                className="appearance-none border border-graybrown400 rounded-lg w-[90vw] max-w-[335px] h-[50px] py-2 px-3 text-orange900 leading-tight focus:outline-none focus:shadow-outline font-medium placeholder-graybrown400"
                id="roomCode"
                type="text"
                placeholder="Enter Session ID"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value)}
              />
              <button
                className="items-center m-4 justify-center bg-orange500 hover:bg-orange400 text-white font-medium px-4 py-2 rounded-full w-[90vw] max-w-[335px] h-[50px]"
                onClick={joinClicked}
              >
                Join
              </button>
            </div>
          </div>
        </div>
      </div>
      <BottomBar />
    </div>
  );
};

export default JoinSession;
