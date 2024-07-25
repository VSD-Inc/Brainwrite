import React, { useState, useRef } from "react";

const MainFlow = () => {
    const [isActive, setIsActive] = useState(false);
    const [expandedCard, setExpandedCard] = useState(null);
    const [ideas, setIdeas] = useState(['', '', '']);
    const [submittedIdeas, setSubmittedIdeas] = useState([false, false, false]);
    const [completedIdeas, setCompletedIdeas] = useState([false, false, false]);
    const [displayedIdeas, setDisplayedIdeas] = useState(['', '', '']);
    const [editingIndex, setEditingIndex] = useState(null);
    const textareaRefs = [useRef(), useRef(), useRef()];

    const handleStackClick = () => {
        setIsActive(!isActive);
        setExpandedCard(null); // Reset expanded card when toggling the stack
        setEditingIndex(null);
    }

    const handleCardClick = (id, e) => {
        if (isActive) {
            e.stopPropagation();
            console.log(`Card clicked: ${id}`);
            setExpandedCard(expandedCard === id ? null : id);
        }
    }

    const handleIdeaChange = (index, value) => {
        const newIdeas = [...ideas];
        newIdeas[index] = value;
        setIdeas(newIdeas);
    }

    const handleSubmit = (index) => {
        const ideaText = ideas[index].trim();
        if (ideaText) {
            const newSubmittedIdeas = [...submittedIdeas];
            newSubmittedIdeas[index] = true;
            setSubmittedIdeas(newSubmittedIdeas);

            const newDisplayedIdeas = [...displayedIdeas];
            newDisplayedIdeas[index] = ideaText;
            setDisplayedIdeas(newDisplayedIdeas);

            const newCompletedIdeas = [...completedIdeas];
            newCompletedIdeas[index] = true;
            setCompletedIdeas(newCompletedIdeas);

            // Clear the textarea
            const newIdeas = [...ideas];
            newIdeas[index] = '';
            setIdeas(newIdeas);

            // close the textarea
            if (newCompletedIdeas.every((completed) => completed)) {
                setExpandedCard(null);
            }
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(index);
        }
    }

    const handleNext = (index) => {
        if (index < 2) {
            setExpandedCard(index + 1);
        }
    }

    const handleDone = () => {
        console.log("All ideas submitted");
    }

    const handleEdit = (index, e) => {
        e.stopPropagation(); // Prevent the card from closing
        console.log(`Editing idea ${index}`);

        // Ensure the card stays expanded
        setExpandedCard(index);

        // Set textarea value to the currently displayed idea
        const newIdeas = [...ideas];
        newIdeas[index] = displayedIdeas[index];
        setIdeas(newIdeas);
        setEditingIndex(index);

        // Mark the idea as incomplete to show the textarea again
        const newCompletedIdeas = [...completedIdeas];
        newCompletedIdeas[index] = false;
        setCompletedIdeas(newCompletedIdeas);

        console.log('Updated ideas:', newIdeas);
        console.log('Updated completedIdeas:', newCompletedIdeas);
    }

    const getCardColor = (index) => {
        switch (index) {
            case 0: return 'bg-bwgreen';
            case 1: return 'bg-bwpink';
            case 2: return 'bg-newblue';
            default: return 'bg-bwgreen';
        }
    }

    const getHeaderColor = (index, isExpanded) => {
        if (isExpanded) {
            switch (index) {
                case 0: return "bg-bwdgreen";
                case 1: return "bg-bwdpink";
                case 2: return "bg-newdblue";
                default: return "bg-bwdgreen";
            }
        } else {
            switch (index) {
                case 0: return "bg-bwgreen";
                case 1: return "bg-bwpink";
                case 2: return "bg-newblue";
                default: return "bg-bwgreen";
            }
        }
    }

    const getButtonImage = (index) => {
        switch (index) {
            case 0: return "https://brainwrite-assets.s3.amazonaws.com/enterbuttongreen.svg";
            case 1: return "https://brainwrite-assets.s3.amazonaws.com/enterbuttonpink.svg";
            case 2: return "https://brainwrite-assets.s3.amazonaws.com/enterbuttonblue.svg";
            default: return "https://brainwrite-assets.s3.amazonaws.com/enterbuttongreen.svg";
        }
    }

    const getEditImage = (index) => {
        switch (index) {
            case 0: return "https://brainwrite-assets.s3.amazonaws.com/editicongreen.svg";
            case 1: return "https://brainwrite-assets.s3.amazonaws.com/editiconpink.svg";
            case 2: return "https://brainwrite-assets.s3.amazonaws.com/editiconblue.svg";
            default: return "https://brainwrite-assets.s3.amazonaws.com/editicongreen.svg";
        }
    }

    const getHoverRingColor = (index) => {
        switch (index) {
            case 0: return "hover:ring-bwdgreen";
            case 1: return "hover:ring-bwdpink";
            case 2: return "hover:ring-newdblue";
            default: return "hover:ring-bwdgreen";
        }
    }

    const getSubmittedIdeaColor = (index) => {
        switch (index) {
            case 0: return 'bg-[#CBE7D5]'; // Pale green
            case 1: return 'bg-[#F2C3D7]'; // Pale pink
            case 2: return 'bg-[#C4E0F1]'; // Pale blue
            default: return 'bg-[#CBE7D5]';
        }
    }

    const cardPositions = ["", "top-5 left-5", "top-10 left-10"];
    const zIndexes = ["z-30", "z-20", "z-10"];

    return (
        <div>
            {/* Session question mobile */}
            <div className="mt-14 mx-5 flex flex-col justify-center items-center">
                <div className="flex-col items-center mx-auto w-full py-6 mb-10 bg-bwxpgray rounded-md drop-shadow-custom">
                    <h1 className="font-semibold w-full text-base">Session Question:</h1>
                    <p className="text-sm mt-2 mx-5">How can we integrate AI tools into our weekly design sprints to increase productivity?</p>
                </div>
            </div>

            {/* Round and timer mobile */}
            <div className="flex justify-between mx-5 mt-2 mb-20">
                <p className="text-base text-bwgray">Round X of Y</p>
                <p className="text-base text-bwgray">Z time remaining</p>
            </div>

            {/* Idea cards stack */}
            <div className="flex justify-center items-center">
                <div
                    className={`mb-20 px-5 ${isActive ? 'w-full' : ''} transition-all duration-300 ease-in-out`}
                    onClick={handleStackClick}
                >
                    <div
                        className={`relative w-full mr-5 ${isActive ? 'flex flex-col items-center' : 'group'} transition-all duration-300 ease-in-out`}
                    >
                        {[0, 1, 2].map((index) => {
                            const isEditing = editingIndex === index;
                            const isSubmitted = submittedIdeas[index];

                            return (
                                <div
                                    key={index}
                                    className={`
                                    ${zIndexes[index]} ${getCardColor(index)} w-[320px] rounded-lg shadow-md 
                                    ${isActive ? 'mb-10' : index === 0 ? 'relative' : `absolute ${cardPositions[index]}`} 
                                    transition-all duration-300 ease-in-out transform
                                    ${isActive ? `translate-x-0 ${index > 0 ? `-translate-y-${index * 5}` : ''}` : ''}
                                    ${expandedCard === index && isActive ? 'h-auto' : 'min-h-60'}
                                    overflow-hidden
                                `}
                                    onClick={(e) => handleCardClick(index, e)}
                                >
                                    <div className={`${getHeaderColor(index, expandedCard === index)} p-3 transition-colors duration-300`}>
                                        <h2 className={`w-full font-semibold text-base text-left ${expandedCard === index && isActive ? 'text-white' : 'text-black'}`}>
                                            Idea {index + 1}
                                        </h2>
                                    </div>
                                    {expandedCard === index && isActive ? (
                                        <div className="flex flex-col py-3 px-6">
                                            <div className={`${getCardColor(index)} max-h-[170px] overflow-y-auto overflow-x-hidden mb-3`}>
                                                <h2 className="text-left pt-1 text-sm font-semibold">Participant X</h2>
                                                <ul className="py-4 list-inside list-disc text-sm w-full text-left">
                                                    <li>Automate repetitive tasks like generating design variations and organizing assets.</li>
                                                </ul>
                                                <img src="https://brainwrite-assets.s3.amazonaws.com/whitelineideadivider.svg" className="mb-1 w-full" alt="divider" />
                                            </div>

                                            {/* Display inputted text */}
                                            {isSubmitted && !isEditing ? (
                                                <div className="mb-3">
                                                    <div
                                                        id={`target-display-${index}`}
                                                        className={`flex items-start p-2 text-sm text-left rounded-md bg-white bg-opacity-50 cursor-pointer ${getSubmittedIdeaColor(index)}`}
                                                        onClick={(e) => handleEdit(index, e)}
                                                    >
                                                        <img
                                                            src={getEditImage(index)}
                                                            className="hover:cursor-pointer mr-2 flex-shrink-0 mt-1"
                                                            alt="Edit"
                                                            style={{ width: '18px', height: '18px' }}
                                                        />
                                                        <div className="flex-grow break-all overflow-wrap-anywhere">
                                                            {displayedIdeas[index]}
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                // Textarea
                                                <div className="relative drop-shadow-customup -mx-6 -mb-6 h-48">
                                                    <textarea
                                                        ref={textareaRefs[index]}
                                                        id={`source-textarea-${index}`}
                                                        className={`w-full h-full flex-grow border-none rounded-b-lg p-3 pr-14 default-value-bwgray text-black text-sm text-left ${getCardColor(index)}`}
                                                        placeholder="Enter your idea here..."
                                                        value={ideas[index]}
                                                        onChange={(e) => handleIdeaChange(index, e.target.value)}
                                                        onKeyPress={(e) => handleKeyPress(e, index)}
                                                        onClick={(e) => e.stopPropagation()}
                                                    />
                                                    <button
                                                        className={`absolute top-1 right-1 p-1 bg-transparent rounded-full transition-all duration-300 ease-in-out
                                                        hover:ring-2 hover:ring-opacity-50 ${getHoverRingColor(index)}`}
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleSubmit(index);
                                                        }}
                                                    >
                                                        <img src={getButtonImage(index)} alt="Submit" className="w-6 h-6" />
                                                    </button>
                                                </div>
                                            )}

                                            <div className="flex justify-end mt-4">
                                                {index < 2 ? (
                                                    <button
                                                        className={`px-4 py-2 text-white rounded-md ${getHeaderColor(index, true)}`}
                                                        onClick={() => handleNext(index)}
                                                    >
                                                        Next
                                                    </button>
                                                ) : (
                                                    <button
                                                        className={`px-4 py-2 text-white rounded-md ${getHeaderColor(index, true)}`}
                                                        onClick={handleDone}
                                                    >
                                                        Done
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <p className={`text-sm text-left py-3 px-6 break-words ${submittedIdeas[index] ? 'text-black' : 'text-bwgray'}`}>
                                            {submittedIdeas[index] ? displayedIdeas[index] : "Enter your idea here..."}
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainFlow;
