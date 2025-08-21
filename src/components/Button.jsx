import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";

function Button({title="Get started"}) {
  return (
    <div className="w-32 bg-zinc-300 py-2 px-3 rounded-full text-black flex items-center justify-between ">
      <span className="text-xs font-medium ">{title}</span>
       <IoIosArrowRoundForward  />
    </div>
  );
}

export default Button
