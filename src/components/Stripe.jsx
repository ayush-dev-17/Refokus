import React from 'react'

function Stripe({val}) {
  return (
    <div className="w-[16.66%]  px-6 py-5 flex items-center justify-between  border-t-[1px] border-b-[1px] border-r-[1px] border-zinc-600">
      <img className='w-25' src={val.url} alt="" />
      <span className='font-semibold'>{val.number}</span>
    </div>
  );
}

export default Stripe
