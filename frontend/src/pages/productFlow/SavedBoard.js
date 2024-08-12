import React, { useState, useEffect, useRef, useReducer } from "react";
import 'flowbite';

// Add this custom hook at the top of your file, outside the component
function useHistory(initialState) {
    const [state, setState] = useState(initialState);
    const [history, setHistory] = useState([initialState]);
    const [pointer, setPointer] = useState(0);

    const push = (action) => {
        const newState = reducer(state, action);
        const newHistory = history.slice(0, pointer + 1);
        newHistory.push(newState);
        setHistory(newHistory);
        setPointer(newHistory.length - 1);
        setState(newState);
    };

    const undo = () => {
        if (pointer > 0) {
            setPointer(pointer - 1);
            setState(history[pointer - 1]);
        }
    };

    const redo = () => {
        if (pointer < history.length - 1) {
            setPointer(pointer + 1);
            setState(history[pointer + 1]);
        }
    };

    return [state, push, undo, redo];
}

// Add this reducer function
function reducer(state, action) {
    switch (action.type) {
        case 'SET_SESSION_NAME':
            return { ...state, sessionName: action.payload };
        case 'SET_CATEGORIES':
            return { ...state, categories: action.payload };
        case 'ADD_CATEGORY':
            return { ...state, categories: [...state.categories, action.payload] };
        case 'REMOVE_CATEGORY':
            return { ...state, categories: state.categories.filter(cat => cat.id !== action.payload) };
        case 'UPDATE_CATEGORY':
            return {
                ...state,
                categories: state.categories.map(cat =>
                    cat.id === action.payload.id ? { ...cat, ...action.payload.updates } : cat
                )
            };
        default:
            return state;
    }
}

const SavedBoard = () => {
    // Replace existing state declarations with this:
    const [{ sessionName, categories }, dispatch, undo, redo] = useHistory({
        sessionName: "Name your session",
        categories: [
            { id: 'category1', title: '', color: 'bg-graybrown150', ideas: [] },
            { id: 'category2', title: '', color: 'bg-graybrown150', ideas: [] },
            { id: 'category3', title: '', color: 'bg-graybrown150', ideas: [] },
        ]
    });
    const [selectedCategory, setSelectedCategory] = useState(null);

    const [selectedColor, setSelectedColor] = useState(null);
    const [isColorSelectActive, setIsColorSelectActive] = useState(false);
    const [isPaintBucketActive, setIsPaintBucketActive] = useState(false);
    const mainDivRef = useRef(null);
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [editingTitle, setEditingTitle] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const categoriesContainerRef = useRef(null);
    const toolbarRef = useRef(null);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedColorClass, setSelectedColorClass] = useState('bg-white');

    const handleEditClick = () => {
        setIsEditing(true);
    };

    const handleNameChange = (e) => {
        dispatch({ type: 'SET_SESSION_NAME', payload: e.target.value });
    };

    const handleNameSubmit = (e) => {
        e.preventDefault();
        setIsEditing(false);
    };

    const handleColorSelect = (color) => {
        setSelectedColor(color);
        setSelectedColorClass(color);
        setIsPaintBucketActive(true);
        setIsColorSelectActive(false);
    };

    const toggleColorSelect = () => {
        setIsColorSelectActive(!isColorSelectActive);
        setIsPaintBucketActive(false);
    };

    const handleEditCategoryTitle = (e, categoryId, currentTitle) => {
        e.stopPropagation();
        setEditingCategoryId(categoryId);
        setEditingTitle(currentTitle);
    };

    const handleSaveCategoryTitle = () => {
        dispatch({
            type: 'UPDATE_CATEGORY',
            payload: { id: editingCategoryId, updates: { title: editingTitle } }
        });
        setEditingCategoryId(null);
        setEditingTitle("");
    };

    const handleCancelEdit = (e) => {
        e.stopPropagation();
        setEditingCategoryId(null);
        setEditingTitle("");
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSaveCategoryTitle();
        } else if (e.key === 'Escape') {
            handleCancelEdit(e);
        }
    };

    const addNewCategory = () => {
        const newCategory = {
            id: `category${categories.length + 1}`,
            title: '',
            color: 'bg-graybrown150',
            ideas: []
        };
        dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
    };

    // sets an alert before removing a category
    const removeSelectedCategory = () => {
        if (selectedCategory) {
            setShowDeleteModal(true);
        }
    };

    // actually remove the category
    const confirmDeleteCategory = () => {
        dispatch({ type: 'REMOVE_CATEGORY', payload: selectedCategory });
        setSelectedCategory(null);
        setShowDeleteModal(false);
    };

    const handleCategoryClick = (categoryId) => {
        if (!isPaintBucketActive) {
            setSelectedCategory(categoryId);
        } else if (selectedColor) {
            applyColorToCategory(categoryId);
        }
    };

    // unselecting a category
    const handleOutsideClick = (e) => {
        if (
            !showDeleteModal &&
            categoriesContainerRef.current &&
            !categoriesContainerRef.current.contains(e.target) &&
            toolbarRef.current &&
            !toolbarRef.current.contains(e.target)
        ) {
            setSelectedCategory(null);
        }
    };

    const handleMouseSelect = () => {
        setIsPaintBucketActive(false);
        setSelectedColor(null);
        setSelectedColorClass('bg-white');
        if (mainDivRef.current) {
            mainDivRef.current.style.cursor = 'default';
        }
    };

    const applyColorToCategory = (categoryId) => {
        if (selectedColor && isPaintBucketActive) {
            dispatch({
                type: 'UPDATE_CATEGORY',
                payload: { id: categoryId, updates: { color: selectedColor } }
            });
        }
    };
    const colorOptions = [
        { name: '', class: 'bg-blue100 border-blue200 border-2', hoverClass: 'hover:bg-blue200' },
        { name: '', class: 'bg-orange200 border-orange300 border-2', hoverClass: 'hover:bg-orange300' },
        { name: '', class: 'bg-purple100 border-purple200 border-2', hoverClass: 'hover:bg-purple200' },
        { name: '', class: 'bg-graybrown150 border-graybrown300 border-2', hoverClass: 'hover:bg-graybrown300' },
        { name: '', class: 'bg-green100 border-green300 border-2', hoverClass: 'hover:bg-green300' },
        // Add more color options as needed
    ];

    const colorMap = {
        'bg-blue100': '#EBF5FF',
        'bg-orange100': '#FFF3EB',
        'bg-purple100': '#F8EBFF',
        'bg-graybrown150': '#F2F2F2'
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleOutsideClick);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [showDeleteModal]);  // Add showDeleteModal to the dependency array

    useEffect(() => {
        if (mainDivRef.current) {
            if (isPaintBucketActive && selectedColor) {
                const color = colorMap[selectedColor] || '#F2F2F2'; // Default to graybrown150 if color not found
                const svgCursor = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
                        <circle cx="8" cy="8" r="7" fill="${color}" stroke="#000000" stroke-width="1"/>
                    </svg>
                `;
                const encodedSvg = encodeURIComponent(svgCursor);
                mainDivRef.current.style.cursor = `url("data:image/svg+xml,${encodedSvg}") 8 8, auto`;
            } else {
                mainDivRef.current.style.cursor = 'default';
            }
        }
    }, [isPaintBucketActive, selectedColor]);


    return (
        <div
            ref={mainDivRef}
            className={`mx-5 ${isPaintBucketActive ? 'paint-bucket-active' : ''}`}
            style={{ cursor: 'var(--custom-cursor, default)' }}
        >
            <div className="flex-col mt-32 w-full">
                {/* name your session */}
                <div className="flex items-center justify-center gap-x-2">
                    {isEditing ? (
                        <form onSubmit={handleNameSubmit} className="flex items-center">
                            <input
                                type="text"
                                value={sessionName}
                                onChange={handleNameChange}
                                placeholder="Name your session..."
                                className="font-normal text-md text-orange900  rounded-md border-graybrown400  "
                                autoFocus
                            />
                            <button type="submit" className="ml-2 py-2 px-5 bg-orange100 rounded-full text-orange900 hover:text-orange500">
                                Save
                            </button>
                        </form>
                    ) : (
                        <div className="flex items-center cursor-pointer" onClick={handleEditClick}>
                            <p className="font-normal text-2xl text-graybrown400 underline">{sessionName}</p>
                            <img src="https://brainwrite-assets.s3.amazonaws.com/edit-icon-gb.svg" alt="edit" className="ml-2" />
                        </div>
                    )}
                </div>
                {/* toolbar */}
                <div ref={toolbarRef} className="bg-orange100 py-2 px-3 rounded-lg mt-16 flex items-center justify-between mx-5">
                    {/* mouse select */}
                    <button
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        onClick={handleMouseSelect}
                    >
                        <img src="https://brainwrite-assets.s3.amazonaws.com/mouse-select.svg" alt="select" className="h-[16px]" />
                    </button>

                    {/* color select */}
                    <div className="relative">
                        <button
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedColorClass}`}
                            onClick={toggleColorSelect}
                        >
                            <img src="https://brainwrite-assets.s3.amazonaws.com/color-select.svg" alt="choose color" />
                        </button>
                        {isColorSelectActive && (
                            <div className="absolute top-full left-0 bg-white rounded-b-lg rounded-r-lg drop-shadow-custom -mt-1">
                                {colorOptions.map((option) => (
                                    <button
                                        key={option.name}
                                        className={`w-6 h-6 m-2 rounded-full px-2 py-2 text-left ${option.class} ${option.hoverClass}`}
                                        onClick={() => handleColorSelect(option.class)}
                                    >
                                        {option.name}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                    {/* plus to add another category */}
                    <button className="w-10 h-10 rounded-lg flex items-center justify-center" onClick={addNewCategory}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/plus-cat.svg" alt="Add category" />
                    </button>

                    {/* minus to remove category */}
                    <button className="w-10 h-10 rounded-lg flex items-center justify-center" onClick={removeSelectedCategory}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/minus-cat.svg" alt="Remove category" />
                    </button>

                    {/* undo */}
                    <button className="w-10 h-10 rounded-lg flex items-center justify-center" onClick={undo}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/undo.svg" alt="Undo" />
                    </button>
                    {/* redo */}
                    <button className="w-10 h-10 rounded-lg flex items-center justify-center" onClick={redo}>
                        <img src="https://brainwrite-assets.s3.amazonaws.com/redo.svg" alt="Redo" />
                    </button>
                </div>

                {/* organization of categories */}
                <div ref={categoriesContainerRef}>
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className={`flex-col ${category.color} rounded-2xl p-5 mt-2 text-orange900 ${selectedCategory === category.id
                                ? `ring-2 ring-graybrown400 || ''}`
                                : ''
                                }`}
                            onClick={() => handleCategoryClick(category.id)}
                        >
                            {editingCategoryId === category.id ? (
                                <div className="flex items-center mb-4">
                                    <input
                                        type="text"
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder={category.ideas.length === 0 ? "Category title..." : ""}
                                        className="font-semibold text-base bg-transparent border-b border-graybrown400 w-40 rounded-md focus:outline-none"
                                        autoFocus
                                    />
                                    <button onClick={handleSaveCategoryTitle} className="ml-2 py-2 px-5 bg-graybrown50 border border-graybrown400 rounded-full text-orange900 hover:bg-graybrown400 hover:text-white text-xs">
                                        Save
                                    </button>
                                    <button onClick={(e) => handleCancelEdit(e)} className="ml-2 text-xs text-graybrown400 py-2 px-0 hover:text-graybrown500">
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center mb-4">
                                    <h2
                                        className={`${category.title !== ("") ? " break-words max-w-[90%] font-semibold text-base text-orange900" : "text-graybrown400"} cursor-pointer mr-2`}
                                        onClick={(e) => handleEditCategoryTitle(e, category.id, category.title)}
                                    >
                                        {category.ideas.length > 0 ? category.title : (category.title || "Category title...")}
                                    </h2>
                                    <img
                                        src="https://brainwrite-assets.s3.amazonaws.com/edit-icon-gb.svg"
                                        alt="edit"
                                        className="cursor-pointer"
                                        onClick={(e) => handleEditCategoryTitle(e, category.id, category.title)}
                                    />
                                </div>
                            )}
                            {category.ideas.map((idea, index) => (
                                <div key={index} className="bg-white border border-blue700 p-3 rounded-2xl text-xs font-normal ml-1 mt-3">
                                    {idea}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* ideas ranked by vote */}
                <div className="bg-orange100 w-full h-full py-4 px-3 rounded-2xl mt-2 mb-10">
                    <h2 className="font-semibold text-base mb-4 ">Ideas by vote</h2>

                    {/* shadow box */}
                    <div className="flex justify-center items-center -mx-3">
                        <div className="w-full h-2 bg-orange100 drop-shadow-custom"></div>
                    </div>
                    <div className="flex-col bg-orange100  text-orange900 pb-12 max-h-[500px] overflow-y-auto scrollbar scrollbar-thumb-graybrown400  scrollbar-thumb-rounded-md scrollbar-w-[2px] w-full">
                        {/* idea 1 */}
                        <div className="w-full group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">01</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Automate repetitive tasks like generating design variations and organizing assets.</div>
                        </div>
                        {/* idea 2 */}
                        <div className="group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">02</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Life's a beach when you're hanging with Fritz and Dee, do you know what I mean?</div>
                        </div>

                        {/* test */}
                        <div className="group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">02</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Life's a beach when you're hanging with Fritz and Dee, do you know what I mean? Life's a beach when you're hanging with Fritz and Dee, do you know what I mean?</div>
                        </div>

                        {/* test */}
                        <div className="group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">02</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Life's a beach when you're hanging with Fritz and Dee, do you know what I mean? Life's a beach when you're hanging with Fritz and Dee, do you know what I mean?</div>
                        </div>

                        {/* test */}
                        <div className="group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">02</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Life's a beach when you're hanging with Fritz and Dee, do you know what I mean? Life's a beach when you're hanging with Fritz and Dee, do you know what I mean?</div>
                        </div>

                        {/* test */}
                        <div className="group flex items-center gap-x-1">
                            <h3 className="text-orange900 group-hover:text-orange500 font-semibold text-base">02</h3>
                            <div className="w-full bg-white border border-blue700 group-hover:border-orange500 active:ring-1 active:ring-orange500 p-3 rounded-2xl text-xs font-normal ml-1 mt-3 mr-2">Life's a beach when you're hanging with Fritz and Dee, do you know what I mean? Life's a beach when you're hanging with Fritz and Dee, do you know what I mean?</div>
                        </div>


                    </div>
                </div>
                {/* save to boards button */}
                <div className="flex justify-center">
                    <button className="py-4 px-6 bg-orange100  hover:text-orange500 rounded-full font-semibold text-base mb-10">
                        Save to boards
                    </button>
                </div>
            </div>

            {/* deleting category alert */}
            {showDeleteModal && (
                <div id="popup-modal" tabIndex="-1" className="fixed top-0 left-0 right-0 z-50 p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full flex items-center justify-center bg-orange900 bg-opacity-50">
                    <div className="relative w-full max-w-md max-h-full">
                        <div className="relative bg-white rounded-lg shadow">
                            <button type="button" className="absolute top-3 right-2.5 text-graybrown400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center" onClick={() => setShowDeleteModal(false)}>
                                <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
                                <span className="sr-only">Close modal</span>
                            </button>
                            <div className="p-6 text-center">
                                <svg aria-hidden="true" className="mx-auto mb-4 text-gray-400 w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <h3 className="mb-5 text-lg font-normal text-gray-500">Are you sure you want to delete this category?</h3>
                                <button onClick={confirmDeleteCategory} type="button" className="text-white bg-orange500 hover:bg-orange300 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center mr-2">
                                    Yes, I'm sure
                                </button>
                                <button onClick={() => setShowDeleteModal(false)} type="button" className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10">
                                    No, cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SavedBoard;