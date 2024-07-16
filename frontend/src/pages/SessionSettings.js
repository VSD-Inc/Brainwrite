import React from "react";
import BottomBar from "../components/BottomBar.jsx";

const SessionSettings = () => {

    return (

        // small screens 

        <div className="">
            <div className="block md:hidden">
                <div className="h-full text-xlheader">
                    <div className="flex justify-between items-start">
                        <div className="mt-28 ml-5">
                            <h1 className="text-2xl font-semibold w-[220px] text-left">Brainwriting Session Settings</h1>
                        </div>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/bookmarklgray.svg" alt="back" className="mt-28 mr-5 hover:cursor-pointer" />
                    </div>
                </div>

                {/* flex column for settings */}

                <div className="flex-col justify-center mt-10 mx-5">
                    {/* anonymity box */}
                    <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto max-w-[400px] mb-6">
                        <p className="ml-5 font-medium text-base">Anonymity</p>
                        <label className="flex justify-between items-center mr-5">
                            <input type="checkbox" className="mr-5 appearance-none peer"></input>
                            <span className="hover:cursor-pointer w-12 h-7 flex items-center flex-shrink-0  bg-bwgray rounded-full p-1 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-md peer-checked:bg-bworange duration-300 ease-in-out after:duration-300 peer-checked:after:translate-x-5"></span>
                        </label>
                    </div>

                    {/* voting method box */}
                    <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto max-w-[400px] mb-6">
                        <p className="ml-5 font-medium text-base">Voting Method</p>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                    </div>

                    <div className="flex-col">

                        <div className="mb-6">
                            <label className="flex font-medium mb-2 ml-1 text-base">Number of Rounds
                            </label>
                            <div className="w-full flex justify-center">
                                <input type="range" min="1" max="10" value="7" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                            </div>
                            <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">7 Rounds</span>
                        </div>

                        <div className="mb-6">
                            <label className="flex font-medium mb-2 ml-1 text-base">Ideas per Round
                            </label>
                            <div className="w-full flex justify-center">
                                <input type="range" min="1" max="10" value="3" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                            </div>
                            <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">3 Ideas</span>
                        </div>

                        <div className="mb-6">
                            <label className="flex font-medium mb-2 ml-1 text-base">Time per Round
                            </label>
                            <div className="w-full flex justify-center">
                                <input type="range" min="1" max="10" value="5" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                            </div>
                            <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">5 Minutes</span>
                        </div>

                    </div>

                    <div className="flex-col">
                        {/* apply button */}
                        <button className="flex justify-center bg-bwpblue drop-shadow-custom mx-auto rounded-lg py-2 w-[335px] mb-6 text-base font-semibold hover:bg-bwblue">
                            Apply
                        </button>

                        {/* presets button */}
                        <button className="flex justify-center border-2 bg-white border-bwpgray mx-auto rounded-lg py-2 w-[160px] mb-6 text-base font-semibold hover:bg-bwxpgray">
                            View Presets
                        </button>
                    </div>
                </div>
            </div >

            <div className="hidden md:block overflow-hidden">
                <div className="flex justify-center mx-5">
                    {/* flex col */}
                    <div className="flex-col border border-bwgray mt-28 p-5 w-full rounded-lg max-w-[800px]">
                        <div className="flex justify-between items-start">
                            <div className="ml-5">
                                <h1 className="text-2xl font-semibold w-[220px] text-left">Brainwriting Session Settings</h1>
                            </div>
                            <img src="https://brainwrite-assets.s3.amazonaws.com/bookmarklgray.svg" alt="back" className="mr-5 hover:cursor-pointer" />
                        </div>

                        <div className="flex-col justify-center mt-10 mx-5">
                            {/* anonymity box */}
                            <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto w-full mb-6">
                                <p className="ml-5 font-medium text-base">Anonymity</p>
                                <label className="flex justify-between items-center mr-5">
                                    <input type="checkbox" className="mr-5 appearance-none peer"></input>
                                    <span className="hover:cursor-pointer w-12 h-7 flex items-center flex-shrink-0  bg-bwgray rounded-full p-1 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow-md peer-checked:bg-bworange duration-300 ease-in-out after:duration-300 peer-checked:after:translate-x-5"></span>
                                </label>
                            </div>

                            {/* voting method box */}
                            <div className="flex justify-between items-center border-2 rounded-2xl py-3 mx-auto w-full mb-6">
                                <p className="ml-5 font-medium text-base">Voting Method</p>
                                <img src="https://brainwrite-assets.s3.amazonaws.com/doublearrow.svg" alt="double arrow" className="flex justify-between items-center mr-5 hover:cursor-pointer" />
                            </div>

                            <div className="flex-col">

                                <div className="mb-6">
                                    <label className="flex font-medium mb-2 ml-1 text-base">Number of Rounds
                                    </label>
                                    <div className="w-full flex justify-center">
                                        <input type="range" min="1" max="10" value="7" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                                    </div>
                                    <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">7 Rounds</span>
                                </div>

                                <div className="mb-6">
                                    <label className="flex font-medium mb-2 ml-1 text-base">Ideas per Round
                                    </label>
                                    <div className="w-full flex justify-center">
                                        <input type="range" min="1" max="10" value="3" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                                    </div>
                                    <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">3 Ideas</span>
                                </div>

                                <div className="mb-6">
                                    <label className="flex font-medium mb-2 ml-1 text-base">Time per Round
                                    </label>
                                    <div className="w-full flex justify-center">
                                        <input type="range" min="1" max="10" value="5" className="w-full rounded-full range range-info mx-auto appearance-none bg-bwpblue accent-bwblue"></input>
                                    </div>
                                    <span className="flex font-medium text-bwblue mt-2 ml-1 text-base">5 Minutes</span>
                                </div>

                            </div>

                            <div className="flex w-full">
                                {/* apply button */}
                                <button className="flex justify-center bg-bwpblue drop-shadow-custom mr-5 rounded-lg py-2 mb-6 w-full text-base font-semibold hover:bg-bwblue">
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