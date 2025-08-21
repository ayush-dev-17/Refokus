import React from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import Button from './Button';

function Product({val , mover , index}) {
  return (
    <div className="w-full  py-20 text-white h-[18rem] ">

      <div onMouseEnter={()=>mover(index)} className="max-w-4xl mx-auto flex items-center justify-between">
        <h1 className="font-medium text-5xl  capitalize">{val.title}</h1>
        <div className=" w-1/3">
          <p className="mb-8 text-md tracking-tight leading-5">
            {val.description}
          </p>

          <div className="flex gap-5 items-center">
            {val.live && <Button title={"Live website"} />}
            {val.case && <Button title={"Case Study"} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product
