/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
//import LandingPage from "./LandingPage";
import TopBar from "./components/TopBar";
import LandingPage from "./pages/emailList/LandingPage";
import useScrollTo from "./hooks/useScrollTo";

// function App() {
//   const [firstEmail, setFirstEmail] = useState(null);

//   useEffect(() => {
//     const fetchFirstEmail = async () => {
//       try {
//         const response = await axios.get(
//           `${process.env.REACT_APP_SERVER_BASE_URL}/api/getFirstEmail`
//         );
//         setFirstEmail(response.data);
//       } catch (error) {
//         console.error("Error fetching first email:", error);
//       }
//     };

//     fetchFirstEmail();
//   }, []);

//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <h1>Welcome to Brainwrite</h1>
//         <p>Your go-to tool for efficient brainstorming and idea management.</p>
//         <p>Launching August 2024</p>
//         {firstEmail ? (
//           <div>
//             <p>Contact us</p>
//             <p>{firstEmail}</p>
//           </div>
//         ) : (
//           <p>Loading...</p>
//         )}
//       </header>
//     </div>
//   );
// }
/** @format */

const App = () => {
  const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

  return (
    <div className="App">
      <TopBar />
      <LandingPage readyToTransformRef={readyToTransformRef} />
    </div>
  );
};

export default App;
