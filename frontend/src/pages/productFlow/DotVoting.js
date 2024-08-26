/** @format */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Stage, Layer, Group, Rect, Text, Image, Line } from "react-konva";
import { useDispatch } from "react-redux";
import { checkUserAuth } from "../../actions/auth.js";
import { useNavigate } from "react-router-dom";
import * as routes from "../../constants/routeNames.js";
import "./MainFlow.css";
const DotVoting = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("profile")));
  const [allIdeas, setAllIdeas] = useState([
    [
      { text: "idea a 0", liked: false, id: 1 },
      { text: "idea a 1", liked: false, id: 2 },
      { text: "idea a 2", liked: false, id: 3 },
      { text: "idea a 3", liked: false, id: 4 },
      { text: "idea a 4", liked: false, id: 5 },
    ],
    [
      {
        text: "This is idea b 0, dude, what if we like, used AI, or something, in our product, man???? ",
        liked: false,
        id: 6,
      },
      { text: "idea b 1", liked: false, id: 7 },
    ],
    [{ text: "idea c 0", liked: false, id: 8 }],
    [{ text: "idea d 0", liked: false, id: 9 }],
    [{ text: "idea e 0", liked: false, id: 10 }],
    [
      { text: "idea f 0", liked: false, id: 11 },
      { text: "idea f 1", liked: false, id: 12 },
      { text: "idea f 2", liked: false, id: 13 },
      { text: "idea f 3", liked: false, id: 14 },
      { text: "idea f 4", liked: false, id: 15 },
      { text: "idea f 5", liked: false, id: 16 },
      { text: "idea f 6", liked: false, id: 17 },
      { text: "idea f 7", liked: false, id: 18 },
      { text: "idea f 8", liked: false, id: 19 },
    ],
    [{ text: "idea g 0", liked: false, id: 20 }],
    [{ text: "idea h 0", liked: false, id: 21 }],
    [{ text: "idea i 0", liked: false, id: 22 }],
    [{ text: "idea j 0", liked: false, id: 23 }],
    [{ text: "idea k 0", liked: false, id: 24 }],
    [{ text: "idea l 0", liked: false, id: 25 }],
    [
      { text: "idea m 0", liked: false, id: 26 },
      { text: "idea m 1", liked: false, id: 27 },
      { text: "idea m 2", liked: false, id: 28 },
      { text: "idea m 3", liked: false, id: 29 },
      { text: "idea m 4", liked: false, id: 30 },
      { text: "idea m 5", liked: false, id: 31 },
    ],
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const ideasPerPage = 5;
  const [ideas, setIdeas] = useState(allIdeas.slice(0, ideasPerPage));
  const updateIdeas = useCallback(
    (index) => {
      const flatIdeas = allIdeas;
      const startIndex = index * ideasPerPage;
      const endIndex = startIndex + ideasPerPage;
      setIdeas(flatIdeas.slice(startIndex, endIndex));
    },
    [allIdeas]
  );

  const next = useCallback(() => {
    if ((currentIndex + 1) * ideasPerPage < allIdeas.length) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
      updateIdeas(currentIndex + 1);
    }
  }, [allIdeas, currentIndex, updateIdeas]);

  const previous = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
      updateIdeas(currentIndex - 1);
    }
  }, [currentIndex, updateIdeas]);

  useEffect(() => {
    updateIdeas(currentIndex);
  }, [updateIdeas, currentIndex]);
  useEffect(() => {
    updateIdeas(currentIndex);
  }, []);

  const [remainingLikes, setRemainingLikes] = useState(10);
  useEffect(() => {
    console.log(remainingLikes, " likes remaining.");
  }, [remainingLikes]);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 150, y: 200 });
  const stageRef = useRef(null);

  // useEffect(() => {
  //   if (!user) {
  //     navigate(routes.login);
  //   } else {
  //     checkAuthStatus();
  //   }
  // }, []);

  // const checkAuthStatus = async () => {
  //   const authenticated = await dispatch(checkUserAuth(user, navigate));
  //   if (!authenticated) {
  //     navigate(routes.login);
  //   }
  // };

  useEffect(() => {
    const handleGestureStart = (e) => {
      e.preventDefault();
      let startX = e.pageX - position.x;
      let startY = e.pageY - position.y;
      let gestureStartRotation = 0; // Assuming you have a rotation state
      let gestureStartScale = scale;
    };

    const handleGestureChange = (e) => {
      e.preventDefault();
      let startX = e.pageX - position.x;
      let startY = e.pageY - position.y;
      let gestureStartRotation = 0; // Assuming you have a rotation state
      let gestureStartScale = scale;

      // Inverted Pinch-to-Zoom
      const invertedScale = gestureStartScale / e.scale;
      setScale(invertedScale);

      const newPos = {
        x: e.pageX - startX,
        y: e.pageY - startY,
      };
      setPosition(newPos);
    };

    const handleGestureEnd = (e) => {
      e.preventDefault();
    };

    window.addEventListener("gesturestart", handleGestureStart);
    window.addEventListener("gesturechange", handleGestureChange);
    window.addEventListener("gestureend", handleGestureEnd);

    return () => {
      // Cleanup event listeners on component unmount
      window.removeEventListener("gesturestart", handleGestureStart);
      window.removeEventListener("gesturechange", handleGestureChange);
      window.removeEventListener("gestureend", handleGestureEnd);
    };
  }, [scale, position]); // Dependencies to ensure correct state values

  const PAN_LIMIT_X = 300; // Maximum X boundary
  const PAN_LIMIT_Y = 300; // Maximum Y boundary
  const MIN_SCALE = 0.3;
  const MAX_SCALE = 2;
  const handleWheel = (e) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    const scaleBy = 1.07;

    if (e.evt.ctrlKey) {
      // Handle zoom
      const oldScale = stage.scaleX();
      const pointer = stage.getPointerPosition();
      const mousePointTo = {
        x: pointer.x / oldScale - stage.x() / oldScale,
        y: pointer.y / oldScale - stage.y() / oldScale,
      };

      let newScale = e.evt.deltaY > 0 ? oldScale / scaleBy : oldScale * scaleBy;

      // Enforce zoom limits
      newScale = Math.max(MIN_SCALE, Math.min(newScale, MAX_SCALE));

      setScale(newScale);
      setPosition({
        x: -(mousePointTo.x - pointer.x / newScale) * newScale,
        y: -(mousePointTo.y - pointer.y / newScale) * newScale,
      });
    } else {
      // Handle panning

      setPosition({
        x: position.x - e.evt.deltaX,
        y: position.y - e.evt.deltaY,
      });
    }
  };
  const [emptyHeartImage, setEmptyHeartImage] = useState(null);
  const [fullHeartImage, setFullHeartImage] = useState(null);

  const [arrowL, setArrowL] = useState(null);
  const [arrowStraight, setArrowStraight] = useState(null);
  const [arrowBetween, setArrowBetween] = useState(null);
  const handleKeyDown = (e) => {
    if (e.key === "r" || e.key === "R") {
      setPosition({ x: 150, y: 200 });
      setScale(1); // Optionally reset scale as well
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); // Empty dependency array to run this effect only once on mount

  useEffect(() => {
    const img2 = new window.Image();
    img2.src =
      "https://brainwrite-assets.s3.amazonaws.com/desktop-vote-arrow-L.svg";
    img2.onload = () => {
      setArrowL(img2);
    };

    const img3 = new window.Image();
    img3.src =
      "https://brainwrite-assets.s3.amazonaws.com/desktop-vote-arrow-straight.svg";
    img3.onload = () => {
      setArrowStraight(img3);
    };

    const img4 = new window.Image();
    img4.src =
      "https://brainwrite-assets.s3.amazonaws.com/desktop-vote-arrow-between.svg";
    img4.onload = () => {
      setArrowBetween(img4);
    };
    const img1 = new window.Image();
    img1.src =
      "https://brainwrite-assets.s3.amazonaws.com/empty-heart-image.svg";
    img1.onload = () => {
      setEmptyHeartImage(img1);
    };

    const img5 = new window.Image();
    img5.src =
      "https://brainwrite-assets.s3.amazonaws.com/full-heart-image.svg";
    img5.onload = () => {
      setFullHeartImage(img5);
    };
  }, []);

  const NODE_WIDTH = 296;
  const NODE_HEIGHT = 112;
  const SOLO_NODES_PER_ROW = 4;
  const CHILD_NODES_PER_ROW = 3;
  const ROW_SPACING = 166;
  const ARROW_L_WIDTH = 56;
  const ARROW_L_HEIGHT = 56;
  const ARROW_STRAIGHT_WIDTH = 32;
  const ARROW_STRAIGHT_HEIGHT = 10;
  const ARROW_BETWEEN_WIDTH = 47;
  const ARROW_BETWEEN_HEIGHT = 132;
  const L_ARROW_TOP_SPACE = 10;
  const CHILD_OFFSET = 200;
  const BETWEEN_ARROW_DISTANCE = 10;
  const WHITE_PART_WIDTH = 56;
  const X_GAP = 10;
  const MANUAL_SWAP_VALUE = 126;
  //Definitely a better way to do this, but when we render rows of child nodes,
  //we switch off their starting possition, even rows should start on the right,
  //for chain-like appearance.
  //MANUAL_SWAP_VALUE is used to adjust the offset, because I couldn't figure out
  //Which constant to multiply to adjust it myself.
  //Looking at that number, it doesn't seem to correspond to anything really.
  const handleHeartClick = useCallback(
    (idea) => {
      if (!idea.liked && remainingLikes <= 0) {
        // Prevent liking if there are no remaining likes
        console.log("No remaining likes.");
        return;
      }

      console.log("handleHeartClick called on ", idea.text);
      const id = idea.id;

      setRemainingLikes((prevRemainingLikes) => {
        const newRemainingLikes = !idea.liked
          ? prevRemainingLikes - 1
          : prevRemainingLikes + 1;
        console.log(newRemainingLikes, " likes remaining.");
        return newRemainingLikes;
      });

      setIdeas((prevIdeas) =>
        prevIdeas.map((category) =>
          category.map((idea) =>
            idea.id === id ? { ...idea, liked: !idea.liked } : idea
          )
        )
      );
      setAllIdeas((prevIdeas) =>
        prevIdeas.map((category) =>
          category.map((idea) =>
            idea.id === id ? { ...idea, liked: !idea.liked } : idea
          )
        )
      );
    },
    [remainingLikes]
  );

  const renderIdea = (idea, x, y) => {
    // const handleHeartClick = () => {
    //   console.log(`Heart clicked on idea: ${idea.text}`);
    //   idea.liked = !idea.liked;
    // };

    return (
      <Group key={`${x}-${y}`} x={x} y={y}>
        <Rect
          width={(NODE_WIDTH / 3) * 2}
          height={NODE_HEIGHT}
          fill="#EBFFF8"
          strokeWidth={2}
          cornerRadius={[10, 0, 0, 10]}
          shadowBlur={4}
          shadowColor="black"
          shadowOffsetX={0}
          shadowOffsetY={1}
          shadowOpacity={0.2}
        />
        <Rect
          x={NODE_WIDTH - WHITE_PART_WIDTH * 2}
          width={WHITE_PART_WIDTH}
          height={NODE_HEIGHT}
          fill="white"
          strokeWidth={2}
          cornerRadius={[0, 10, 10, 0]}
          shadowBlur={4}
          shadowColor="black"
          shadowOffsetX={0}
          shadowOffsetY={1}
          shadowOpacity={0.2}
        />
        <Image
          x={NODE_WIDTH - WHITE_PART_WIDTH * 1.5 - 16 / 2}
          y={NODE_HEIGHT / 2 - 16 / 2}
          width={16}
          height={16}
          image={idea.liked ? fullHeartImage : emptyHeartImage}
          onClick={() => handleHeartClick(idea)} // Use the callback
          // className="cursor-pointer" // Apply the CSS class
          onMouseEnter={(e) => {
            // style stage container:
            const container = e.target.getStage().container();
            container.style.cursor =
              remainingLikes > 0 || idea.liked ? "pointer" : "not-allowed";
          }}
          onMouseLeave={(e) => {
            const container = e.target.getStage().container();
            container.style.cursor = "default";
          }}
        />
        <Text
          text={idea.text}
          width={120}
          height={80}
          x={10}
          y={10}
          fontSize={14}
          wrap="word"
          align="center"
          verticalAlign="middle"
        />
      </Group>
    );
  };

  //Iterate through each chain in ideas,
  //If we have a chain with more than one, treat the first element as the parent node
  //and the rest as children. Render the parent in its own row, and then the children on the subsequent rows
  //With 3 children per row, max. Parent nodes will always have a row to themselves.
  //We render solo ideas in their own rows, and we can put multiple in one row, if we have
  //Multiple solo ideas in a row. Maximum of four per row, and then we go to the next row.

  //We also have an L-shaped arrow point from the bottom of a parent, to its first child.
  //Between rows of children, we have the between arrow, which is shaped like a C.
  //It should start on the left for each chain, and for each row of children,
  //it should alternate being flipped and on the right.
  //Lastly, we hae straight arrows in between two child nodes in the same row.
  //These should have scaleX=1 when isFlipped, and -1 otherwise.
  const renderChains = () => {
    if (ideas.length > 0) {
      console.log("Ideas: ", ideas);
      let x = 0;
      let y = 0;
      let soloCounter = 0;
      const elements = [];
      let lastChainRendered = false; // Track if the last thing rendered was a chain

      ideas.forEach((chain) => {
        let isFlipped = true; // Start with the arrow on the right side

        if (chain.length === 1) {
          // If the last chain rendered was not a solo node, add spacing
          if (lastChainRendered) {
            x = 0;
            y += ROW_SPACING;
            lastChainRendered = false; // Reset the flag
          }

          if (soloCounter >= SOLO_NODES_PER_ROW) {
            x = 0;
            y += ROW_SPACING;
            soloCounter = 0;
          }
          elements.push(renderIdea(chain[0], x, y));
          x += NODE_WIDTH + X_GAP;
          soloCounter++;
        } else {
          if (x !== 0) {
            x = 0;
            y += ROW_SPACING;
          }
          elements.push(renderIdea(chain[0], x, y));

          if (chain.length > 1) {
            //render line 1 here
            elements.push(
              <Line
                key={`line2-${x}-${y}`}
                points={[
                  0,
                  y - NODE_HEIGHT / 2 + (ROW_SPACING - 110) / 2 + 2,
                  (NODE_WIDTH + X_GAP) * 4 - 65,
                  y - NODE_HEIGHT / 2 + (ROW_SPACING - 110) / 2 + 2,
                ]} // Define the points for the second line
                stroke="#ABA5A1"
                strokeWidth={1} // Set line width
              />
            );
            elements.push(
              <Image
                key={`arrowL-${x}-${y}`}
                x={x + (NODE_WIDTH / 5) * 2 + 10}
                y={y + NODE_HEIGHT + L_ARROW_TOP_SPACE}
                width={ARROW_L_WIDTH}
                height={ARROW_L_HEIGHT}
                image={arrowL}
              />
            );
          }

          y += ROW_SPACING;
          x = CHILD_OFFSET;
          const CHAIN_WIDTH =
            CHILD_NODES_PER_ROW * NODE_WIDTH + MANUAL_SWAP_VALUE;
          chain.slice(1).forEach((child, index) => {
            if (index % CHILD_NODES_PER_ROW === 0 && index !== 0) {
              x = !isFlipped ? CHILD_OFFSET : CHAIN_WIDTH - CHILD_OFFSET;
              y += ROW_SPACING;

              elements.push(
                <Image
                  key={`arrowBetween-${x}-${y}`}
                  x={
                    isFlipped
                      ? 0.8 * CHILD_OFFSET +
                        3 * NODE_WIDTH +
                        BETWEEN_ARROW_DISTANCE +
                        2
                      : CHILD_OFFSET - BETWEEN_ARROW_DISTANCE
                  } // Alternate side
                  y={y - ARROW_BETWEEN_HEIGHT / 2}
                  width={ARROW_BETWEEN_WIDTH}
                  height={ARROW_BETWEEN_HEIGHT}
                  image={arrowBetween}
                  scaleX={isFlipped ? 1 : -1} // Flip the arrow horizontally
                />
              );

              isFlipped = !isFlipped; // Toggle the flip state for the next row
            }

            elements.push(
              renderIdea(
                child,
                isFlipped
                  ? x + (NODE_WIDTH + X_GAP) * (index % CHILD_NODES_PER_ROW)
                  : x - (NODE_WIDTH + X_GAP) * (index % CHILD_NODES_PER_ROW),
                y
              )
            );

            // Add the straight arrow between child nodes in the same row
            if (
              (index + 1) % CHILD_NODES_PER_ROW !== 0 &&
              index < chain.length - 2
            ) {
              elements.push(
                <Image
                  key={`arrowStraight-${x}-${y}-${index}`}
                  x={
                    isFlipped
                      ? CHILD_OFFSET +
                        (NODE_WIDTH + X_GAP) * (index % CHILD_NODES_PER_ROW) +
                        NODE_WIDTH -
                        40
                      : x -
                        NODE_WIDTH -
                        (NODE_WIDTH + X_GAP) * (index % CHILD_NODES_PER_ROW) +
                        NODE_WIDTH -
                        20
                  }
                  y={y + NODE_HEIGHT / 2 - ARROW_STRAIGHT_HEIGHT / 2}
                  width={ARROW_STRAIGHT_WIDTH}
                  height={ARROW_STRAIGHT_HEIGHT}
                  image={arrowStraight}
                  scaleX={isFlipped ? 1 : -1} // Flip the arrow horizontally if needed
                />
              );
            }
          });

          // Mark that we just rendered a chain
          lastChainRendered = true;
          //render line 2 here
          elements.push(
            <Line
              key={`line2-${x}-${y}`}
              points={[
                0,
                y + NODE_HEIGHT + (ROW_SPACING - 110) / 2,
                (NODE_WIDTH + X_GAP) * 4 - 65,
                y + NODE_HEIGHT + (ROW_SPACING - 110) / 2,
              ]} // Define the points for the second line
              stroke="#ABA5A1"
              strokeWidth={1} // Set line width
            />
          );
        }
      });
      return elements;
    } else {
      return [];
    }
  };
  const BG_SIZE = 20000;
  return (
    <div className="relative">
      <header className="absolute top-10 left-0 w-full z-10 font-poppins">
        <div className="h-[56px] mt-16 flex items-center px-4 flex-row align-middle justify-center gap-2">
          {/* Left Div */}
          <div className="px-4 h-full bg-white shadow-sm border-graybrown400 border-[1px] rounded-xl flex-row flex items-center gap-2">
            <img
              className="h-4 w-4"
              alt=""
              src="https://brainwrite-assets.s3.amazonaws.com/full-heart-image.svg"
            />
            {remainingLikes} Votes Remaining
          </div>

          {/* Right Div */}
          <div className="px-2 h-full bg-white shadow-sm border-graybrown400 border-[1px] rounded-xl items-center flex-row align-middle justify-center flex gap-2">
            <div
              className="bg-gray-500 hover:bg-black h-[80%] w-[40px] rounded-xl cursor-pointer"
              onClick={previous}
            ></div>
            <div
              className="bg-red-500 hover:bg-red-950 h-[80%] w-[40px] rounded-xl cursor-pointer"
              onClick={next}
            ></div>
          </div>
        </div>
      </header>
      <Stage
        ref={stageRef}
        width={window.innerWidth}
        height={window.innerHeight}
        scaleX={scale}
        scaleY={scale}
        x={position.x}
        y={position.y}
        draggable
        onWheel={handleWheel}
      >
        <Layer>
          {/* Background Rect */}
          <Rect
            x={-BG_SIZE} // adjust to cover the entire canvas
            y={-BG_SIZE} // adjust to cover the entire canvas
            width={2 * BG_SIZE} // cover the entire view with buffer
            height={2 * BG_SIZE} // cover the entire view with buffer
            fill="#F6F4F3"
          />
          {renderChains()}
        </Layer>
      </Stage>
    </div>
  );
};

export default DotVoting;
