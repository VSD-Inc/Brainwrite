/** @format */

import React, { useState, useEffect } from "react";

const Timer = ({ endTime }) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      if (endTime) {
        const currentTime = Date.now();
        const timeLeft = Math.max(0, endTime - currentTime);
        setTimeLeft(Math.floor(timeLeft / 1000));
        if (timeLeft === 0) {
          clearInterval(timerId);
        }
      }
    }, 1000);

    return () => clearInterval(timerId);
  }, [endTime]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="">
      <h1>{formatTime(timeLeft)}</h1>
    </div>
  );
};

export default Timer;
