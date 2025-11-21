const Options = ({ question, dispatch, answer }) => {
  return (
    <div className="text-white text-2xl font-bold">
      <div className="flex flex-col gap-3 mt-5">
        {question.options.map((option, index) => {
          let bg = "bg-gray-800";

          if (answer !== null) {
            if (index === question.correctOption) {
              bg = "bg-green-500";
            } else if (index === answer) {
              bg = "bg-red-500";
            } else {
              bg = "bg-amber-400";
            }
          }

          return (
            <button
              onClick={() => dispatch({ type: "newAnswer", payload: index })}
              key={option}
              className={`${bg} rounded-3xl py-2 transition-all hover:translate-x-3 px-5 border-2 border-gray-800`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Options;
