import React from 'react'
import logo from '../assets/Logo.svg'
import { IoMenu } from 'react-icons/io5'
import slider from '../assets/Slider.svg'

const Header = () => {
    return (
        <div >
            <div className='bg-black w-full h-24  flex items-center justify-between '>
                <div>
                    <img src={logo} alt="" />
                </div>

                <div className='flex gap-4 items-center'>
                    <div className='bg-amber-300 w-40 p-2'>
                        Book a consultation
                    </div>
                    <p className='text-amber-50 '>En</p>
                    <p className='text-amber-50'>Ru</p>
                    <p className='text-amber-50'>+7 (212) 674-25-10</p>
                    <IoMenu className='text-amber-300 size-24' />
                </div>

            </div>
            <div className=''>
                <img  className='w-800 h-[800px]  mt-12'  src={slider} alt="" />
            </div>

        </div>
    )
}

export default Header
