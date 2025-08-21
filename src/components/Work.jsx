import React, { useState } from 'react'
import { useScroll} from "framer-motion"
function Work() {
  let [images , setImages] = useState(

   [
      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef09178195ce0073e38f3_Refokus%20Tools-1.png",
        top: '45%',
        left: '45%',
        isActive:false,
      },
      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0accfe1b3e66bc55462_Refokus%20Tools.png",
        top: '52%',
        left: '48%',
        isActive: false,
      },
      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0acbc45cb2f4fc5c6b2_Yahoo.png",
        top: '46%',
        left: '51%',
        isActive: false,
      },
      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0ac7e7179d210dc41f0_Summon.png",
        top: '45%',
        left: '54%',
        isActive: false,
      },

      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef092455ce2cf591e52d1_Rainfall.png",
        top: '55%',
        left: "40%",
        isActive: false,
      },

      {
        url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0af108a465002975acd_Showcase%20Websites%20(1).png",
        top: '58%',
        left: '55%',
        isActive: false,
      },

   ]
  )



  const {scrollYProgress} = useScroll();
  scrollYProgress.on("change", (data)=>{

    function showImages(arr){
      setImages((prev)=>{
       return prev.map((items , index)=>{
         return arr.indexOf(index) === -1
          ? {...items , isActive:false}
          :{...items , isActive:true}
        })
      })
    }

    switch (Math.floor(data * 100)) {
      case 0:
        showImages([]);
        break;
      case 1:
        showImages([0]);
        break;
      case 2:
        showImages([0,1]);
        break;
      case 3:
        showImages([0, 1, 2]);
        break;
      case 4:
        showImages([0, 1, 2, 3]);
        break;
      case 5:
        showImages([0, 1, 2, 3, 4]);
        break;
      case 8:
        showImages([0, 1, 2, 3, 4 ,5]);
        break;
    }
  })

  return (
    <div className="w-full mt-10 ">
      <div className="relative max-w-4xl w-screen m-auto ">
        <h1  className='text-[28vw] font-medium tracking-tight select-none  leading-none text-center'>work</h1>
        <div className='absolute w-full h-full top-0'>
            {images.map((items , index)=>{
                return (
                    items.isActive &&
                    <img key={index}  className='w-60 absolute -translate-x-[50%] rounded-lg -translate-y-[50%' src={items.url} style={{top:items.top, left:items.left}} alt="" />
                )
            })}
        </div>
      </div>
    </div>
  );
}

export default Work
