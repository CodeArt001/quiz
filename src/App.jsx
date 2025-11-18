import { useEffect, useReducer } from "react";

import Header from "./Header";
import Loading from "./Loading";
import Error from "./Error";
import Question from "./Question";
import Startscreen from "./Startscreen";
import Loadquestions from "./Loadquestions";

const initialState = {
  questions: [],
  status: "loading",
  index: 0,
};
function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    default:
      throw new Error("Action Unknowns");
    case "start":
      return {
        ...state,
        status: "active",
      };
  }
}
function App() {
  const [{ questions, status, index }, dispatch] = useReducer(
    reducer,
    initialState
  );
  const numberOfQuestions = questions.length;
  useEffect(function () {
    fetch("http://localhost:4000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);

  if (status === "loading") {
    return <Loading />;
  }

  if (status === "error") {
    return <Error />;
  }

  return (
    <>
      <div>
        <Header>
          {status === "ready" && (
            <Question>
              <Startscreen
                numberOfQuestions={numberOfQuestions}
                dispatch={dispatch}
              />
            </Question>
          )}
          {status === "active" && <Loadquestions question={questions[index]} />}
        </Header>
      </div>
    </>
  );
}

export default App;
