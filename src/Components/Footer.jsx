import React, { Children } from "react";

const Footer = ({ children }) => {
  return (
    <footer className="bg-gray-800 text-white text-center p-4 mt-10 rounded-lg">
      {Children}
    </footer>
  );
};

export default Footer;
