import React from "react";

const Finished = ({ maxPossiblePoints, points }) => {
  const percentage = (points / maxPossiblePoints) * 100;
  return (
    <div className="rounded-2xl px-5 py-2 bg-blue-400">
      <p>
        you scored <strong>{points} </strong> out of {maxPossiblePoints} (
        {Math.ceil(percentage)})
      </p>
    </div>
  );
};

export default Finished;
