/** @format */

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  sendVerification,
  verifyToken,
  verificationAndAuth,
  checkUserAuth,
  checkVerification,
} from "../../actions/auth";
import * as routes from "../../constants/routeNames.js";

const VerifyEmail = () => {
  const location = useLocation();
  const [message, setMessage] = useState("");
  const [code, setCode] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  // useEffect(() => {
  //   // dispatch(verificationAndAuth(user, navigate));
  // }, []);
  useEffect(() => {
    const verifyUser = async () => {
      if (user?.result?._id) {
        try {
          const data = await dispatch(checkVerification(user, navigate, true));
          if (data?.verified) {
            console.log("Verified");
            navigate(routes.beginHere);
          }
        } catch (error) {
          console.error("Error during verification:", error);
        }
      }
    };
    // console.log("Gonna verify user");
    verifyUser();
  }, [dispatch, navigate, user]);

  useEffect(() => {
    const token = new URLSearchParams(location.search).get("token");
    const verifyEmailToken = async () => {
      if (token) {
        try {
          const res = await dispatch(verifyToken(user, navigate, { token }));
          setMessage(res?.message || "Email verified successfully.");
        } catch (error) {
          setMessage("Verification failed. Please try again.");
        }
      }
    };

    verifyEmailToken();
  }, [location, dispatch, user]);

  const handleCodeSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await dispatch(verifyToken(user, navigate, { code }));
      setMessage(res?.message || "Code verified successfully.");
    } catch (error) {
      setMessage("Invalid code. Please try again.");
    }
  };

  const sendCode = async () => {
    try {
      console.log("Sending code. You are: ", user);
      const res = await dispatch(sendVerification(user));
      setMessage(res?.message || "Verification code sent.");
    } catch (error) {
      setMessage("Unable to resend code. Please try again.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <h1 className="mt-20">Email Verification</h1>
      <div className="flex flex-col">
        <label>
          Enter verification code:
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </label>
        <button type="submit" onClick={handleCodeSubmit}>
          Verify
        </button>
        <div className="hover: cursor-pointer" onClick={sendCode}>
          Didn't get it? Resend.
        </div>
        <div className="text-sm text-red-400">{message}</div>
      </div>
    </div>
  );
};

export default VerifyEmail;
