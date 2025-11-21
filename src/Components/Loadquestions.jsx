import React from "react";
import Optins from "./Optins";

const Loadquestions = ({ question, dispatch, answer }) => {
  return (
    <div className="text-white text-2xl font-bold ">
      <h4>{question.question}</h4>
      <Optins question={question} dispatch={dispatch} answer={answer} />
    </div>
  );
};

export default Loadquestions;
