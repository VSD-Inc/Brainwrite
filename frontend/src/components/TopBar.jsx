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
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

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

  const profileClicked = () => {
    navigate(routes.profile);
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

  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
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
                  className={`w-32 px-6 py-2 rounded-full border border-orange900 text-orange900 text-base font-normal hover:bg-orange900 hover:border-orange900 active:ring-[1.6px] active:ring-orange900 hover:text-white cursor-pointer ${location.pathname === routes.login ? "hidden" : ""
                    }`}
                  onClick={signInClicked}
                >
                  Sign in
                </div>
                <div
                  className={`w-32 px-6 py-2 text-orange900 bg-orange200 rounded-full cursor-pointer whitespace-nowrap text-base font-normal border border-orange200 hover:ring-[1.6px] hover:ring-orange500 active:ring-[2.4px] active:ring-orange500 ${location.pathname === routes.signup ? "hidden" : ""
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
                  className={`px-6 py-2 text-orange500 bg-orange100 rounded-lg hover:bg-orange500 hover:text-white cursor-pointer whitespace-nowrap text-base font-normal border border-orange100 hover:border-orange500 ${location.pathname === routes.landingpage || location.pathname === routes.login || location.pathname === routes.signup ? "hidden" : ""
                    }`}
                  onClick={dashboardClicked}
                >
                  Dashboard
                </div>

                {/* profile */}
                <div className={`${location.pathname === routes.profile || location.pathname === routes.login || location.pathname === routes.signup || !auth ? "hidden" : ""
                  }`}>
                  <div className="cursor-pointer" onClick={toggleProfileMenu}>
                    <img src="https://brainwrite-assets.s3.amazonaws.com/profile-icon.svg" alt="profile" className="w-[24px] h-[24px]" />
                  </div>

                  {isProfileMenuOpen && (
                    <div className="flex flex-col items-center justify-center p-2 bg-white rounded-md w-[200px] gap-2 absolute right-10 mt-12 drop-shadow-custom">
                      {/* profile button */}
                      <button className={`flex flex-row justify-start bg-profile hover:brightness-95 w-[184px] rounded-md p-2 text-xs font-normal`}
                        onClick={profileClicked}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/profile-icon.svg" alt="navigate to profile" className="w-[16px] h-[16px] mr-2" />
                        Profile

                      </button>
                      {/* log out button */}
                      <button className={`flex flex-row justify-start w-[184px] bg-profile hover:brightness-95 rounded-md p-2 text-xs font-normal`}
                        onClick={signOutClicked}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/log-out.svg" alt="log out" className="mr-2" />
                        Log out
                      </button>
                    </div>
                  )}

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
