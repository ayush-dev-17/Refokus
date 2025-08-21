import React, { useState } from 'react'
import Product from './Product'
import {motion}  from "framer-motion"
import arqitel from "../assets/arqitel-D3jJRwFT.mp4";
import rainfall from "../assets/rainfall-BZC7HG1T.mp4";
import yir from "../assets/yir.mp4";
import ttr from "../assets/ttr.mp4";
import yahoo from "../assets/yahoo-D7WzLbum.mp4";




function Products() {


    var products = [
      {
        title: "arquitel",
        description:
          "Silver rivers sparkled in daylight, as wildflowers swayed and spoke softly of journeys only hearts could follow.",
        live: true,
        case: false,
      },

      {
        title: "TTR",
        description:
          "Rolling waves kissed the shore, while gulls soared high above secrets hidden in the ocean’s deep embrace.",
        live: true,
        case: false,
      },

      {
        title: "YTR 2022",
        description:
          "Shadows danced on cobblestones, while lanterns flickered faintly, telling tales of love and loss through the silent night",
        live: true,
        case: true,
      },

      {
        title: "Yahoo",
        description:
          "Morning sun warmed the valley, while drifting clouds moved lazily over dreams not yet brought to life.",
        live: true,
        case: true,
      },

      {
        title: "Rainfall",
        description:
          "Golden light spilled across hills, as gentle breezes sang quietly about adventures waiting beyond the horizon’s reach.",
        live: true,
        case: false,
      },

      {
        title: "Jordan",
        description:
          "Bright skies greeted travelers, while soft winds carried whispers of distant lands and stories yet untold",
        live: true,
        case: false,
      },
    ];

    const [pos , setPos] = useState(0);
    const mover = (val)=>{
      setPos(val*18);
    }

  return (
    <div className="mt-32 relative">
      {products.map((items, index) => {
        return <Product key={index} val={items} mover={mover} index={index} />;
      })}

      <div className="h-full top-0 w-full absolute pointer-events-none">
        <motion.div
          initial={{ y: pos, x: "-50%" }}
          animate={{ y: pos + `rem` }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
          className="window w-[20rem] h-[18rem] left-[45%] absolute  overflow-hidden"
        >
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full left-[47%] "
          >
            <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={arqitel}></video>
          </motion.div>
          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full left-[47%] "
          >
             <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={rainfall}></video>
          </motion.div>

          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full  left-[47%] "
          >
             <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={ttr}></video>
          </motion.div>

          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full  left-[47%] "
          >

             <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={yir}></video>
          </motion.div>



          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full left-[47%] "
          >
             <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={yahoo}></video>
          </motion.div>


          <motion.div
            animate={{ y: -pos + "rem" }}
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
            className="w-full h-full left-[47%] "
          >
             <video autoPlay loop muted className='h-full w-full object-fit absolute rounded-3xl' src={arqitel}></video>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Products

