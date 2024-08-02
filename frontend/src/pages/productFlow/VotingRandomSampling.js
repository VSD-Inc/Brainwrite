import React, { useState } from "react";

const getColorClasses = (colorScheme) => {
    switch (colorScheme) {
        case 'purple':
            return {
                bg: 'bg-purple100',
                button: 'bg-purple700',
                hover: 'hover:bg-purple700',
                focus: 'focus:ring-purple300',
                text: 'text-purple700'
            };
        case 'blue':
            return {
                bg: 'bg-blue100',
                button: 'bg-blue700',
                hover: 'hover:bg-blue700',
                focus: 'focus:ring-blue300',
                text: 'text-blue700'
            };
        default: // green
            return {
                bg: 'bg-green100',
                button: 'bg-green700',
                hover: 'hover:bg-green700',
                focus: 'focus:ring-green300',
                text: 'text-green700'
            };
    }
};

const VotingCard = ({ idea, onVote, colorScheme = 'green', selectedValue }) => {
    const colors = getColorClasses(colorScheme);

    const handleVote = (value) => {
        onVote(value);
    };

    return (
        <div className={`${colors.bg} rounded-lg w-full h-full flex flex-grow flex-col justify-between`}>
            <div className="p-4 flex-grow overflow-y-auto">
                <p className="text-gray-800">{idea}</p>
            </div>
            <div className="relative">
                <div className={`${colors.bg} absolute opacity-50 inset-x-0 w-full h-[1px] drop-shadow-customup`}></div>
                <div className="flex justify-between relative z-10 p-4">
                    {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                        <button
                            key={value}
                            onClick={() => handleVote(value)}
                            className={`w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center
                            ${value <= selectedValue ? `${colors.button} text-white` : 'bg-white text-gray-600'}
                            ${colors.hover} focus:outline-none focus:ring-2 ${colors.focus}`}
                        >
                            {value}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

const PlaceholderCard = ({ ideaNumber, colorScheme = 'green' }) => {
    const colors = getColorClasses(colorScheme);

    return (
        <div className={`${colors.bg} rounded-lg p-4 w-full h-full min-h-[120px] flex flex-grow items-center justify-center`}>
            <p className={`${colors.text} text-2xl font-normal`}>IDEA {ideaNumber}</p>
        </div>
    );
};

const VotingRandomSampling = () => {
    const ideas = [
        "Develop an AI-driven color palette generator based on user preferences.",
        "Implement AI-powered image recognition for design asset categorization.",
        "Create an AI assistant for real-time design feedback and suggestions.",
        "Eco-Friendly Packaging: Create biodegradable packaging from seaweed or mushroom materials.",
        "Cultural Exchange Platform: An online platform for virtual cultural exchanges and language practice.",
        "AI-Powered Language Learning: An app using AI to personalize language learning, adapting to each user's pace and preferences, with features like interactive exercises, real-time feedback, and cultural immersion through multimedia content.",
        "Cheese",
        "Crest Create an AI assistant for real-time design feedback and suggestions. Crest. Create an AI assistant for real-time design feedback and suggestions... Crest. Create an AI assistant for real-time design feedback and suggestions. Crest.",
        "Mesh",
        "Meat salad",
        "Bob",
        "Dee",
        "Blockchain for Supply Chain Transparency: Develop a blockchain-based platform that tracks and verifies the entire supply chain journey of products. This platform would provide consumers with detailed information on the origin, production processes, and ethical standards of products, fostering transparency and trust in various industries, such as fashion, food, and electronics.",
        "Bruv",
    ];

    const [votedCards, setVotedCards] = useState(Array(ideas.length).fill(null));
    const [currentPage, setCurrentPage] = useState(0);
    const ideasPerPage = 6;

    const handleVote = (value, cardIndex) => {
        const globalIndex = currentPage * ideasPerPage + cardIndex;
        setVotedCards(prev => {
            const newVotedCards = [...prev];
            newVotedCards[globalIndex] = value;
            return newVotedCards;
        });
    };

    const colorSchemes = ['green', 'purple', 'blue'];

    const pageCount = Math.ceil(ideas.length / ideasPerPage);
    const currentIdeas = ideas.slice(currentPage * ideasPerPage, (currentPage + 1) * ideasPerPage);

    const goToPreviousPage = () => {
        setCurrentPage((prev) => Math.max(0, prev - 1));
    };

    const goToNextPage = () => {
        setCurrentPage((prev) => Math.min(pageCount - 1, prev + 1));
    };

    const canVoteOnCard = (index) => {
        const globalIndex = currentPage * ideasPerPage + index;
        if (globalIndex === 0) return true;
        return votedCards[globalIndex - 1] !== null;
    };

    return (
        <div>
            {/* Session question mobile */}
            <div className="md:hidden mt-14 mx-5 flex flex-col justify-center items-center">
                <div className="flex-col items-center mx-auto w-full py-6 mb-4 bg-orange100 rounded-md drop-shadow-custom">
                    <h1 className="font-semibold w-full text-base text-center">Session Question:</h1>
                    <p className="text-sm mt-2 text-center mx-5">
                        How can we integrate AI tools into our weekly design sprints to
                        increase productivity?
                    </p>
                </div>
            </div>

            {/* Round and timer mobile */}
            <div className="md:hidden flex justify-between mx-5 mt-6 mb-2 text-base text-orange900">
                <p className="text-base md:text-xl font-normal">Voting</p>
                <p className="text-base md:text-xl font-normal">Random sampling</p>
            </div>

            {/* Round and timer medium screens */}
            <div className="mx-10 text-base text-orange900">
                <div className="hidden md:flex justify-between mx-auto mt-20 mb-4 text-base text-orange900 font-semibold max-w-[800px]">
                    <p className="text-base md:text-xl font-normal">Voting</p>
                    <p className="text-base md:text-xl font-normal">Random Sampling</p>
                </div>
            </div>

            {/* Session question medium screens */}
            <div className="mx-10">
                <div className="hidden md:flex mt-4 mx-auto flex-col justify-center items-center max-w-[800px]">
                    <div className="flex-col items-center mx-auto w-full py-6 mb-10 bg-orange100 rounded-md drop-shadow-custom">
                        <h1 className="font-semibold w-full text-base text-center">Session Question:</h1>
                        <p className="text-sm mt-2 text-center mx-5">
                            How can we integrate AI tools into our weekly design sprints to
                            increase productivity?
                        </p>
                    </div>
                </div>
            </div>

            {/* VotingCard components */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mx-auto w-full h-full lg:max-w-[80vw] px-5 md:px-10 drop-shadow-custom">
                {currentIdeas.map((idea, index) => {
                    const globalIndex = currentPage * ideasPerPage + index;
                    return (
                        <div key={globalIndex} className="w-full h-full md:max-w-[320px] max-h-[200px] mx-auto">
                            {canVoteOnCard(index) ? (
                                <VotingCard
                                    idea={idea}
                                    onVote={(value) => handleVote(value, index)}
                                    colorScheme={colorSchemes[globalIndex % 3]}
                                    selectedValue={votedCards[globalIndex]}
                                />
                            ) : (
                                <PlaceholderCard
                                    ideaNumber={globalIndex + 1}
                                    colorScheme={colorSchemes[globalIndex % 3]}
                                />
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Navigation buttons */}
            {ideas.length > ideasPerPage && (
                <div className="flex justify-between mt-4 mx-5 mb-24 md:w-[320px] md:mx-auto">
                    <button
                        onClick={goToPreviousPage}
                        disabled={currentPage === 0}
                        className={`p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-orange200 ${currentPage === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange100'
                            }`}
                    >
                        <img
                            src="https://brainwrite-assets.s3.amazonaws.com/leftarrowrandomsampling.svg"
                            alt="Previous"
                            className="w-8 h-8"
                        />
                    </button>
                    {/* progress dots */}
                    <div className="flex space-x-4 items-center">
                        {[...Array(pageCount)].map((_, index) => (
                            <div
                                key={index}
                                className={`w-4 h-4 rounded-full border border-graybrown200 ${index === currentPage ? 'bg-graybrown200' : 'bg-transparent'
                                    }`}
                            ></div>
                        ))}
                    </div>
                    <button
                        onClick={goToNextPage}
                        disabled={currentPage === pageCount - 1}
                        className={`p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-orange200 ${currentPage === pageCount - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange100'
                            }`}
                    >
                        <img
                            src="https://brainwrite-assets.s3.amazonaws.com/rightarrowrandomsampling.svg"
                            alt="Next"
                            className="w-8 h-8"
                        />
                    </button>
                </div>
            )}
        </div>
    );
};

export default VotingRandomSampling;