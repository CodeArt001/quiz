import React from "react";

const Startscreen = ({ numberOfQuestions, dispatch }) => {
  return (
    <div className="text-white font-medium flex flex-col items-center justify-center">
      <h2 className="text-4xl font-extrabold">Welcome To The React Quiz</h2>
      <h3 className="my-3 text-2xl">
        {numberOfQuestions} questions to test your React mastery
      </h3>
      <button
        className="bg-gray-500 rounded-2xl px-4 py-2 mt-4"
        onClick={() => dispatch({ type: "start" })}
      >
        Let&apos;s Start!
      </button>
    </div>
  );
};

export default Startscreen;
