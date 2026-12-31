import React from 'react'

const Card = ({el}) => {
    if(!el){
        return null
    }
  return (
    <div className=' border w-90 p-6  rounded-2xl mt-5'>
         <p className='text-3xl font-bold'>{el.title}</p>
         <img src={el?.img} alt={el?.title} className='w-full h-50 object-cover' />

      <p>{el?.category}</p>
      <p>{el?.duration}</p>
      <p>{el?.date}</p>

      <div className='flex gap-8'>
        <p className='font-bold'>{el?.price}/Person</p>
        <button className='bg-[#177BA5] rounded-2xl w-30 text-white p-1'>
          Book Now
        </button>
      </div>
      
    </div>
  )
}

export default Card
