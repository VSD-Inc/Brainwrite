/** @format */

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import TopBar from "./components/TopBar";
import LandingPage from "./pages/emailList/LandingPage";
import SignUpSuccesful from "./pages/emailList/SignUpSuccesful";
import useScrollTo from "./hooks/useScrollTo";
// import BeginHere from "./pages/BeginHere";
// import JoinSession from "./pages/JoinSession";
// import Login from "./pages/login-signup/Login.js";
// import Signup from "./pages/login-signup/Signup.js";
// import CreateSession from "./pages/CreateSession.js";
// import SessionSettings from "./pages/SessionSettings.js";
// import WaitingToStart from "./pages/WaitingToStart.js";

const App = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <Router>
      <div className="App w-full overflow-x-hidden zoomed-in:overflow-x-auto">
        <TopBar className="sticky top-0 z-10 bg-white" />
        <div className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <LandingPage readyToTransformRef={readyToTransformRef} />
              }
            />
            <Route path="/signup-successful" element={<SignUpSuccesful />} />
            {/* 
            <Route path="/beginHere" element={<BeginHere />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/createSession" element={<CreateSession />} />
            <Route path="/joinSession" element={<JoinSession />} />
            <Route path="/sessionSettings" element={<SessionSettings />} />
            <Route path="/waitingToStart" element={<WaitingToStart />} /> */}
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
