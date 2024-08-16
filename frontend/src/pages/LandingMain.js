/** @format */

import React, { useEffect, useRef, useState } from "react";
import BottomBar from "../components/BottomBar.jsx";

const LandingMain = () => {
    const [openStep, setOpenStep] = useState(1);
    const [activeButton, setActiveButton] = useState('Equal Ideation');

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
            className={`w-full md:w-[350px] px-4 py-3 rounded-2xl mb-2 md:mb-4 hover:cursor-pointer transition-all duration-100 ${isOpen
                ? "bg-orange100 hover:bg-opacity-90"
                : "bg-orange900 border border-orange100 hover:ring-2 hover:ring-orange100"
                }`}
            onClick={onClick}
        >
            <h3 className={`font-poppins4 font-semibold text-md md:text-xl xl:text-2xl ${isOpen ? "text-orange900" : "text-orange100"}`}>
                {number}. {title}
            </h3>
            {isOpen && <p className="text-orange900 font-light mx-4 text-xs md:text-base ">{content}</p>}
        </div>
    );

    const brainwritingContent = {
        'Equal Ideation': {
            image: 'https://brainwrite-assets.s3.amazonaws.com/equal.svg',
            header: 'Equal Ideation',
            text: 'Brainwriting is a brainstorming method for equal participation during team idea generation. Unlike traditional brainstorming, it emphasizes silent, written idea sharing.'
        },
        'Less Bias': {
            image: 'https://brainwrite-assets.s3.amazonaws.com/less-bias.svg',
            header: 'Less Bias',
            text: 'Brainwriting reduces the influence of dominant voices and encourages diverse thinking.'
        },
        "6-3-5": {
            image: 'https://brainwrite-assets.s3.amazonaws.com/more-ideas.svg',
            header: '6-3-5',
            text: 'The commonly used 6-3-5 format (6 participants, 3 ideas each, 5 minutes per round), provides a focused time-efficient framework to generate 108 ideas in just 30 minutes.'
        },
        'Problem Solving': {
            image: 'https://brainwrite-assets.s3.amazonaws.com/prob-solving.svg',
            header: 'Problem Solving',
            text: 'Businesses and teams use brainwriting to tackle complex challenges, develop new products, and devise strategies.'
        }
    };

    const AnimatedStatistic = () => {
        const [height, setHeight] = useState(0);
        const statRef = useRef(null);

        useEffect(() => {
            const handleScroll = () => {
                if (statRef.current) {
                    const element = statRef.current;
                    const elementTop = element.getBoundingClientRect().top;
                    const elementHeight = element.offsetHeight;
                    const windowHeight = window.innerHeight;

                    if (elementTop < windowHeight && elementTop > -elementHeight) {
                        const scrollPercentage = (windowHeight - elementTop) / (windowHeight + elementHeight);
                        setHeight(Math.min(scrollPercentage * 140, 100));
                    }
                }
            };

            window.addEventListener("scroll", handleScroll);
            handleScroll(); // Check visibility on mount

            return () => window.removeEventListener("scroll", handleScroll);
        }, []);

        const wavePosition = 95 - height;
        const wavePath = `
  M0,${wavePosition}
  C20,${wavePosition + 12} -30,${wavePosition - 20} 30,${wavePosition - 8}
  S100,${wavePosition + 12} 140,${wavePosition - 8}
  S180,${wavePosition - 8} 250,${wavePosition + 8}
  L200,100 L0,100 Z
`;

        return (
            <div ref={statRef} className="flex flex-col items-start lg:items-end md:flex-row w-full h-full py-12">
                <div className="w-full h-full max-w-[480px]">
                    <svg viewBox="0 0 200 100" className="w-full h-auto">
                        <defs>
                            <clipPath id="textClip">
                                <text
                                    x="50%"
                                    y="50%"
                                    textAnchor="middle"
                                    alignmentBaseline="central"
                                    className="font-poppins4 font-ultrabold text-8xl"
                                >
                                    42%
                                </text>
                            </clipPath>
                        </defs>
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            alignmentBaseline="central"
                            fill="#140800"
                            className="font-poppins4 font-ultrabold text-8xl"
                        >
                            42%
                        </text>
                        <path
                            d={wavePath}
                            fill="#E0752D"
                            clipPath="url(#textClip)"
                        />
                    </svg>
                </div>
                <div>
                    <h3 className="font-poppins4 text-5xl lg:text-7xl font-semibold text-orange900 mt-0">
                        More <br></br><span className="text-orange500 font-poppins4">Original</span> Ideas.
                    </h3>
                    <p className="mt-4 text-orange900 max-w-2xl text-base">
                        Research has shown that brainwriting generates 42% more original ideas than traditional brainstorming methods.
                    </p>
                </div>
            </div>
        );
    };

    return (
        // <div className="bg-yellow-100 md:bg-green-100 lg:bg-green-200 overflow-x-hidden">
        <div className="overflow-x-hidden">
            {/* Democratize ideation */}
            <div className="mx-5 md:mx-10">
                <div className="w-full min-h-screen flex-col lg:flex lg:flex-row lg:justify-between lg:pt-48">
                    <div className="w-full pt-40 sm:pt-32 lg:pt-0 flex flex-col items-center text-center lg:text-left lg:items-start max-w-full lg:max-w-[40%]">
                        <h1 className="font-poppins4 text-3xl md:text-4xl font-normal mb-2 text-orange900">Democratize Ideation.</h1>
                        <h2 className="leading-7 mb-10 text-orange900 max-w-72 font-light text-base md:text-lg">Empower Every Voice in Your Business with Brainwriting.</h2>
                        <button className="bg-orange500 hover:bg-orange400 active:ring-2 active:ring-orange400 px-8 py-3 rounded-full text-white text-sm font-semibold flex items-center justify-between gap-x-2 mb-10 group">
                            Get Started
                            <span className="transition-transform duration-300 ease-in-out transform group-hover:translate-x-2">
                                <img src="https://brainwrite-assets.s3.amazonaws.com/gs-arrow.svg" alt="get started" className="w-4" />
                            </span>
                        </button>
                    </div>
                    <div className="flex">
                        <img src="https://brainwrite-assets.s3.amazonaws.com/product-example.svg" alt="example product screenshots" className="h-[335px] lg:h-full w-full mt-0 lg:-mt-12" />
                    </div>
                </div>
            </div>

            {/* Innovate quietly, collaborate powerfully */}
            <div className="w-full min-h-screen bg-orange900 flex-col items-center justify-center pb-10 pt-10">
                <div className="pt-14 md:pt-8 lg:pt-12 xl:pt-8 mx-5 md:mx-10 max-w-[80%] mb-5 md:mb-10">
                    <h2 className="font-poppins4 text-3xl md:text-4xl font-normal text-white mb-2">Innovate Quietly, Collaborate <span className="font-semibold font-poppins4">Powerfully.</span></h2>
                    <h3 className="leading-7 mb-5 text-white text-base md:text-lg">See how Brainwrite.io works, step-by-step</h3>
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
                            <div className="h-[335px] md:h-[90%] w-full rounded-3xl bg-white flex items-center justify-center">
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

            <div className="w-full min-h-screen bg-orange100 flex items-center justify-center">
                <div className=" flex-col w-full h-full mx-5 md:mx-10">
                    <h2 className="text-orange900 text-3xl font-poppins4 font-semibold">What is Brainwriting?</h2>
                    <div className="flex-row bg-white py-6 px-4 rounded-3xl text-xs md:mt-5">
                        <div className="flex flex-wrap justify-center md:justify-start lg:space-x-4">
                            {Object.keys(brainwritingContent).map((buttonText) => (
                                <div className="">
                                    <button
                                        key={buttonText}
                                        className={`rounded-full w-[152px] h-[42px] m-1 text-sm lg:text-base font-semibold whitespace-nowrap ${activeButton === buttonText ? 'bg-orange200' : 'bg-graybrown150'
                                            }`}
                                        onClick={() => setActiveButton(buttonText)}
                                    >
                                        {buttonText}
                                    </button>
                                </div>
                            ))}
                        </div>
                        {activeButton && (
                            <div className="ml-10 mt-4  flex flex-row items-center">
                                <img src={brainwritingContent[activeButton].image} alt={activeButton} className="w-[120px] h-[120px]" />
                                <div className="ml-5">
                                    <h3 className="font-poppins4 font-semibold text-2xl mb-1">{brainwritingContent[activeButton].header}</h3>
                                    <p className="max-w-[550px] font-light text-sm lg:text-base">{brainwritingContent[activeButton].text}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    <AnimatedStatistic />
                </div>
            </div>

            {/* last screen */}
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
                            className="px-6 py-2 bg-orange200 hover:opacity-80 active:bg-orange500 active:text-white text-orange900 rounded-full text-xs font-semibold tracking-widest"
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