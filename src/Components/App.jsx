import { act, useEffect, useReducer } from "react";

import Header from "./Header";
import Loading from "./Loading";
import Error from "./Error";
import Question from "../Components/Question";
import Startscreen from "../Components/Startscreen";
import Loadquestions from "./Loadquestions";
import Nextbutton from "./Nextbutton";
import Progress from "./Progress";
import Finished from "./Finished";

const initialState = {
  questions: [],
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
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
    case "start":
      return {
        ...state,
        status: "active",
      };
    case "newAnswer":
      const question = state.questions.at(state.index);

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "nextQuestion":
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };
    case "finish":
      return {
        ...state,
        status: "finished",
      };
    default:
      throw new Error("Action Unknowns");
  }
}
function App() {
  const [{ questions, status, index, answer, points }, dispatch] = useReducer(
    reducer,
    initialState
  );
  const numberOfQuestions = questions.length;
  const maxPossiblePoints = questions.reduce(
    (Prev, cur) => Prev + cur.points,
    0
  );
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
          {status === "finished" && (
            <Finished points={points} maxPossiblePoints={maxPossiblePoints} />
          )}

          {status === "active" && (
            <>
              <Progress
                index={index}
                numberOfQuestion={numberOfQuestions}
                points={points}
                maxPossiblePoints={maxPossiblePoints}
                answer={answer}
              />
              <Loadquestions
                question={questions[index]}
                dispatch={dispatch}
                answer={answer}
              />
              <Nextbutton
                dispatch={dispatch}
                answer={answer}
                index={index}
                numberOfQuestions={numberOfQuestions}
              />
            </>
          )}
        </Header>
      </div>
    </>
  );
}

export default App;
