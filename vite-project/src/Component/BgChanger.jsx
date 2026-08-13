import React, { useState } from "react";

const BgChanger = () => {
    const [bgChanger,setBgChanger]=useState("white")
  return (
    <div className={` min-h-screen  flex flex-col justify-center items-center  ${bgChanger}`}>
      <div className="border-2 h-30 w-150 text-center shadow-lg shadow-black rounded-2xl p-2  ">
      <h1 className="text-2xl font-bold font-sans ">Background changer</h1>
      <div className=" flex justify-center gap-5 mt-4 text-white ">
        <button className="border-2 w-70 cursor-pointer rounded-2xl shadow-lg bg-red-500  " onClick={()=>setBgChanger('bg-red-800')}>
          Red 
        </button> 
        <button className="border-2 w-70 cursor-pointer rounded-2xl shadow-lg bg-purple " onClick={()=>setBgChanger('bg-purple-500')}>
          purple 
        </button> 
        <button className="border-2 w-70 cursor-pointer rounded-2xl shadow-lg bg-green-500 " onClick={()=>setBgChanger('bg-green-500')}>
          green 
        </button> 
        <button className="border-2 w-70 cursor-pointer rounded-2xl shadow-lg bg-pink-500 " onClick={()=>setBgChanger('bg-pink-500')}>
          pink 
        </button>
        <button className="border-2 w-70 cursor-pointer rounded-2xl shadow-lg bg-blue-500 " onClick={()=>setBgChanger('bg-blue-500')}>
          blue
        </button>
      </div>
      </div>
    </div>
  );
};
export default BgChanger;
