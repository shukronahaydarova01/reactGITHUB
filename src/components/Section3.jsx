import React from 'react'
import { AiOutlineLeft, AiOutlineLineHeight } from 'react-icons/ai'

const Section3 = () => {
    return (
        <div className='flex gap-150 p-10'>
            <div className='flex gap-2.5 '>
                <div className='bg-gray-600 rounded-xl flex items-center gap-1.5 w-30  justify-center '>
                    <p className='text-amber-50 '>Categories</p>
                    <AiOutlineLeft className='text-amber-50' />
                </div>
                <div className='bg-gray-600 rounded-2xl flex items-center gap-1.5 w-30 p-1.5 justify-center'>
                    <p className='text-amber-50'>Duration</p>
                    <AiOutlineLeft className='text-amber-50' />
                </div>
                <div className='bg-gray-600 rounded-2xl flex items-center gap-1.5 w-30 p-1.5 justify-center'>
                    <p className='text-amber-50'>Review / Rating</p>
                    <AiOutlineLeft className='text-amber-50' />
                </div>
                <div className='bg-gray-600 rounded-2xl flex items-center gap-1.5 w-30 p-1.5 justify-center'>
                    <p className='text-amber-50'>Price range </p>
                    <AiOutlineLeft className='text-amber-50' />
                </div>
                <div className='bg-gray-600 rounded-2xl flex items-center gap-1.5 w-30 p-1.5 justify-center'>
                    <p className='text-amber-50'>Language</p>
                    <AiOutlineLeft className='text-amber-50' />
                </div>

            </div>

            <div className='flex gap-3 items-center rounded-2xl border-2 p-1.5'>
                <p>Sort from High to Low</p>
                <AiOutlineLineHeight />
            </div>
        </div>
    )
}

export default Section3
