import React from 'react'
import Button from './Button';

function Navbar() {
  return (
    <div className="max-w-4xl mx-auto  py-6 font-['satoshi'] border-b-[1px] border-zinc-600 bg-zinc-900 flex justify-between items-center">
      <div className="nLeft flex items-center">
        <img
          className="mr-12 h-5"
          src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
          alt="logo"
        />

        <div className="links flex gap-10 ml-20">
          {["Home", "Work", "Culture", "", "News"].map((elem, index) =>
            elem.length === 0 ? (
              <span key={index} className="w-[2px] h-6 bg-zinc-700"></span>
            ) : (
              <a key={index}
                className="text-sm flex items-center gap-1 font-regular"
                href="#"
              >
                {index === 1 && (
                  <span
                    style={{ boxShadow: "0  0   0.45em #00FF19" }}
                    className="inline-block h-1 w-1 rounded-full  bg-green-500"
                  >
                    {" "}
                  </span>
                )}
                {elem}
              </a>
            )
          )}
        </div>
      </div>

      <Button />
    </div>
  );
}

export default Navbar
