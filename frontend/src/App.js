/** @format */

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import TopBar from "./components/TopBar";
import LandingPage from "./pages/emailList/LandingPage";
import SignUpSuccesful from "./pages/emailList/SignUpSuccesful";
import useScrollTo from "./hooks/useScrollTo";
import BeginHere from "./pages/BeginHere";
const App = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <Router>
      <div className="App">
        <TopBar className="topBar" />
        <Routes>
          <Route
            path="/"
            element={<LandingPage readyToTransformRef={readyToTransformRef} />}
          />
          <Route path="/signup-successful" element={<SignUpSuccesful />} />
        </Routes>
      </div>
    </Router>
    // <div className="App">
    //   <TopBar className="topBar bg-black" />
    //   <BeginHere className="h-full w-full bg-red-400" />
    // </div>
  );
};

export default App;
