import React from "react";

const Finished = ({ maxPossiblePoints, points, dispatch }) => {
  const percentage = (points / maxPossiblePoints) * 100;
  return (
    <div>
      <div className="rounded-2xl px-5 py-2 bg-blue-400">
        <p>
          you scored <strong>{points} </strong> out of {maxPossiblePoints} (
          {Math.ceil(percentage)})
        </p>
      </div>
      <button
        onClick={() => dispatch({ type: "restart" })}
        className="bg-gray-800 rounded-2xl px-3 py-2 w-20 text-center mt-5 right-6 cursor-pointer ml-auto border-2 border-gray-600"
      >
        Restart
      </button>
    </div>
  );
};

export default Finished;
