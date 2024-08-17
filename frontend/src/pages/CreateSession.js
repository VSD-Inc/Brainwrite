/** @format */

import React, { useState, useEffect } from "react";
import BottomBar from "../components/BottomBar.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import { checkUserAuth } from "../actions/auth.js";
import { makeRoom, startRoom } from "../actions/rooms.js";
import { useDispatch } from "react-redux";
//import io from "socket.io-client";
import { getParticipants } from "../actions/rooms.js";
import socket from "../socket.js"; // Import the shared socket instance
import * as routes from "../constants/routeNames.js";

import _ from "lodash";
const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;

// const socket = io(serverUrl);

const CreateSession = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const defaultSettings = {
    selectedVotingMethod: "Dot voting",
    numberOfRounds: 7,
    ideasPerRound: 3,
    timePerRound: 1, //change back to 5
    anonymity: false,
  };
  const quickBPresetSettings = {
    selectedVotingMethod: "Dot voting",
    numberOfRounds: 3,
    ideasPerRound: 3,
    timePerRound: 2,
    anonymity: true,
  };
  const deepBPresetSettings = {
    selectedVotingMethod: "Random Sampling",
    numberOfRounds: 5,
    ideasPerRound: 6,
    timePerRound: 5,
    anonymity: true,
  };

  const [roomCode, setRoomCode] = useState(
    JSON.parse(localStorage.getItem("room"))?.roomCode
  );
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [loading, setLoading] = useState(true); // Add loading state
  const [quickBIsOpen, setQuickBIsOpen] = useState(false);
  const [deepBIsOpen, setDeepBIsOpen] = useState(false);
  const [presetSelection, setPresetSelection] = useState(0);
  const [teamQuestion, setTeamQuestion] = useState(""); // Add state for team question

  const OnLoadData = location.state?.OnLoadData;
  const [roomSettings, setRoomSettings] = useState(
    OnLoadData ? OnLoadData : defaultSettings
  );
  const [users, setUsers] = useState([]);

  useEffect(() => {
    socket.emit("joinRoom", { roomCode });

    socket.on("userJoined", (email) => {
      console.log("USER JOINED");
      updateUsers();
    });

    return () => {
      socket.off("userJoined");
      socket.emit("leaveRoom", { roomCode });
    };
  }, [roomCode]);

  const updateUsers = async () => {
    if (user && roomCode) {
      const participants = await dispatch(getParticipants(user, roomCode));
      console.log("Participants: ", participants);
      setUsers(participants);
    }
  };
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

  useEffect(() => {
    updateUsers();
  }, []);

  useEffect(() => {
    if (_.isEqual(roomSettings, quickBPresetSettings)) {
      setPresetSelection(1);
    }
    if (_.isEqual(roomSettings, deepBPresetSettings)) {
      setPresetSelection(2);
    }
  }, [roomSettings]);

  const changeQuickBState = () => {
    setQuickBIsOpen(!quickBIsOpen);
  };
  const changeDeepBState = () => {
    setDeepBIsOpen(!deepBIsOpen);
  };
  const startPressed = () => {
    console.log("Start pressed");
    dispatch(startRoom(user, roomSettings, teamQuestion, roomCode, navigate));
  };

  const backArrowPressed = () => {
    navigate(routes.beginHere);
  };
  const customizePressed = () => {
    navigate(routes.sessionSettings, { state: { OnLoadData: roomSettings } });
  };

  //IF YOU EVER GET AUTOMATICALLY REDIRECTED TO LOGIN (On this page or any page)
  //and you are builiding / testing,
  //Find the lines marked *** and comment them out
  //(These lines will be in multiple files)

  useEffect(() => {
    if (user) {
      setLoading(false); //If you comment out the above line, uncomment this
    }
  }, []);

  useEffect(
    () => {
      if (!user) {
        //navigate("/login"); //***
        setLoading(false); //If you comment out the above line, uncomment this
        // } else if (!roomCode) {
      } else {
        dispatch(makeRoom(user, navigate)).then(() => {
          try {
            const room = JSON.parse(localStorage.getItem("room"));
            if (room) {
              setRoomCode(room.roomCode);
            }
          } catch (error) {
            console.error(error);
            setRoomCode("");
          } finally {
            setLoading(false);
          }
        });
      }
    },
    //   else {
    //     setLoading(false);
    //   }
    // }
    []
  );

  const handlePresetSelection = (preset) => {
    setPresetSelection(preset);
    if (preset === 1) {
      setRoomSettings(quickBPresetSettings);
    }
    if (preset === 2) {
      setRoomSettings(deepBPresetSettings);
    }
  };

  if (loading) {
    return <div>Loading...</div>; // Render a loading state
  }

  return (
    <div className="min-h-screen flex flex-col text-xlheader text-center bg-white">
      <div className="flex justify-between">
        <div className="mt-28 ml-5 md:ml-10 w-[20px] hover:cursor-pointer">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/back-arrow-createsession.svg"
            alt="back"
            onClick={backArrowPressed}
          />
        </div>
        <div className="mr-5 md:mr-10 mt-28 hover:cursor-pointer">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/settings-icon-gray-createsession.svg"
            alt="settings"
            onClick={customizePressed}
            className="transition duration-300 ease-in-out hover:rotate-90 rounded-full w-[24px]"
          />
        </div>
      </div>
      <div className="flex-col justify-center mt-4 sm:mt-0">
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-graybrown400 mb-2">
          Session ID:
        </p>
        <h1 className="font-bold text-5xl md:text-6xl text-orange900">
          {roomCode}
        </h1>
        <img
          className="mx-auto mt-1"
          src="https://brainwrite-assets.s3.amazonaws.com/orangeline2.svg"
          alt="line"
        />
      </div>

      {/* closed quick bw mobile */}
      <div className="flex-col justify-center mt-14 md:hidden">
        <div
          className={`hover:cursor-pointer flex justify-between mx-auto rounded-lg py-3.5 my-3 max-w-[335px] ${
            quickBIsOpen ? "hidden" : "block"
          } ${
            presetSelection === 1
              ? "bg-orange300 border-2 border-orange500"
              : "bg-white"
          } drop-shadow-custom`}
          onClick={changeQuickBState}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
            alt="agile"
            className="ml-4"
          />
          <p className="text-sm font-semibold mr-auto ml-4 text-orange900">
            Agile
          </p>
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
            alt="dropdown arrow"
            className="mr-4"
          />
        </div>

        {/* open quick brainwrite mobile */}
        <div
          className={`hover:cursor-pointer mx-auto rounded-lg py-3 my-3 max-w-[335px] ${
            !quickBIsOpen ? "hidden" : "block"
          } ${
            presetSelection === 1
              ? "bg-orange300 border-2 border-orange500"
              : "bg-white"
          } drop-shadow-custom`}
          onClick={changeQuickBState}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
              alt="agile"
              className="ml-4"
            />
            <p className="text-sm font-semibold mr-auto ml-4 text-orange900">
              Agile
            </p>
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
              alt="dropdown arrow"
              className="mr-4 rotate-180"
            />
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-20 text-orange900">
              <li>Up to 6 participants</li>
              <li>3 rounds</li>
              <li>2 minutes per round</li>
              <li>3 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Dot voting</li>
            </ul>
            <div
              className={`border-2 border-orange500 bg-${
                presetSelection === 1 ? "white" : "blue300"
              }/50  rounded-full h-4 w-4 mx-40`}
              id="quickBSelector"
              name="quickBSelector"
              onClick={(e) => {
                e.stopPropagation();
                handlePresetSelection(1);
              }}
            ></div>
          </div>
        </div>

        {/* closed deep brainwrite mobile */}
        <div
          className={`hover:cursor-pointer flex justify-between mx-auto rounded-lg py-3 my-3 max-w-[335px] ${
            deepBIsOpen ? "hidden" : "block"
          } ${
            presetSelection === 2
              ? "bg-blue200 border-2 border-blue400"
              : "bg-white"
          } drop-shadow-custom`}
          onClick={changeDeepBState}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
            alt="comprehensive"
            className="ml-4 px-1"
          />
          <p className="text-sm font-semibold mr-auto ml-4">Comprehensive</p>
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
            alt="dropdown arrow"
            className="mr-4"
          />
        </div>

        {/* open deep brainwrite mobile*/}
        <div
          className={`hover:cursor-pointer mx-auto rounded-lg py-3 my-3 max-w-[335px] ${
            !deepBIsOpen ? "hidden" : "block"
          } ${
            presetSelection === 2
              ? "bg-blue200 border-2 border-blue400"
              : "bg-white"
          } drop-shadow-custom`}
          onClick={changeDeepBState}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
              alt="comprehensive"
              className="ml-4 px-1"
            />
            <p className="text-sm font-semibold mr-auto ml-4">Comprehensive</p>
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
              alt="dropdown arrow"
              className="mr-4 rotate-180"
            />
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-20 text-orange900">
              <li>Up to 6 participants</li>
              <li>5 rounds</li>
              <li>5 minutes per round</li>
              <li>6 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Random sampling voting</li>
            </ul>
            <div
              className={`border-2 border-blue500 bg-${
                presetSelection === 2 ? "white" : "bwpblue"
              }/50 rounded-full h-4 w-4 mx-40`}
              id="deepBSelector"
              name="deepBSelector"
              onClick={(e) => {
                e.stopPropagation();
                handlePresetSelection(2);
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* medium screen deep/quick descriptions */}
      <div className="mt-8 hidden md:flex justify-center">
        <div
          className={`rounded-lg bg-${
            presetSelection === 1 ? "orange200 ring-2 ring-orange500" : "white"
          } hover:bg-orange200 py-3 my-3 w-64 drop-shadow-custom justify-center mx-3 hover:cursor-pointer`}
          onClick={() => handlePresetSelection(1)}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
              alt="agile"
              className="ml-4"
            />
            <p className="text-sm font-medium mr-auto ml-4">Agile</p>
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-10">
              <li>Up to 6 participants</li>
              <li>3 rounds</li>
              <li>2 minutes per round</li>
              <li>3 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Dot voting</li>
            </ul>
          </div>
        </div>

        <div
          className={`rounded-lg py-3 my-3 w-64 justify-center mx-3 hover:cursor-pointer ${
            presetSelection === 2
              ? "bg-blue200 ring-2 ring-blue400"
              : "bg-white hover:bg-blue200"
          } drop-shadow-custom`}
          onClick={() => handlePresetSelection(2)}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
              alt="comprehensive"
              className="ml-4 px-1"
            />
            <p className="text-sm font-medium mr-auto ml-4">Comprehensive</p>
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-10">
              <li>Up to 6 participants</li>
              <li>5 rounds</li>
              <li>5 minutes per round</li>
              <li>6 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Random sampling voting</li>
            </ul>
          </div>
        </div>
      </div>

      {/* customize */}
      <div className="flex justify-center mt-8">
        <button
          className="flex bg-orange500 hover:bg-orange400 text-base text-white py-3 w-[250px] rounded-3xl font-medium justify-center items-center space-x-2"
          onClick={customizePressed}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/settings-white-icon.svg"
            alt="settings"
            className="w-[20px]"
          />
          <span>Customize</span>
        </button>
      </div>

      {/* team question small/mobile */}
      <div className="flex md:hidden">
        <input
          className="text-base w-[335px] h-[50px] pl-6 mt-10 rounded-3xl text-left mx-auto placeholder-graybrown400 text-orange900 focus:border-blue500"
          id="team-question"
          type="text"
          placeholder="Enter your question for the team..."
          value={teamQuestion} // Controlled input
          onChange={(e) => setTeamQuestion(e.target.value)} // Update state on change
        ></input>
      </div>

      {/* start button small/mobile */}
      <div className="flex justify-center md:hidden">
        <button
          className="bg-orange100 hover:bg-orange500 hover:text-white mt-5 rounded-2xl text-base text-justify-center text-items-center text-orange800 font-medium px-12 py-3 mb-5 hover:cursor-pointer"
          onClick={startPressed}
        >
          Start
        </button>
      </div>

      {/* team question medium */}
      <div>
        <div className="hidden md:flex justify-center mt-6">
          <div>
            <input
              className="border-2 border-graybrown400 placeholder-graybrown400 text-orange900 text-base py-3 w-[60vw] pl-6 mr-36 lg:mr-16 xl:mr-0 rounded-3xl text-left focus:border-blue500"
              id="team-question"
              type="text"
              placeholder="Enter your question for the team..."
              value={teamQuestion} // Controlled input
              onChange={(e) => setTeamQuestion(e.target.value)} // Update state on change
            ></input>
          </div>

          {/* start button medium */}
          <div className="absolute right-16">
            <button
              className="bg-orange100 hover:bg-orange500 hover:text-white rounded-2xl text-base text-justify-center text-items-center text-orange800 font-medium px-12 py-3 hover:cursor-pointer"
              onClick={startPressed}
            >
              Start
            </button>
          </div>
        </div>
      </div>
      <div className="mt-5 mb-10">
        <h3 className="text-lg font-bold text-orange900">Participants:</h3>
        <ul>
          {users
            ? users.map((user, index) => (
                <li key={index} className="text-base text-bwgray mt-3">
                  {user}
                </li>
              ))
            : ""}
        </ul>
      </div>
      <div className="mt-auto">
        <BottomBar />
      </div>
    </div>
  );
};

export default CreateSession;
