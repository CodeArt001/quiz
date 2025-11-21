import React from "react";

const Nextbutton = ({ dispatch, answer, index, numberOfQuestions }) => {
  if (answer === null) return null;
  if (index < numberOfQuestions - 1)
    return (
      <div
        onClick={() => dispatch({ type: "nextQuestion" })}
        className="bg-gray-800 rounded-2xl px-3 py-2 w-20 text-center mt-5 right-6 cursor-pointer ml-auto border-2 border-gray-600"
      >
        Next
      </div>
    );
  if (index === numberOfQuestions - 1)
    return (
      <div
        onClick={() => dispatch({ type: "finish" })}
        className="bg-gray-800 rounded-2xl px-3 py-2 w-20 text-center mt-5 right-6 cursor-pointer ml-auto border-2 border-gray-600"
      >
        Finish
      </div>
    );
};

export default Nextbutton;
