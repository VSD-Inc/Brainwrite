/** @format */

import React, { useState } from "react";
import BottomBar from "../components/BottomBar.jsx";

const LandingMain = () => {
    const [openStep, setOpenStep] = useState(1);

    const toggleStep = (stepNumber) => {
        setOpenStep(stepNumber);
    };

    const stepImageUrls = [
        'https://example.com/path/to/svg1.svg',
        'https://example.com/path/to/svg2.svg',
        'https://example.com/path/to/svg3.svg',
        'https://example.com/path/to/svg4.svg',
        'https://example.com/path/to/svg5.svg',
        'https://example.com/path/to/svg6.svg'
    ];

    const StepItem = ({ number, title, content, isOpen, onClick }) => (
        <div
            className={`w-full md:w-[350px] px-4 py-3 rounded-2xl mb-4 hover:cursor-pointer transition-all duration-100 ${isOpen
                ? "bg-orange100 hover:bg-opacity-90"
                : "bg-orange900 border-2 border-orange100 hover:ring-2 hover:ring-orange100"
                }`}
            onClick={onClick}

        >
            <h3 className={`font-poppins4 font-semibold text-md md:text-xl ${isOpen ? "text-orange900" : "text-orange100"}`}>
                {number}. {title}
            </h3>
            {isOpen && <p className="text-orange900 font-light mx-4 text-xs md:text-base ">{content}</p>}
        </div>
    );

    return (
        // <div className="bg-yellow-100 md:bg-green-100 lg:bg-green-200 overflow-x-hidden">
        <div className="overflow-x-hidden">
            {/* Democratize ideation */}
            <div className="mx-5 md:mx-10">
                <div className="w-full min-h-screen flex-col lg:flex lg:flex-row lg:justify-between lg:pt-48">
                    <div className="pt-32 lg:pt-0 max-w-[80%]">
                        <h1 className="font-poppins4 text-3xl font-medium mb-2 text-orange900">Democratize Ideation</h1>
                        <h2 className="leading-7 mb-10 text-orange900 max-w-60">Empower Every Voice in Your Business with Brainwriting.</h2>
                        <button className="bg-orange500 hover:bg-orange400 active:ring-2 active:ring-orange400 px-8 py-3 rounded-full text-white text-sm font-medium flex items-center justify-between gap-x-2 mb-10 group">
                            Get Started
                            <span className="transition-transform duration-300 ease-in-out transform group-hover:translate-x-2">
                                <img src="https://brainwrite-assets.s3.amazonaws.com/gs-arrow.svg" alt="get started" className="w-4" />
                            </span>
                        </button>
                    </div>
                    <div className="flex justify-center">
                        <div className="bg-graybrown400 rounded-full h-80 lg:h-[500px] w-80 lg:w-[700px]"></div>
                    </div>
                </div>
            </div>

            {/* Innovate quietly, collaborate powerfully */}
            <div className="w-full min-h-screen bg-orange900 flex-col items-center justify-center pb-10 pt-10">
                <div className="pt-14 md:pt-8 lg:pt-12 xl:pt-8 mx-5 md:mx-10 max-w-[80%] mb-5 md:mb-10">
                    <h2 className="font-poppins4 text-3xl font-medium text-white mb-2">Innovate Quietly, Collaborate Powerfully.</h2>
                    <h3 className="leading-7 mb-5 text-white text-base">See how Brainwrite.io works, step-by-step</h3>
                </div>
                {/* steps to launch a session */}
                <div className="flex-col mx-5 md:mx-10 md:flex md:flex-row">
                    <div className="flex-col md:mr-4">
                        <StepItem
                            number={1}
                            title="Launch a session"
                            content="Select a brainwriting preset, then enter the question you would like your team to answer during the session."
                            isOpen={openStep === 1}
                            onClick={() => toggleStep(1)}
                        />
                        <StepItem
                            number={2}
                            title="Customize Parameters"
                            content="Adjust session settings to fit your team's needs."
                            isOpen={openStep === 2}
                            onClick={() => toggleStep(2)}
                        />
                        <StepItem
                            number={3}
                            title="Generate Your Ideas"
                            content="Start brainstorming and input your initial ideas."
                            isOpen={openStep === 3}
                            onClick={() => toggleStep(3)}
                        />
                        <StepItem
                            number={4}
                            title="Build on Teammates' Ideas"
                            content="Collaborate and expand on ideas from your team members."
                            isOpen={openStep === 4}
                            onClick={() => toggleStep(4)}
                        />
                        <StepItem
                            number={5}
                            title="Vote and Organize"
                            content="Evaluate and prioritize the generated ideas."
                            isOpen={openStep === 5}
                            onClick={() => toggleStep(5)}
                        />
                        <StepItem
                            number={6}
                            title="Save the Results"
                            content="Store and share the outcomes of your brainstorming session."
                            isOpen={openStep === 6}
                            onClick={() => toggleStep(6)}
                        />
                    </div>
                    <div className="flex-col items-center justify-center w-full space-y-2">
                        {openStep && (
                            <div className="h-[90%] w-full rounded-3xl bg-white flex items-center justify-center">
                                <img
                                    src={stepImageUrls[openStep - 1]}
                                    alt={`Step ${openStep} illustration`}
                                    className="object-cover text-3xl"
                                />
                            </div>

                        )}
                        <div className="flex items-center hover:cursor-pointer group active:opacity-80">
                            <div className="font-poppins4 text-white underline text-base md:text-2xl mr-2 md:mr-4 lg:mr-6 whitespace-nowrap">Experience first-hand</div>
                            <img src="https://brainwrite-assets.s3.amazonaws.com/gs-arrow.svg" alt="get started" className="w-4 md:w-6 transition-transform duration-300 group-hover:translate-x-4" />
                        </div>
                    </div>

                </div>
            </div>

            <div className="w-full min-h-screen bg-orange100 flex items-center">
                <div className="mx-5 md:mx-10">
                    <h2 className="text-orange900 text-3xl font-poppins4 font-medium">What is Brainwriting?</h2>
                    <div className="flex-col gap-2 justify-between md:bg-white w-full h-full p-8 rounded-3xl mt-3 text-xs">
                        <button className="bg-orange200 rounded-full px-6 py-3 m-1">Equal Ideation</button>
                        <button className="bg-orange200 rounded-full px-6 py-3 m-1">Less Bias</button>
                        <button className="bg-orange200 rounded-full px-6 py-3 m-1">More Ideas</button>
                        <button className="bg-orange200 rounded-full px-6 py-3 m-1">Problem Solving</button>
                    </div>
                </div>
            </div>

            <div className="min-h-screen flex items-center justify-center bg-[url('https://brainwrite-assets.s3.amazonaws.com/bg-waves.svg')] bg-cover bg-center h-screen w-screen">
                <div className="p-8 bg-orange100 items-center-justify-center mx-5 md:mx-10 rounded-2xl mb-64 md:sm-56">
                    <h2 className="font-semibold text-xl text-center mb-4 font-poppins4">Start Innovating Distraction-Free</h2>
                    <p className="text-center font-light max-w-[313px] mb-8">Sign up now for exclusive early access to our cutting-edge brainwriting tool. Enter your email below for updates.</p>
                    <div className="flex bg-white rounded-full p-1">
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className="flex-grow px-4 py-4 rounded-full border-none focus:outline-none text-sm placeholder-graybrown400"

                        />
                        <button
                            className="px-6 py-2 bg-orange200 hover:opacity-80 active:bg-orange500 active:text-white text-orange900 rounded-full text-xs font-medium tracking-widest"
                        >
                            SUBMIT
                        </button>
                    </div>
                </div>
            </div>

            <BottomBar />
        </div>
    );
};

export default LandingMain;
