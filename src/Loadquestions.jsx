import React from "react";

const Loadquestions = ({ question }) => {
  return (
    <div className="text-white text-2xl font-bold">
      <h4>{question.question}</h4>
      <div className="flex flex-col gap-3 mt-5 ">
        {question.options.map((option) => (
          <button
            key={option}
            className="bg-gray-700 rounded-3xl py-2 transition-all hover:translate-x-3 "
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Loadquestions;
