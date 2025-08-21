import React from 'react'
import Card from './Card'

function Cards() {
  return (
    <div className='w-full '>
      <div className='max-w-4xl m-auto py-20 flex gap-2'>
        <Card  width={"w-2/5"} start={false} para={true}/>
        <Card width={"w-3/5"} start={true} para={false} hover="true" />
      </div>
    </div>
  )
}

export default Cards
