import React from "react";
import img from "../../assets/vector1.png";
import img1 from "../../assets/Clip path group.png";

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between bg-gray-100 p-8 sm:p-8 gap-5 px-10">
      <div className="relative flex-1 min-h-[10rem] sm:min-h-[12rem] lg:min-h-[14rem] rounded-2xl bg-gradient-to-r from-[#632EE3] to-[#9F62F2] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center gap-2">
          <img className="w-28 sm:w-40 lg:w-52 h-auto" src={img} alt="" />
          <img className="w-28 sm:w-40 lg:w-52 h-auto" src={img1} alt="" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center text-center justify-center text-white px-2">
          <h1 className="text-base sm:text-lg lg:text-xl font-medium">
            In-Progress
          </h1>
          <p className="text-2xl sm:text-3xl lg:text-5xl font-bold">
            {inProgressCount}
          </p>
        </div>
      </div>
      <div className="relative flex-1 min-h-[10rem] sm:min-h-[12rem] lg:min-h-[14rem] rounded-2xl bg-gradient-to-r from-green-400 to-green-700 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center gap-2">
          <img className="w-28 sm:w-40 lg:w-52 h-auto" src={img} alt="" />
          <img className="w-28 sm:w-40 lg:w-52 h-auto" src={img1} alt="" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-2">
          <h1 className="text-base sm:text-lg lg:text-xl font-medium">
            Resolved
          </h1>
          <p className="text-2xl sm:text-3xl lg:text-5xl font-bold">
            {resolvedCount}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Banner;
