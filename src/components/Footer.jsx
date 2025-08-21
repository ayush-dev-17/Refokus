import React from 'react'

function Footer() {
  return (
    <div className="w-full">
      <div className="max-w-4xl  py-10 flex gap-20 mx-auto">
        <div className="w-1/2 ">
          <h1 className="text-[9rem] font-semibold leading-none tracking-tight">
            refokus.
          </h1>
        </div>
        <div className="w-1/2 flex gap-6">
          <div className="w-1/3 ">
            <h4 className="mb-10 text-zinc-500 capitalize">socials</h4>
            {["linkedin", "twitter (x?)", "instagram"].map((items, index) => (
              <a key={index} className="text-zinc-600 block mt-2 capitalize">
                {items}
              </a>
            ))}
          </div>

          <div className="w-1/3 ">
            <h4 className="mb-10 text-zinc-500 capitalize">socials</h4>
            {["linkedin", "twitter (x?)", "instagram"].map((items, index) => (
              <a key={index} className="text-zinc-600 block mt-2 capitalize">
                {items}
              </a>
            ))}
          </div>

          <div className="w-4/5  flex flex-col items-end  ">
            <p className="w-full tracking-tighter leading-5 text-right">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ea
              itaque maiores vero laboriosam?
            </p>
            <img
              src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
              alt=""
              className="w-24 px-4 py-1 mt-8 bg-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer
