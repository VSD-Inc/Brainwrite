/** @format */

// /** @format */

// import React, { useEffect } from "react";
// import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
// import { Auth0Provider, withAuthenticationRequired } from "@auth0/auth0-react";
// import "./App.css";
// import TopBar from "./components/TopBar";
// import LandingPage from "./pages/emailList/LandingPage";
// import SignUpSuccesful from "./pages/emailList/SignUpSuccesful";
// import useScrollTo from "./hooks/useScrollTo";
// import BeginHere from "./pages/BeginHere";
// import JoinSession from "./pages/JoinSession";
// import Login from "./pages/login-signup/Login.js";
// import Signup from "./pages/login-signup/Signup.js";
// import { useAuth0 } from "@auth0/auth0-react";

// const onRedirectCallback = (appState) => {
//   console.log("onRedirectCallback called with appState:", appState);
//   try {
//     window.history.replaceState(
//       {},
//       document.title,
//       appState?.returnTo || window.location.pathname
//     );
//   } catch (error) {
//     console.error("Error during redirect callback:", error);
//   }
// };

// const App = () => {
//   const [readyToTransformRef, scrollToReadyToTransform] = useScrollTo();

//   return (
//     <Auth0Provider
//       domain={process.env.REACT_APP_AUTH0_DOMAIN}
//       clientId={process.env.REACT_APP_AUTH0_CLIENT_ID}
//       redirectUri={window.location.origin + "/callback"}
//       onRedirectCallback={onRedirectCallback}
//     >
//       <Router>
//         <div className="App">
//           {/* <TopBar className="topBar bg-black" /> */}
//           <Routes>
//             <Route
//               path="/"
//               element={
//                 <LandingPage readyToTransformRef={readyToTransformRef} />
//               }
//             />
//             <Route path="/signup-successful" element={<SignUpSuccesful />} />
//             <Route
//               path="/beginHere"
//               element={withAuthenticationRequired(BeginHere)}
//             />
//             <Route path="/login" element={<Login />} />
//             <Route path="/signup" element={<Signup />} />
//             <Route path="/callback" element={<Callback />} />
//           </Routes>
//         </div>
//       </Router>
//     </Auth0Provider>
//   );
// };

// const Callback = () => {
//   const { handleRedirectCallback, error, isLoading } = useAuth0();

//   useEffect(() => {
//     const handleAuth = async () => {
//       try {
//         console.log("Before handleRedirectCallback");
//         await handleRedirectCallback();
//         console.log("After handleRedirectCallback");
//       } catch (e) {
//         console.error("Error during handleRedirectCallback:", e);
//       }
//     };
//     handleAuth();
//   }, [handleRedirectCallback]);

//   if (isLoading) {
//     return <div>Callback Loading...</div>;
//   }

//   if (error) {
//     return <div>Error: {error.message}</div>;
//   }

//   return <div>Authentication successful. Redirecting...</div>;
// };
// export default App;
