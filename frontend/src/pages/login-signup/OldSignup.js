/** @format */

// /** @format */

// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import BottomBar from "../../components/BottomBar.jsx";

// const serverUrl = `${process.env.REACT_APP_SERVER_BASE_URL}`;
// const SignUp = () => {
//   const [emailInput, setEmailInput] = useState("");
//   const [passwordInput, setPasswordInput] = useState("");
//   const [nameInput, setNameInput] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(String(email).toLowerCase());
//   };

//   const handleSubmitClick = (e) => {
//     e.preventDefault();

//     if (validateEmail(emailInput)) {
//       if (passwordInput) {
//         if (nameInput) {
//           setError("");
//           handleSubmit(e);
//         } else {
//           handleError("Please enter a valid fullname.");
//         }
//       } else {
//         handleError("Please enter a valid password.");
//       }
//     } else {
//       handleError("Please enter a valid email address.");
//     }
//   };

//   const handleError = (err) => {
//     if (err == "User already exists") {
//       setTimeout(() => {
//         navigate("/login");
//       }, 100);
//     }
//     setPasswordInput("");

//     setError(err);
//   };

//   const handleSuccess = (msg) => {
//     toast.success(msg, {
//       position: "bottom-right",
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const input = {
//         email: emailInput,
//         password: passwordInput,
//         fullName: nameInput,
//       };
//       const { data } = await axios.post(
//         `${serverUrl}/signupCustom`,
//         {
//           ...input,
//         },
//         { withCredentials: true }
//       );

//       const { success, message } = data;
//       if (success) {
//         handleSuccess(message);
//         setTimeout(() => {
//           navigate("/beginHere");
//         }, 1000);
//       } else {
//         handleError(message);
//       }
//     } catch (error) {
//       handleError(error.message);
//     }
//     setEmailInput("");
//     setNameInput("");
//     setPasswordInput("");
//   };

//   return (
//     <div className="flex flex-col min-h-screen">
//       <div className="flex flex-col items-center justify-center flex-1 bg-white">
//         <div className="max-w-md w-full">
//           <h1 className="text-2xl font-bold text-center text-gray-700">
//             Sign Up
//           </h1>

//           <button className="w-[335px] xl:w-[400px] mx-auto py-2 mt-4 text-gray-500 bg-white border border-black rounded hover:bg-gray-300 text-lg flex items-center justify-center">
//             <img
//               src="https://brainwrite-assets.s3.amazonaws.com/google-icon.svg"
//               alt="Google logo"
//               className="w-6 h-6 mr-2"
//             />
//             Sign up with Google
//           </button>

//           <div className="w-[335px] xl:w-[400px] mx-auto relative mt-6">
//             <div className="absolute inset-0 flex items-center">
//               <div className="w-full border-t border-gray-300"></div>
//             </div>
//             <div className="relative flex justify-center text-sm">
//               <span className="px-2 bg-white text-gray-500">or</span>
//             </div>
//           </div>

//           <form
//             className="w-[335px] xl:w-[400px] mx-auto mt-8 space-y-6"
//             onSubmit={handleSubmitClick}
//           >
//             <div className="relative">
//               <label htmlFor="full_name" className="sr-only">
//                 Full Name
//               </label>
//               <input
//                 id="full_name"
//                 name="full_name"
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full px-2 py-2 mt-1 border border-gray-300 rounded focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 onChange={(e) => {
//                   setNameInput(e.target.value);
//                   setError("");
//                 }}
//               />
//             </div>
//             <div className="relative">
//               <label htmlFor="email" className="sr-only">
//                 Email address
//               </label>
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <img
//                   src="https://brainwrite-assets.s3.amazonaws.com/email-icon.svg"
//                   alt="Email icon"
//                   className="w-5 h-5 text-gray-400"
//                 />
//               </div>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="Email address"
//                 className="w-full px-10 py-2 mt-1 border border-gray-300 rounded focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 onChange={(e) => {
//                   setEmailInput(e.target.value);
//                   setError("");
//                 }}
//               />
//             </div>
//             <div className="relative">
//               <label htmlFor="password" className="sr-only">
//                 Password
//               </label>
//               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                 <img
//                   src="https://brainwrite-assets.s3.amazonaws.com/Vector.svg"
//                   alt="Password icon"
//                   className="w-5 h-5 text-gray-400"
//                 />
//               </div>
//               <input
//                 id="password"
//                 name="password"
//                 type="password"
//                 placeholder="Password"
//                 className="w-full px-10 py-2 mt-1 border border-gray-300 rounded focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
//                 onChange={(e) => {
//                   setPasswordInput(e.target.value);
//                   setError("");
//                 }}
//                 value={passwordInput}
//               />
//               <div className="absolute inset-y-6 right-0 pr-3 flex items-center">
//                 <button
//                   type="button"
//                   className="text-sm font-medium text-blue-500 hover:text-blue-400 focus:outline-none"
//                   onClick={() => alert("Forgot password clicked")}
//                 >
//                   Forgot?
//                 </button>
//               </div>
//             </div>
//             {/* <ToastContainer className="text-red-500" /> */}
//             <div className="regular text-red-500 mb-[3vw] sm:mb-[3vw] md:mb-[2.5vw] lg:mb-[2vw] xl:mb-[1.5vw] text-xs sm:text-xs ready-to-transform-error">
//               {error}
//             </div>

//             <div className="flex items-center justify-between">
//               <div className="flex items-center">
//                 <input
//                   id="remember_me"
//                   name="remember_me"
//                   type="checkbox"
//                   className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                 />
//                 <label
//                   htmlFor="remember_me"
//                   className="block ml-2 text-sm text-gray-900"
//                 >
//                   Remember me
//                 </label>
//               </div>
//             </div>
//             <div>
//               <button
//                 type="submit"
//                 className="w-full px-4 py-2 text-white bg-bwblue rounded-3xl hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
//               >
//                 Continue
//               </button>
//             </div>
//           </form>

//           <div className="mt-4 text-center">
//             <span className="text-gray-500">Already have an account? </span>
//             <Link
//               to="/login"
//               className="font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none"
//             >
//               Sign in
//             </Link>
//           </div>
//         </div>
//       </div>
//       <BottomBar />
//     </div>
//   );
// };

// export default SignUp;
