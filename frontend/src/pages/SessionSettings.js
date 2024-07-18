import React, { useState } from "react";
import BottomBar from "../components/BottomBar.jsx";
import 'flowbite';

const SessionSettings = () => {
    const [votingMethodIsOpen, setVotingMethodIsOpen] = useState(false);
    const changeVotingMethodState = () => { setVotingMethodIsOpen(!votingMethodIsOpen) };

    // bookmark
    const [isBookmarkSaved, setIsBookmarkSaved] = useState(false);
    const toggleBookmarkSaved = () => {
        setIsBookmarkSaved(!isBookmarkSaved);
    }

    // voting method selection
    const [selectedVotingMethod, setSelectedVotingMethod] = useState("");
    const selectVotingMethod = (method) => {
        setSelectedVotingMethod(method);
        setVotingMethodIsOpen(false);

    };

    const [numberOfRounds, setNumberOfRounds] = useState(7);
    const [ideasPerRound, setIdeasPerRound] = useState(3);
    const [timePerRound, setTimePerRound] = useState(5);

    return (

        // small screens 

        <div className="">
            <div className="block md:hidden">
                <div className="h-full text-xlheader">
                    <div className="flex justify-between items-start">
                        <div className="mt-28 ml-5">
                            <h1 className="text-2xl font-semibold w-[220px] text-left">Brainwriting Session Settings</h1>
                        </div>
                        <img
                            src={isBookmarkSaved
                                ? "https://brainwrite-assets.s3.amazonaws.com/orangebookmark.svg"
                                : "https://brainwrite-assets.s3.amazonaws.com/bookmarklgray.svg"} alt="bookmark" className="mt-28 mr-5 hover:cursor-pointer"
                            onClick={toggleBookmarkSaved} />
                    </div>
                </div>

                {/* sm flex column for settings */}

                <div className="flex-col justify-center mt-10 mx-5">
                    {/* sm anonymity box */}
                    <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto max-w-[400px] mb-6">
                        <p className="ml-5 font-medium text-base">Anonymity</p>
                        <label className="flex justify-between items-center mr-5">
                            <input type="checkbox" className="mr-5 appearance-none peer invisible"></input>
                            <span className="hover:cursor-pointer w-12 h-7 flex items-center flex-shrink-0  bg-bwgray rounded-full p-1 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-md peer-checked:bg-bworange duration-300 ease-in-out after:duration-300 peer-checked:after:translate-x-5"></span>
                        </label>
                    </div>

                    {/* sm closed voting method box */}
                    <div className={`hover:cursor-pointer flex justify-between items-center border-2 rounded-2xl py-3 mx-auto max-w-[400px] mb-6 ${!votingMethodIsOpen ? "block" : "hidden"}`} onClick={changeVotingMethodState}>
                        <p className="ml-5 font-medium text-base">Voting method: {selectedVotingMethod}</p>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                    </div>

                    {/* sm open voting method box */}
                    <div className={`hover:cursor-pointer flex-col border-2 rounded-2xl py-3 mx-auto max-w-[400px] mb-6 ${!votingMethodIsOpen ? "hidden" : "block"}`} onClick={changeVotingMethodState}>
                        <div className="flex justify-between items-center">
                            <p className="ml-5 font-medium text-base">Voting method: {selectedVotingMethod}</p>
                            <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                        </div>
                        <hr className="mt-2" />
                        <div className="hover:bg-bwpblue p-1">
                            <p className="text-left ml-5 text-sm" onClick={() => selectVotingMethod("Dot voting")}>Dot voting</p>
                        </div>
                        <div className="hover:bg-bwpblue p-1" onClick={() => selectVotingMethod("Random sampling")}>
                            <p className="text-left ml-5 text-sm">Random sampling</p>
                        </div>
                    </div>

                    {/* sm sliders */}
                    <div className="flex-col">

                        <div className="mb-8">
                            <label htmlFor="numberOfRounds" className="flex font-medium ml-1 text-base">
                                Number of Rounds
                            </label>
                            <input
                                id="numberOfRounds"
                                type="range"
                                min="1"
                                max="8"
                                value={numberOfRounds}
                                onChange={(e) => setNumberOfRounds(e.target.value)}
                                className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="flex font-medium text-bwblue ml-1 text-base">{numberOfRounds} Rounds</span>
                        </div>

                        <div className="mb-8">
                            <label htmlFor="ideasPerRound" className="flex font-medium ml-1 text-base">
                                <span className="inline-block">Ideas per Round (per Participant)</span>
                            </label>
                            <input
                                id="ideasPerRound"
                                type="range"
                                min="1"
                                max="3"
                                value={ideasPerRound}
                                onChange={(e) => setIdeasPerRound(e.target.value)}
                                className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="flex font-medium text-bwblue ml-1 text-base">{ideasPerRound} Ideas</span>
                        </div>

                        <div className="mb-8">
                            <label htmlFor="timePerRound" className="flex font-medium ml-1 text-base">
                                Time per Round
                            </label>
                            <input
                                id="timePerRound"
                                type="range"
                                min="1"
                                max="20"
                                value={timePerRound}
                                onChange={(e) => setTimePerRound(e.target.value)}
                                className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                            />
                            <span className="flex font-medium text-bwblue ml-1 text-base">{timePerRound} Minutes</span>
                        </div>

                    </div>

                    <div className="flex-col">
                        {/* apply button */}
                        <button className="flex justify-center bg-bwpblue drop-shadow-custom mx-auto rounded-lg py-2 w-[335px] mb-6 text-base font-semibold hover:bg-bwblue hover:text-white">
                            Apply
                        </button>

                        {/* presets button */}
                        <button className="flex justify-center border-2 bg-white border-bwpgray mx-auto rounded-lg py-2 w-[160px] mb-6 text-base font-semibold hover:bg-bwxpgray">
                            View Presets
                        </button>
                    </div>
                </div>
            </div >

            {/* medium screens */}
            <div className="hidden md:block overflow-hidden">
                <div className="flex justify-center mx-5">
                    {/* flex col */}
                    <div className="flex-col border border-bwgray mt-28 mb-8 p-5 w-full rounded-lg max-w-[800px]">
                        <div className="flex justify-between items-start">
                            <div className="ml-5">
                                <h1 className="text-2xl font-semibold w-[220px] text-left">Brainwriting Session Settings</h1>
                            </div>
                            <img src={isBookmarkSaved
                                ? "https://brainwrite-assets.s3.amazonaws.com/orangebookmark.svg"
                                : "https://brainwrite-assets.s3.amazonaws.com/bookmarklgray.svg"} alt="bookmark" className="mr-5 hover:cursor-pointer"
                                onClick={toggleBookmarkSaved} />
                        </div>

                        <div className="flex-col justify-center mt-10 mx-5">
                            {/* anonymity box */}
                            <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto w-full mb-6">
                                <p className="ml-5 font-medium text-base">Anonymity</p>
                                <label className="flex justify-between items-center mr-5">
                                    <input type="checkbox" className="mr-5 appearance-none peer invisible"></input>
                                    <span className="hover:cursor-pointer w-12 h-7 flex items-center flex-shrink-0  bg-bwgray rounded-full p-1 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-md peer-checked:bg-bworange duration-300 ease-in-out after:duration-300 peer-checked:after:translate-x-5"></span>
                                </label>
                            </div>

                            {/* voting method box */}
                            {/* closed voting method box */}
                            <div className={`hover:cursor-pointer flex justify-between items-center border-2 rounded-2xl py-3 mx-auto w-full mb-6 ${!votingMethodIsOpen ? "block" : "hidden"}`} onClick={changeVotingMethodState}>
                                <p className="ml-5 font-medium text-base">Voting method: {selectedVotingMethod}</p>
                                <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                            </div>

                            {/* open voting method box */}
                            <div className={`hover:cursor-pointer flex-col border-2 rounded-2xl py-3 mx-auto w-full mb-6 ${!votingMethodIsOpen ? "hidden" : "block"}`} onClick={changeVotingMethodState}>
                                <div className="flex justify-between items-center">
                                    <p className="ml-5 font-medium text-base">Voting method: {selectedVotingMethod}</p>
                                    <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                                </div>
                                <hr className="mt-2" />
                                <div className="hover:bg-bwpblue p-1">
                                    <p className="text-left ml-5 text-sm" onClick={() => selectVotingMethod("Dot voting")}>Dot voting</p>
                                </div>
                                <div className="hover:bg-bwpblue p-1">
                                    <p className="text-left ml-5 text-sm" onClick={() => selectVotingMethod("Random sampling")}>Random sampling</p>
                                </div>
                            </div>

                            <div className="flex-col">

                                <div className="mb-8">
                                    <label htmlFor="numberOfRounds" className="flex font-medium ml-1 text-base">
                                        Number of Rounds
                                    </label>
                                    <input
                                        id="numberOfRounds"
                                        type="range"
                                        min="1"
                                        max="8"
                                        value={numberOfRounds}
                                        onChange={(e) => setNumberOfRounds(e.target.value)}
                                        className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                                    />
                                    <span className="flex font-medium text-bwblue ml-1 text-base">{numberOfRounds} Rounds</span>
                                </div>

                                <div className="mb-8">
                                    <label htmlFor="ideasPerRound" className="flex font-medium ml-1 text-base">
                                        <span className="inline-block">Ideas per Round (per Participant)</span>
                                    </label>
                                    <input
                                        id="ideasPerRound"
                                        type="range"
                                        min="1"
                                        max="3"
                                        value={ideasPerRound}
                                        onChange={(e) => setIdeasPerRound(e.target.value)}
                                        className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                                    />
                                    <span className="flex font-medium text-bwblue ml-1 text-base">{ideasPerRound} Ideas</span>
                                </div>

                                <div className="mb-8">
                                    <label htmlFor="timePerRound" className="flex font-medium ml-1 text-base">
                                        Time per Round
                                    </label>
                                    <input
                                        id="timePerRound"
                                        type="range"
                                        min="1"
                                        max="20"
                                        value={timePerRound}
                                        onChange={(e) => setTimePerRound(e.target.value)}
                                        className="w-full h-2 bg-bwpblue rounded-lg appearance-none cursor-pointer"
                                    />
                                    <span className="flex font-medium text-bwblue ml-1 text-base">{timePerRound} Minutes</span>
                                </div>

                            </div>

                            <div className="flex w-full">
                                {/* apply button */}
                                <button className="flex justify-center bg-bwpblue drop-shadow-custom mr-5 rounded-lg py-2 mb-6 w-full text-base font-semibold hover:bg-bwblue hover:text-white">
                                    Apply
                                </button>

                                {/* presets button */}
                                <button className="flex justify-center border-2 bg-white border-bwpgray mx-auto rounded-lg py-2 mb-6 w-[160px] text-base font-semibold hover:bg-bwxpgray">
                                    View Presets
                                </button>
                            </div>
                        </div>

                    </div>
                    {/* flex col ends */}
                </div>
            </div>



            {/* <BottomBar /> */}
        </div >

    );
};

export default SessionSettings;