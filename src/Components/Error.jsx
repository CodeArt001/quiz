import React from "react";

const Error = () => {
  return (
    <div className="flex  justify-center items-center gap-3 bg-gray-600 rounded-2xl">
      <div className="flex font-medium px-10 text-gray-800 text-2xl py-2">
        <span>💥</span> <p>There was an error</p>
      </div>
    </div>
  );
};

export default Error;
