import React from 'react'
import { AiOutlineCaretLeft, AiOutlineCaretRight } from 'react-icons/ai'


const Section4 = () => {
    return (
        <div className='p-20'>
            <h1 className='text-6xl ml-5 '>Your Journey, Your Way</h1>
                <p className='text-3xl ml-5 text-gray-600 mt-6 '>Discover the World's Treasures with Travila</p>
                <div className='flex gap-4 ml-300 mb-400  '>
                    <div className='bg-mauve-500 rounded-2xl p-1.5 w-7 items-center'>
                        <AiOutlineCaretLeft />
                    </div>
                    <div className='bg-mauve-500 rounded-2xl p-1.5 w-7 items-center'>
                        <AiOutlineCaretRight />
                    </div>

                </div>
           
        </div>
    )
}

export default Section4
