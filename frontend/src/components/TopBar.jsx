/** @format */

// src/components/TopBar.js
import React, { useState, useEffect } from "react";
import "./TopBar.css";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { checkUserAuth } from "../actions/auth.js"; // Make sure you have a logout action
import { LOGOUT } from "../constants/actionTypes.js";
import * as routes from "../constants/routeNames.js";

function TopBar() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [auth, setAuth] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const createSessionClicked = () => {
    navigate(routes.createSession);
  };

  const dashboardClicked = () => {
    navigate(routes.beginHere);
  };

  const signInClicked = () => {
    navigate(routes.login);
  };

  const signUpClicked = () => {
    navigate(routes.signup);
  };

  const logoClicked = () => {
    if (location.pathname !== routes.landingpage) {
      navigate(routes.landingpage);
    }
  };

  const signOutClicked = () => {
    dispatch({ type: LOGOUT });
    setAuth(false);
    setUser(null);
    localStorage.removeItem("profile");
    navigate(routes.login);
    setUser(null);
  };

  useEffect(() => {
    const checkAuthStatus = async () => {
      if (user) {
        console.log("Checking user auth");
        const authenticated = await dispatch(checkUserAuth(user, navigate));
        setAuth(authenticated);
        console.log("Auth: ", authenticated);
      } else {
        setAuth(false);
      }
    };

    checkAuthStatus();
  }, [user, location, dispatch]);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("profile")));
  }, [location]);

  return (
    <div className="top-bar open-sans-button-eb py-4 w-full text-sm font-bold text-center bg-white drop-shadow-md">
      <div className="mx-5 md:mx-10 lg:mx-20 flex justify-between cursor-pointer">
        <img
          loading="lazy"
          src="https://brainwrite-assets.s3.amazonaws.com/LogoBeta.svg"
          className="my-auto h-[48px]"
          alt="Logo"
          onClick={logoClicked}
        />
        <div className="button-img">
          <div className="flex justify-center items-center gap-4">
            {!auth && (
              <>
                <div
                  className={`w-32 px-6 py-2 rounded-lg border text-center border-orange900 text-orange900 text-base font-normal hover:bg-orange900 hover:border-orange900 hover:text-white cursor-pointer ${
                    location.pathname === "/login" ? "hidden" : ""
                  }`}
                  onClick={signInClicked}
                >
                  Sign in
                </div>
                <div
                  className={`w-32 px-6 py-2 text-orange500 bg-orange100 text-center rounded-lg hover:bg-orange500 hover:text-white cursor-pointer whitespace-nowrap text-base font-normal border border-orange100 hover:border-orange500 ${
                    location.pathname === "/signup" ? "hidden" : ""
                  }`}
                  onClick={signUpClicked}
                >
                  Sign up
                </div>
              </>
            )}
            {auth && (
              <>
                <div
                  className={`w-32 px-0 py-2 text-orange500 text-center bg-orange100 rounded-lg hover:bg-orange500 hover:text-white cursor-pointer whitespace-nowrap text-base font-normal border border-orange100 hover:border-orange500 ${
                    location.pathname === "/beginHere" ? "hidden" : ""
                  }`}
                  onClick={dashboardClicked}
                >
                  Dashboard
                </div>
                {/* <div
                  className={`w-32 px-6 py-2 rounded-lg border border-orange900 text-orange900 text-base font-normal hover:bg-orange900 hover:border-orange900 hover:text-white cursor-pointer ${
                    location.pathname === "/createSession" ? "hidden" : ""
                  }`}
                  onClick={createSessionClicked}
                >
                  Create Session
                </div> */}
                <div
                  className="w-32 px-6 py-2 rounded-lg border text-center border-orange900 text-orange900 text-base font-normal hover:bg-orange900 hover:border-orange900 hover:text-white cursor-pointer"
                  onClick={signOutClicked}
                >
                  Sign Out
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
