/** @format */

import React, { useState, useEffect } from "react";
import "./PageStyles.css";
import "./ReadyToTransform.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;
//const serverUrl = "http://localhost:4000";

const ReadyToTransform = ({ onBackToTopClick }) => {
  const [emailInput, setEmailInput] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // const [firstEmail, setFirstEmail] = useState(null);

  // useEffect(() => {
  //   const fetchFirstEmail = async () => {
  //     console.log("Fetching the first email...");
  //     try {
  //       const response = await axios.get(`${serverUrl}/api/getFirstEmail`);
  //       console.log("First email fetched:", response.data);
  //       setFirstEmail(response.data);
  //     } catch (error) {
  //       console.error("Error fetching first email:", error);
  //     }
  //   };
  //   fetchFirstEmail();
  // }, []);

  const postEmail = async (email) => {
    console.log("Posting email:", email);
    try {
      const response = await axios.post(
        `${serverUrl}/api/postEmail`,
        { email },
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

  return (
    <div className="bg-white flex flex-col align-start items-center w-full h-full text-[#0D2A4F] text-center">
      <img
        src="https://brainwrite-assets.s3.amazonaws.com/Brainwrite+Logo+PF+1.svg"
        alt="Brainwrite Logo"
        className="w-[5vw] mt-[8vw] mb-[3vw] h-auto"
      ></img>
      <h1 className="extra-bold text-[2.2vw] mb-[2vw] mx-[36vw]">
        Ready to Transform Your Ideation?
      </h1>
      <h1 className="semi-bold text-[1.3vw] mb-[0.8vw] mx-[36vw]">
        Innovate Together Distraction-Free
      </h1>
      <p className="regular text-[1.1vw] mx-[34vw] mb-[2.5vw]">
        Sign up now to be among the first to experience <br></br>
        our groundbreaking brainwriting tool. Enter your <br></br>
        email below for updates and exclusive early access.
      </p>
      <div className="mb-[1.5vw] flex items-center border-[1.33px] border-[#8694A7] rounded-md w-[20vw] px-2 py-[0.7vw] actual-semi-bold text-[#0D2A4F] text-[1vw]">
        <img
          src="https://brainwrite-assets.s3.amazonaws.com/email-icon.svg"
          alt="email icon"
          className="h-auto w-[0.8vw]"
        ></img>
        <input
          placeholder="Email"
          value={emailInput}
          onChange={(e) => {
            setEmailInput(e.target.value);
            setError("");
          }}
          onKeyPress={handleKeyPress}
          className="email-box ml-2 w-full border-none focus:outline-none placeholder-[#8694A7]"
        />
      </div>
      {error && (
        <div className="regular text-[1.1vw] text-red-500 mb-[1.5vw] ">
          {error}
        </div>
      )}
      <div
        className="mb-[3vw] flex justify-center rounded-3xl w-[20vw] px-2 py-[0.7vw] semi-bold text-white text-[0.8vw] bg-[#2389AF] hover:bg-cyan-700 cursor-pointer"
        onClick={handleSignUpClick}
      >
        Sign Up
      </div>
      <div
        className="flex justify-center rounded-lg w-[8.3vw] px-2 py-[0.6vw] regular border-[#0D2A4F]/50 text-[#0D2A4F]/50 text-[0.9vw] hover:text-black hover:stroke-white cursor-pointer"
        onClick={onBackToTopClick}
      >
        <img
          src="https://brainwrite-assets.s3.amazonaws.com/CaretDB.svg"
          alt="^"
          className="mr-[0.4vw] h-auto w-[1.8vw]"
        ></img>
        {/* {firstEmail ? (
          <div>
            <p>Contact us</p>
            <p>{firstEmail}</p>
          </div>
        ) : (
          <p>Loading...</p>
        )} */}
      </div>
    </div>
  );
};

export default ReadyToTransform;
