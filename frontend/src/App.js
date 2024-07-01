/** @format */

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";
import TopBar from "./components/TopBar";
import LandingPage from "./pages/emailList/LandingPage";
import SignUpSuccesful from "./pages/emailList/SignUpSuccesful";
import useScrollTo from "./hooks/useScrollTo";

const App = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <Router>
      <div className="App">
        <TopBar className="topBar py-[10000vw]" />
        <Routes>
          <Route
            path="/"
            element={<LandingPage readyToTransformRef={readyToTransformRef} />}
          />
          <Route path="/signup-successful" element={<SignUpSuccesful />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
