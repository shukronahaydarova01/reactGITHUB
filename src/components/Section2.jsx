import React from 'react'
import { AiFillAudio } from 'react-icons/ai'

const Section2 = () => {
    return (
        <div className='border-2 flex rounded-2xl m-7 p-2.5 '>
            <div className=' flex  gap-2 items-center'>
                <AiFillAudio className='text-2xl' />
                <input className='text-2xl' type="text" placeholder='What are you looking for?' />
            </div>

            <div className='flex gap-2.5 items-center ml-auto'>

                <div className='bg-gray-600  rounded-2xl w-15 p-1.5 justify-center items-center  '>
                    <p className='text-amber-100'>Tours</p>
                </div>

                <div className='flex gap-5'>
                    <p>Hotels</p>
                    <p>Tickets</p>
                    <p>Rental</p>
                    <p>Activities</p>
                </div>

            </div>

        </div>


    )
}

export default Section2
