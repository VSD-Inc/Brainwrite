/** @format */

import React, { useState, useEffect } from "react";
import "./PageStyles.css";
import "./ReadyToTransform.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BottomBar from "../../components/BottomBar.jsx";

const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;

const ReadyToTransform = ({ onBackToTopClick }) => {
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const postEmail = async (email) => {
    console.log("Posting email:", email);
    try {
      const response = await axios.post(
        `${serverUrl}/api/postEmail`,
        { email: email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 201) {
        console.log("Email saved successfully");
        navigate("/signup-successful");
      } else {
        console.error("Failed to save email:", response.data);
        setError("Connection Error");
      }
    } catch (error) {
      console.error("Error posting email:", error);
      setError("Connection Error");
    }
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      if (validateEmail(emailInput)) {
        setError("");
        postEmail(emailInput);
      } else {
        setError("Please enter a valid email address.");
      }
    }
  };

  const handleSignUpClick = () => {
    if (validateEmail(emailInput)) {
      setError("");
      postEmail(emailInput);
    } else {
      setError("Please enter a valid email address.");
    }
  };

  const [isLgScreen, setIsLgScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsLgScreen(window.innerWidth >= 1024);
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up event listener
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full min-h-screen flex flex-col justify-between bg-white">
      <div className="flex-grow flex flex-col items-center justify-center w-full text-[#0D2A4F] text-center">
        <img
          src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg"
          alt="Brainwrite Logo"
          className="w-[100px] mt-[20vw] mb-[6vw] sm:w-[10vw] sm:mt-[10vw] sm:mb-[4vw] md:w-[9vw] md:mt-[7vw] md:mb-[3vw] lg:w-[5.5vw] lg:mt-[10vw] lg:mb-[3vw] xl:w-[6vw] xl:mt-[10vw] xl:mb-[3vw] h-auto ready-to-transform-logo"
        ></img>
        {/* <h1 className="text-4xl sm:text-3xl regular mb-[8vw] mx-[4vw] sm:mb-[2vw] sm:mx-[10vw] md:mx-[6vw] md:mb-[2vw] md:mx-[36vw] lg:mb-[2vw] lg:mx-[24vw]  xl:mb-[2vw] xl:mx-[36vw] ready-to-transform-title">
          Ready to <span className="extra-bold"> Transform </span> <br />
          Your Ideation?
        </h1> */}
        <h1 className="leading-[1.6rem] font-semibold mb-[3.5vw] mx-[20vw] sm:mb-[1.6vw] sm:mx-[20vw] md:mb-[1.6vw] md:mx-[20vw] lg:mb-[1.6vw] lg:mx-[18vw] text-xl xl:mb-[0.8vw] xl:mx-[36vw] ready-to-transform-subtitle">
          Innovate Together Distraction-Free
        </h1>
        <p className="regular mx-[10vw] mb-[10vw] text-sm sm:text-sm sm:mx-[18vw] sm:mb-[3vw] md:text-sm md:mx-[28vw] md:mb-[3vw] lg:text-sm lg:mx-[30vw] lg:mb-[2.5vw] xl:text-sm xl:mx-[34vw] xl:mb-[2.5vw] ready-to-transform-description">
          Sign up now to be among the first to experience {""}
          {isLgScreen && <br />}
          our groundbreaking brainwriting tool. Enter your {""}
          {isLgScreen && <br />}
          email below for updates and exclusive early access.
        </p>
        <div className="mb-[3vw] flex items-center justify-center border-[1.33px] border-[#8694A7] rounded-md mx-auto w-[80vw] px-4 py-[2.8vw] sm:mb-4 sm:w-[40vw] sm:px-4 sm:py-[1.4vw] md:w-[30vw] md:px-4 md:py-[0.8vw] lg:w-[25vw] lg:px-3 lg:py-[0.8vw] xl:w-[20vw] xl:px-2 xl:py-[0.7vw] text-[#0D2A4F] text-xs sm:text-sm">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/email-icon.svg"
            alt="email icon"
            className="h-auto w-4 sm:w-3 lg:w-4 ready-to-transform-email-icon"
          ></img>
          <input
            placeholder="Email"
            value={emailInput}
            onChange={(e) => {
              setEmailInput(e.target.value);
              setError("");
            }}
            onKeyPress={handleKeyPress}
            className="ml-2 w-full border-none focus:outline-none placeholder-[#8694A7] text-[#0D2A4F] ready-to-transform-email-input"
          />
        </div>
        {error && (
          <div className="regular text-red-500 mb-[3vw] sm:mb-[3vw] md:mb-[2.5vw] lg:mb-[2vw] xl:mb-[1.5vw] text-xs sm:text-xs ready-to-transform-error">
            {error}
          </div>
        )}
        <div
          className="mb-[18vw] flex justify-center rounded-3xl w-[75vw] px-2 py-[3.3vw] text-sm sm:mb-[5vw] sm:w-[40vw] sm:px-2 sm:py-[1.4vw] md:py-[1vw] md:w-[30vw] lg:mb-[2.5vw] lg:w-[25vw] lg:px-2 lg:py-[0.9vw] xl:mb-[3vw] xl:w-[20vw] xl:px-2 xl:py-[0.9vw] semi-bold text-white bg-[#2389AF] hover:bg-cyan-700 cursor-pointer ready-to-transform-sign-up"
          onClick={handleSignUpClick}
        >
          Sign Up
        </div>
        <div
          className="flex justify-center rounded-lg mb-[0.5vw] w-[16.6vw] px-2 py-[1.2vw] regular border-[#0D2A4F]/50 text-[#0D2A4F]/50 text-[1.8vw] sm:w-[16.6vw] sm:px-2 sm:py-[1.2vw] sm:text-[1.8vw] md:w-[14vw] md:text-[1.4vw] lg:w-[12vw] lg:px-2 lg:py-[1vw] lg:text-[1.2vw] xl:w-[8.3vw] xl:px-2 xl:py-[0.6vw] xl:text-[0.9vw] hover:text-black hover:stroke-white cursor-pointer ready-to-transform-back-to-top"
          onClick={onBackToTopClick}
        >
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/CaretB.svg"
            alt="^"
            className="mr-[0.8vw] mb-0 h-auto w-[8vw] sm:mr-[0.8vw] sm:w-[3.6vw] md:w-[2.5vw] lg:mr-[0.6vw] lg:w-[2vw] xl:mr-[0.4vw] xl:w-[1.8vw] sm:mb-[4vw]"
          ></img>
        </div>
      </div>
      <BottomBar />
    </div>
  );
};

export default ReadyToTransform;
