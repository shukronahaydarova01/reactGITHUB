import React from 'react'

const Card = ({ el }) => {
    console.log(el);
    
    return (
        <div className='border rounded-2xl overflow-hidden'>
            <img className='w-full h-[180px] object-cover' src={el.img} alt="" />

            <div className='p-4'>
                <h2 className='text-xl font-bold'>{el.title}</h2>

                <p className='text-gray-500 text-sm  mt-2'>{el.time}</p>

                <div className='flex justify-between items-center mt-6'>
                    <h3 className='font-bold'>{el.price}<span className='text-gray-500 text-sm font-normal'>/person</span></h3>
                    <button className='bg-gray-100 rounded-full px-4 py-2 text-sm'>Book now</button>
                </div>
            </div>

        </div >
    )
}

export default Card
