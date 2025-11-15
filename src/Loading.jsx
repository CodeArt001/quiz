import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-row items-center justify-center gap-2 min-h-screen">
      <p className="text-lg font-medium text-black mb-4">Loading Questions</p>
      <div className="flex gap-2 justify-center items-center">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        <div
          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></div>
        <div
          className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></div>
      </div>
    </div>
  );
};

export default Loading;
