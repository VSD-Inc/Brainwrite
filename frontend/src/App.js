/** @format */

import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import TopBar from "./components/TopBar";
import LandingPage from "./pages/emailList/LandingPage";
import LandingMain from "./pages/LandingMain.js";
import SignUpSuccesful from "./pages/emailList/SignUpSuccesful";
import useScrollTo from "./hooks/useScrollTo";
import Profile from "./pages/Profile.js";
import BeginHere from "./pages/BeginHere";
import JoinSession from "./pages/JoinSession";
import Login from "./pages/login-signup/Login.js";
import Signup from "./pages/login-signup/Signup.js";
import CreateSession from "./pages/CreateSession.js";
import SessionSettings from "./pages/SessionSettings.js";
import MainFlow from "./pages/productFlow/MainFlow.js";
import WaitingToStart from "./pages/WaitingToStart.js";
import VerifyEmail from "./pages/login-signup/VerifyEmail.js";
import VotingIntro from "./pages/productFlow/VotingIntro.js";
import VotingRandomSampling from "./pages/productFlow/VotingRandomSampling.js";
import Leaderboard from "./pages/productFlow/Leaderboard.js";
import SavedBoard from "./pages/productFlow/SavedBoard.js";
import * as routes from "./constants/routeNames.js";

import reducers from "./reducers/index.js";

const App = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <Router>
      <div className="App overflow-x-hidden zoomed-in:overflow-x-auto bg-white">
        <TopBar className="topBar bg-white" />
        <Routes>
          {/* <Route
            path="/"
            element={<LandingPage readyToTransformRef={readyToTransformRef} />}
          /> */}
          <Route path={routes.landingpage} element={<LandingMain />} />
          {/* <Route path="/signup-successful" element={<SignUpSuccesful />} /> */}
          <Route path={routes.profile} element={<Profile />} />
          <Route path={routes.beginHere} element={<BeginHere />} />
          <Route path={routes.login} element={<Login />} />
          <Route path={routes.signup} element={<Signup />} />
          <Route path={routes.createSession} element={<CreateSession />} />
          <Route path={routes.joinSession} element={<JoinSession />} />
          <Route path={routes.sessionSettings} element={<SessionSettings />} />
          <Route path={routes.waitingToStart} element={<WaitingToStart />} />
          <Route path={routes.session} element={<MainFlow />} />
          {/* <Route path={routes.VotingIntro} element={<VotingIntro />} /> */}
          <Route
            path={routes.votingRandomSampling}
            element={<VotingRandomSampling />}
          />
          <Route path={routes.leaderboard} element={<Leaderboard />} />
          <Route path={`${routes.savedboard}/:id`} element={<SavedBoard />} />

          {/* <Route path="/verify-email" element={<VerifyEmail />} /> */}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
