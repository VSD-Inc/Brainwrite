/** @format */

// /** @format */

import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import BottomBar from "../components/BottomBar.jsx";
import "./BeginHere.css";
import { LOGOUT } from "../constants/actionTypes.js";
import { useDispatch } from "react-redux";
import { checkUserAuth } from "../actions/auth.js";

// Mock data
const titles = [
  "Webflow Case Study",
  "Crest Marketing Campaigns",
  "Salad Bonuses",
  "Butt Fingers",
  "Plastic Surgery Ideas",
  "Taylor Swift ghostwriting",
  "Baby Name Ideas",
  "Crimes that we can get away with",
  "TEMP",
];
const dates = [
  "1/1/1",
  "2/2/2",
  "3/3/3",
  "4/4/4",
  "5/5/5",
  "6/6/6",
  "7/7/7",
  "12/12/12",
  "TEMP",
];
let mockdata = [];
for (let i = 0; i < titles.length; i++) {
  mockdata.push({ title: titles[i], date: dates[i] });
}

// Grid item component
const GridItem = ({ title, date }) => {
  return (
    <div className="flex-shrink-0 flex-col h-[140px] bg-orange100 hover:bg-orange200 rounded-lg w-[56vw] md:w-[250px] md:h-[170px] text-left shadow-md slide-item cursor-pointer">
      <div className="flex flex-col h-full mx-[2vw] md:mx-[24px]">
        <div className="text-orange900 font-semibold mt-4 mb-1">{title}</div>
        <img
          src="https://brainwrite-assets.s3.amazonaws.com/beginherelines.svg"
          alt="divider"
          className="mb-1 mt-1"
        />
        <div className="text-orange900 font-light text-base mb-[24px] mt-1">
          {date}
        </div>
      </div>
    </div>
  );
};

// Server URL
const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;

// Main component
const BeginHere = () => {
  //consts
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  //AUTH STUFF:
  // Authentication state
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const checkAuthStatus = async () => {
    console.log("Checking user auth");
    const authenticated = await dispatch(checkUserAuth(user, navigate));
    if (!authenticated) {
      navigate("/login");
    }
  };

  useEffect(() => {
    if (!user) {
      console.log(!user);
      navigate("/login");
    } else {
      if (user) {
        checkAuthStatus();
      }
    }
  }, []);
  // console.log(user);

  //Logout
  const logout = () => {
    dispatch({ type: LOGOUT });
    navigate("/login");
    setUser(null);
  };

  //This would be an effect that changes any time location changes.
  // useEffect(() => {
  //   const token = user?.token;
  //   setUser(JSON.parse(localStorage.getItem("profile")));
  // }, [location]);

  //Navigations:
  const createSessionClicked = () => {
    navigate("/createSession");
  };
  const joinSessionClicked = () => {
    navigate("/joinSession");
  };

  //SCROLL BOX STUFF:
  // Scroll state
  const [currentPositionDesktop, setCurrentPositionDesktop] = useState(0);
  const [currentScrollPercentageDesktop, setCurrentScrollPercentageDesktop] =
    useState(0);
  const [currentPositionMobile, setCurrentPositionMobile] = useState(0);
  const [currentScrollPercentageMobile, setCurrentScrollPercentageMobile] =
    useState(0);

  const scrollContainerRefDesktop = useRef(null);
  const scrollContainerRefMobile = useRef(null);
  const scrollTimeoutRefDesktop = useRef(null);
  const scrollTimeoutRefMobile = useRef(null);

  // Adjusting scroll percentage for bottom bar for desktop
  useEffect(() => {
    const scrollContainer = scrollContainerRefDesktop.current;

    const handleScroll = () => {
      const maxScrollLeft =
        scrollContainer.scrollWidth - scrollContainer.clientWidth;
      const scrollPercentage =
        (scrollContainer.scrollLeft / maxScrollLeft) * 100;
      let flooredScrollPercentage = Math.floor(scrollPercentage);
      flooredScrollPercentage =
        flooredScrollPercentage == 99 ? 100 : flooredScrollPercentage;
      setCurrentScrollPercentageDesktop(flooredScrollPercentage);

      // Update the currentPosition state immediately
      setCurrentPositionDesktop(scrollContainer.scrollLeft);
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Adjusting scroll percentage for bottom bar for mobile
  useEffect(() => {
    const scrollContainer = scrollContainerRefMobile.current;

    const handleScroll = () => {
      const maxScrollLeft =
        scrollContainer.scrollWidth - scrollContainer.clientWidth;
      const scrollPercentage =
        (scrollContainer.scrollLeft / maxScrollLeft) * 100;
      let flooredScrollPercentage = Math.floor(scrollPercentage);
      flooredScrollPercentage =
        flooredScrollPercentage == 99 ? 100 : flooredScrollPercentage;
      setCurrentScrollPercentageMobile(flooredScrollPercentage);

      // Update the currentPosition state immediately
      setCurrentPositionMobile(scrollContainer.scrollLeft);
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Tracking scroll position for desktop
  useEffect(() => {
    const scrollContainer = scrollContainerRefDesktop.current;

    const handleScroll = () => {
      if (scrollTimeoutRefDesktop.current) {
        clearTimeout(scrollTimeoutRefDesktop.current);
      }

      scrollTimeoutRefDesktop.current = setTimeout(() => {
        setCurrentPositionDesktop(scrollContainer.scrollLeft); // Update the currentPosition state
      }, 0); // Adjust the timeout duration if necessary
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRefDesktop.current) {
        clearTimeout(scrollTimeoutRefDesktop.current);
      }
    };
  }, []);

  // Tracking scroll position for mobile
  useEffect(() => {
    const scrollContainer = scrollContainerRefMobile.current;

    const handleScroll = () => {
      if (scrollTimeoutRefMobile.current) {
        clearTimeout(scrollTimeoutRefMobile.current);
      }

      scrollTimeoutRefMobile.current = setTimeout(() => {
        setCurrentPositionMobile(scrollContainer.scrollLeft); // Update the currentPosition state
      }, 0); // Adjust the timeout duration if necessary
    };

    scrollContainer.addEventListener("scroll", handleScroll);

    return () => {
      scrollContainer.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutRefMobile.current) {
        clearTimeout(scrollTimeoutRefMobile.current);
      }
    };
  }, []);

  // Scroll handlers
  const handleNextDesktop = () => {
    const scrollContainer = scrollContainerRefDesktop.current;
    const itemWidth = scrollContainer.scrollWidth / mockdata.length;
    let snapPosition = currentPositionDesktop + itemWidth;

    snapPosition = Math.min(
      Math.round(snapPosition / itemWidth) * itemWidth,
      scrollContainer.scrollWidth - scrollContainer.clientWidth
    );

    scrollContainer.scrollTo({
      left: snapPosition,
      behavior: "smooth",
    });
    setCurrentPositionDesktop(snapPosition);
  };

  const handlePrevDesktop = () => {
    const scrollContainer = scrollContainerRefDesktop.current;
    const itemWidth = scrollContainer.scrollWidth / mockdata.length;
    let snapPosition = currentPositionDesktop - itemWidth;

    snapPosition = Math.max(
      Math.round(snapPosition / itemWidth) * itemWidth,
      0
    );

    scrollContainer.scrollTo({
      left: snapPosition,
      behavior: "smooth",
    });
    setCurrentPositionDesktop(snapPosition);
  };

  const thumbPercentage = 20;
  const thumbWidth = `w-[${thumbPercentage}%]`;
  const thumbPositionDesktop =
    (currentScrollPercentageDesktop * (100 - thumbPercentage)) / 100;
  const thumbPositionMobile =
    (currentScrollPercentageMobile * (100 - thumbPercentage - 5)) / 100;

  return (
    <div className="h-full w-full font-poppins relative text-center">
      <div className="flex flex-col w-full min-h-screen">
        {/* Logo and Header */}
        <div className="flex flex-col justify-center items-center">
          <img
            src="https://brainwrite-assets.s3.amazonaws.com/logo-orange.svg"
            alt="Brainwrite Logo"
            className="w-[80px] sm:w-[70px] mt-[14vh] md:mt-[12vh] mb-[32px] md:mb-[4vh]"
          />
        </div>
        <div className="text-orange900 font-semibold text-2xl text-center mb-[1vh]">
          Begin here!
        </div>
        {/* <div className="text-bwdblue font-semibold text-2xl text-center mb-[1vh]">
          HEY {user?.result?.given_name}
        </div> */}

        {/* Session Buttons */}
        <div className="flex flex-col md:flex-row justify-center items-center mt-[4vh] md:mt-[3vh] gap-[16pt] md:gap-[16pt] mb-[4vh] md:mb-[5vh]">
          <div
            className="text-base rounded-xl cursor-pointer hover:bg-graybrown500 hover:text-white border-orange900 hover:border-graybrown500 text-orange900 font-semibold border-[1.5px] md:border-[1.54px] py-[12px] sm:py-[15px] w-[175px] md:w-[170px]"
            onClick={createSessionClicked}
          >
            Create Session
          </div>
          <div
            className="text-base rounded-xl cursor-pointer hover:bg-orange300 hover:text-white border-orange500 hover:border-orange300 text-orange500 font-semibold border-[1.5px] md:border-[1.54px] py-[12px] sm:py-[15px] w-[175px] md:w-[170px]"
            onClick={joinSessionClicked}
          >
            Join Session
          </div>
        </div>

        {/* Temporary logout button */}
        {/* <div className="flex flex-col justify-center align-middle items-center mb-4 text-orange900">
          {user ? <div>User logged in</div> : <div>user not logged in</div>}

          <div
            className="text-base rounded-xl cursor-pointer hover:bg-orange300 hover:text-white border-orange500 hover:border-orange300 text-orange500 font-semibold border-[1.5px] md:border-[1.54px] py-[12px] sm:py-[15px] w-[175px] md:w-[170px]"
            onClick={logout}
          >
            Logout
          </div>
        </div> */}

        {/* Mobile Scroll box */}
        <div className="flex flex-col mx-0 mb-5 md:mx-[20vw] md:hidden">
          <div className="font-semibold text-2xl text-left mt-[5vh] md:mt-[7vh] mx-[6vw] md:mx-0 text-orange900">
            Saved session boards
          </div>
          <div
            className="overflow-x-auto pb-[4vh] pt-[2vh] md:pt-[2vh] hide-scrollbar"
            ref={scrollContainerRefMobile}
          >
            <div className="flex space-x-4 px-4 hide-scrollbar">
              {mockdata.map((item, index) => (
                <GridItem key={index} title={item.title} date={item.date} />
              ))}
            </div>
          </div>
          <div className="w-[320px] mx-auto">
            <div className="scrollbar-container rounded-3xl bg-orange200 h-1">
              <div
                className={`scrollbar-thumb w-[80px] h-full bg-orange500 rounded-3xl`}
                style={{ left: `${thumbPositionMobile}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Desktop Scroll box */}
        <div className="hidden md:block flex-col items-start justify-start">
          <div className="md:w-[500px] lg:w-[800px] mx-auto">
            <hr className="border-graybrown400 border-[1.2px] w-full" />
            <div className="font-semibold text-2xl text-left mt-[5vh]">
              Saved session boards
            </div>
          </div>
          <div className="flex flex-row md:w-[600px] lg:w-[900px] mx-auto align-middle items-center justify-center slide-container">
            <div>
              <img
                src="https://brainwrite-assets.s3.amazonaws.com/leftarrowbeginhere.svg"
                alt="Previous"
                className="md:w-40 lg:w-20 cursor-pointer hover:opacity-70"
                onClick={handlePrevDesktop}
              />
            </div>
            <div
              className="overflow-hidden pb-[2vh] pt-[2vh] mx-[20px] scrollable-container"
              ref={scrollContainerRefDesktop}
            >
              <div className="flex items-center content-center gap-[20px] justify-start slide-track">
                {mockdata.map((item, index) => (
                  <GridItem key={index} title={item.title} date={item.date} />
                ))}
              </div>
            </div>
            <div>
              <img
                src="https://brainwrite-assets.s3.amazonaws.com/leftarrowbeginhere.svg"
                alt="Next"
                className="md:w-40 lg:w-20 cursor-pointer rotate-180 hover:opacity-70"
                onClick={handleNextDesktop}
              />
            </div>
          </div>
          <div className="w-[400px] mx-auto mt-[4vh] mb-[9vh]">
            <div className="scrollbar-container rounded-3xl bg-orange200 h-1">
              <div
                className={`scrollbar-thumb w-[80px] h-full bg-orange500 rounded-3xl`}
                style={{ left: `${thumbPositionDesktop}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-auto w-full">
          <BottomBar />
        </div>
      </div>
    </div>
  );
};

export default BeginHere;
