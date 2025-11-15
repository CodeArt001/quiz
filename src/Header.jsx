import Reacts from "../src/assets/react.svg";

const Header = ({ children }) => {
  return (
    <div className="bg-gray-700 h-screen flex-col   ">
      <div className="flex items-center gap-3 py-10  ">
        <img src={Reacts} alt="react logo" className="size-30" />
        <p className="text-6xl text-gray-400">THE REACT QUIZ</p>
      </div>
      <div className="flex-1 flex items-start justify-center pt-12">
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Header;
