import React, { useEffect } from "react";

const Timer = ({ dispatch, secondsRemaining }) => {
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "tick" });
      }, 1000);
      return () => clearInterval(id);
    },
    [dispatch]
  );

  return (
    <div className="bg-gray-800 rounded-2xl    px-3 py-2 w-20 text-center mt-5  cursor-pointer  border-2 border-gray-600">
      {mins < 10 && "0"} {mins}: {secs < 10 && "0"} {secs}
    </div>
  );
};

export default Timer;
