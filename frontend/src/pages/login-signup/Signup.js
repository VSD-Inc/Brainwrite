/** @format */

import React, { useState } from "react";
import BottomBar from "../../components/BottomBar.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  GoogleLogin,
  GoogleOAuthProvider,
  useGoogleLogin,
} from "@react-oauth/google";
import jwtDecode from "jwt-decode"; // Corrected import
import { useDispatch } from "react-redux";
import reducers from "../../reducers/index.js";
import { signin, signup } from "../../actions/auth";

const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;
const googleClientID = process.env.REACT_APP_GOOGLE_CLIENT_ID.trim();

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [error, setError] = useState("");
  const [profileResponse, setProfileResponse] = useState();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
  });
  // formData => {email, password}

  // Heres something powerful I can do with that:
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  // so if I have:
  //               <input
  //               name="email"
  //               onChange={setFormData}
  //               />
  // this will automatically set formData{email: value of input}
  // supah. clean.

  // One other little lesson:
  // ...FormData breaks formData into its parts. Pretty neccesary using set,
  // because we arent setting everything in the object, we are sorta replacing it with a new object
  // so we use that ... to add in all other values (Original email value comes in but then we overwrite it)

  const handleSignInClick = () => {
    navigate("/login");
  };

  const handleSubmitClick = (e) => {
    e.preventDefault();
    if (formData.fullName) {
      if (validateEmail(formData.email)) {
        if (formData.password) {
          setError("");
          handleSubmit();
        } else {
          handleError("Please enter a valid password.");
        }
      } else {
        handleError("Please enter a valid email");
      }
    } else {
      handleError("Please enter a valid name");
    }
  };

  const handleError = (err) => {
    console.log(err);
    setError(err);
    setFormData({ ...formData, password: "" });
  };

  const handleSubmit = async () => {
    console.log(formData);
    dispatch(signup(formData, navigate));
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const token = tokenResponse?.access_token;
      try {
        const profile = await axios.get(
          "https://www.googleapis.com/oauth2/v1/userinfo?alt=json",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const result = profile.data;
        const response = await axios.post(`${serverUrl}/google-auth`, {
          token,
          profile: result,
        });
        dispatch({ type: "AUTH", data: response.data });
        navigate("/beginHere");
      } catch (error) {
        handleError("Google login failed. Please try again.");
      }
    },
    onError: (error) => {
      handleError("Google login failed. Please try again.");
    },
  });

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-col items-center justify-center flex-1 bg-white">
        <div className="max-w-md w-full">
          <h1 className="text-2xl font-bold text-center text-gray-700 mb-10 mt-10 md:mt-20">
            Sign Up
          </h1>
          <div className="flex flex-col align-middle justify-center items-center ">
            <GoogleOAuthProvider clientId={googleClientID}>
              <button
                onClick={googleLogin}
                className="w-[335px] xl:w-[400px] mx-auto py-2 text-bwgray font-semibold bg-white border border-bwgray rounded-md hover:bg-black text-lg flex items-center justify-center"
              >
                <img
                  src="https://brainwrite-assets.s3.amazonaws.com/google-icon.svg"
                  alt="Google logo"
                  className="w-6 h-6 mr-2"
                />
                Sign up with Google
              </button>
            </GoogleOAuthProvider>
          </div>
          <div className="w-[335px] xl:w-[400px] mx-auto relative mt-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-bwgray"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-bwdblue font-bold">OR</span>
            </div>
          </div>
          <form
            className="w-[335px] xl:w-[400px] mx-auto mt-6 space-y-6"
            onSubmit={handleSubmitClick}
          >
            <div className="relative">
              <label htmlFor="fullName" className="sr-only">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                placeholder="Full Name"
                className="w-full px-3 py-2 mt-1 border border-bwgray rounded focus:outline-none focus:ring-bwblue focus:border-bwblue font-medium placeholder-bwgray"
                onChange={handleChange}
              />
            </div>

            <div className="relative">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img
                  src="https://brainwrite-assets.s3.amazonaws.com/email-icon.svg"
                  alt="Email icon"
                  className="w-5 h-5 text-bwgray"
                />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email address"
                className="w-full px-10 py-2 mt-1 border border-bwgray rounded focus:outline-none focus:ring-bwblue focus:border-bwblue font-medium placeholder-bwgray"
                onChange={handleChange}
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img
                  src="https://brainwrite-assets.s3.amazonaws.com/Vector.svg"
                  alt="Password icon"
                  className="w-5 h-5 text-gray-400"
                />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                className="w-full px-10 py-2 mt-1 border border-bwgray rounded focus:outline-none focus:ring-bwblue focus:border-bwblue font-medium placeholder-bwgray"
                onChange={handleChange}
                value={formData.password}
              />
              {/* <div className="absolute inset-y-6 right-0 pr-3 flex items-center">
                <button
                  type="button"
                  className="text-sm font-medium text-blue-500 hover:text-blue-400 focus:outline-none"
                  onClick={() => alert("Forgot password clicked")}
                >
                  Forgot?
                </button>
              </div> */}
            </div>
            <div className="regular text-red-500 mb-[3vw] sm:mb-[3vw] md:mb-[2.5vw] lg:mb-[2vw] xl:mb-[1.5vw] text-xs sm:text-xs ready-to-transform-error">
              {error}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember_me"
                  name="remember_me"
                  type="checkbox"
                  className="w-4 h-4 text-bwdblue border-black focus:ring-bwblue"
                />
                <label
                  htmlFor="remember_me"
                  className="block ml-2 text-sm text-bwdblue"
                >
                  Remember me
                </label>
              </div>
            </div>
            <div>
              <button
                type="submit"
                className="w-full px-4 py-3 text-white bg-bwblue rounded-3xl hover:bg-bwblue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bwblue font-semibold"
              >
                Continue
              </button>
            </div>
          </form>
          <div className="mt-4 text-center mb-10">
            <span className="text-bwgray text-xs">Already have an account? </span>
            <button
              type="button"
              className="font-medium text-bwblue underline hover:text-bwdblue focus:outline-none text-xs"
              onClick={handleSignInClick}
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
      <BottomBar />
    </div>
  );
};

export default Signup;
