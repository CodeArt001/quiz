import React from "react";

const Progress = ({
  index,
  numberOfQuestion,
  points,
  maxPossiblePoints,

  answer,
}) => {
  return (
    <section>
      <progress
        max={numberOfQuestion}
        value={index + Number(answer !== null)}
      />
      <header className="text-white font-bold mb-3 flex justify-between">
        <p>
          Question <strong>{index + 1}</strong> /{numberOfQuestion}
        </p>
        <p>
          <strong> {points}</strong> / {maxPossiblePoints}
        </p>
      </header>
    </section>
  );
};

export default Progress;
