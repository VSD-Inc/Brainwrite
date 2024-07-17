/** @format */

import React, { useState, useEffect } from "react";
import BottomBar from "../components/BottomBar.jsx";
import { useNavigate, useLocation } from "react-router-dom";
import { makeRoom } from "../actions/rooms.js";
import { useDispatch } from "react-redux";

const CreateSession = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [roomCode, setRoomCode] = useState("");
  const [loading, setLoading] = useState(true); // Add loading state

  const [quickBIsOpen, setQuickBIsOpen] = useState(false);
  const [deepBIsOpen, setDeepBIsOpen] = useState(false);
  const changeQuickBState = () => {
    setQuickBIsOpen(!quickBIsOpen);
  };
  const changeDeepBState = () => {
    setDeepBIsOpen(!deepBIsOpen);
  };

  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user) {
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
          setLoading(false); // Set loading to false after processing
        }
      });
    }
  }, [dispatch, navigate, user]);

  if (loading) {
    return <div>Loading...</div>; // Render a loading state
  }

  return (
    <div className="h-full text-xlheader">
      <div className="flex justify-between">
        <div className="mt-28 ml-5 md:ml-10 w-[20px] hover:cursor-pointer">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/backarrow.svg"
            alt="back"
          />
        </div>
        <div className="mr-5 md:mr-10 mt-28 w-[20px] hover:cursor-pointer">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/settings.svg"
            alt="settings"
          />
        </div>
      </div>
      <div className="flex-col justify-center mt-4 sm:mt-0">
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#8694A7] mb-2">
          Session ID:
        </p>
        <h1 className="font-bold text-5xl md:text-6xl">{roomCode}</h1>
        <img
          className="mx-auto mt-1"
          src="https://brainwrite-assets.s3.amazonaws.com/orangeline.svg"
          alt="line"
        />
      </div>

      {/* closed quick bw */}

      <div className="flex-col justify-center mt-14 md:hidden">
        <div
          className={`hover:cursor-pointer flex justify-between mx-auto rounded-lg bg-white py-3 my-3 max-w-[335px] drop-shadow-custom ${
            quickBIsOpen ? "hidden" : "block"
          }`}
          onClick={changeQuickBState}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
            alt="quick brainwrite"
            className="ml-4"
          />
          <p className="text-sm font-medium mr-auto ml-4">Quick Brainwrite</p>
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
            alt="dropdown arrow"
            className="mr-4"
          />
        </div>

        {/* open quick brainwrite */}

        <div
          className={`hover:cursor-pointer mx-auto rounded-lg bg-white py-3 my-3 max-w-[335px] drop-shadow-custom ${
            !quickBIsOpen ? "hidden" : "block"
          }`}
          onClick={changeQuickBState}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
              alt="quick brainwrite"
              className="ml-4"
            />
            <p className="text-sm font-medium mr-auto ml-4">Quick Brainwrite</p>
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
              alt="dropdown arrow"
              className="mr-4 rotate-180"
            />
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-20">
              <li>Up to 6 participants</li>
              <li>5 rounds</li>
              <li>5 minutes per round</li>
              <li>6 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Random sampling voting</li>
            </ul>
          </div>
        </div>

        {/* closed deep brainwrite */}

        <div
          className={`hover:cursor-pointer flex justify-between mx-auto rounded-lg py-3 my-3 max-w-[335px] bg-white drop-shadow-custom ${
            deepBIsOpen ? "hidden" : "block"
          }`}
          onClick={changeDeepBState}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
            alt="deep brainwrite"
            className="ml-4 px-1"
          />
          <p className="text-sm font-medium mr-auto ml-4">Deep Brainwrite</p>
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
            alt="dropdown arrow"
            className="mr-4"
          />
        </div>

        {/* open deep brainwrite */}
        <div
          className={`hover:cursor-pointer mx-auto rounded-lg bg-white py-3 my-3 max-w-[335px] drop-shadow-custom ${
            !deepBIsOpen ? "hidden" : "block"
          }`}
          onClick={changeDeepBState}
        >
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
              alt="deep brainwrite"
              className="ml-4 px-1"
            />
            <p className="text-sm font-medium mr-auto ml-4">Deep Brainwrite</p>
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/dropdownarrow.svg"
              alt="dropdown arrow"
              className="mr-4 rotate-180"
            />
          </div>
          <div className="flex-col justify-center items-center">
            <ul className="text-xs list-disc list-inside mt-4 mb-2 space-y-0 text-left ml-20">
              <li>Up to 6 participants</li>
              <li>3 rounds</li>
              <li>2 minutes per round</li>
              <li>3 ideas per round</li>
              <li>Anonymous ideas</li>
              <li>Dot voting</li>
            </ul>
          </div>
        </div>
      </div>

      {/* medium screen deep/quick descriptions */}

      <div className="mt-8 hidden md:flex justify-center">
        <div className="rounded-lg bg-white hover:bg-bwpblue py-3 my-3 w-64 drop-shadow-custom justify-center mx-3 hover:cursor-pointer">
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/quickbrainwrite.svg"
              alt="quick brainwrite"
              className="ml-4"
            />
            <p className="text-sm font-medium mr-auto ml-4">Quick Brainwrite</p>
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
            {/* <button className="bg-bwblue rounded-2xl text-sm text-justify-center text-items-center text-white font-medium px-8 py-2">
                            Select
                        </button> */}
          </div>
        </div>

        <div className="rounded-lg bg-white hover:bg-bwpblue py-3 my-3 w-64 drop-shadow-custom justify-center mx-3 hover:cursor-pointer">
          <div className="flex justify-between">
            <img
              src="https://brainwrite-assets.s3.amazonaws.com/deeplightbulb.svg"
              alt="deep brainwrite"
              className="ml-4 px-1"
            />
            <p className="text-sm font-medium mr-auto ml-4">Deep Brainwrite</p>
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
      </div>

      {/* customize */}

      <div className="flex justify-center mt-8">
        <button className="flex bg-bworange hover:bg-bwdorange text-base py-3 w-[250px] rounded-3xl font-medium justify-center items-center space-x-2">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/settings.svg"
            alt="settings"
            className="w-[20px]"
          />
          <span>Customize</span>
        </button>
      </div>

      {/* team question small/mobile */}

      <div className="flex md:hidden">
        <input
          className="bg-bwpblue text-base w-[335px] h-[50px] pl-6 mt-10 rounded-3xl text-left mx-auto focus:outline-bwblue"
          id="team-question"
          type="text"
          placeholder="Enter your question for the team..."
        ></input>
      </div>

      {/* start button small/mobile */}

      <div className="flex justify-center md:hidden">
        <button className="bg-bwblue hover:bg-bwdblue mt-10 rounded-2xl text-base text-justify-center text-items-center text-white font-medium px-12 py-3 mb-20 hover:cursor-pointer">
          Start
        </button>
      </div>

      {/* team question medium */}

      <div>
        <div className="hidden md:flex justify-center mt-8">
          <div>
            <input
              className="bg-bwpblue text-base py-3 w-[60vw] pl-6 mr-32 lg:mr-16 xl:mr-0 rounded-3xl text-left focus:outline-bwblue"
              id="team-question"
              type="text"
              placeholder="Enter your question for the team..."
            ></input>
          </div>

          {/* start button medium */}

          <div className="absolute right-10 ml-10">
            <button className="bg-bwblue hover:bg-bwdblue rounded-2xl text-base text-justify-center text-items-center text-white font-medium px-12 py-3 hover:cursor-pointer">
              Start
            </button>
          </div>
        </div>
      </div>

      {/* <BottomBar /> */}
    </div>
  );
};

export default CreateSession;
