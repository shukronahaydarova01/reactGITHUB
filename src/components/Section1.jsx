import React from 'react'
import logo from '../assets/logo.svg fill.svg'
import { PiAnchorSimpleBold } from 'react-icons/pi'
import { SiSimilarweb } from 'react-icons/si'
import { SlArrowDown } from 'react-icons/sl'
import { TiAdjustBrightness, TiThSmallOutline } from 'react-icons/ti'

const Section1 = () => {
    return (
        <div className='flex gap-5 mt-5 justify-evenly items-center p-10'>
            <img src={logo} alt="" />
            <div className='flex gap-5'>
                <p className='text-black text-3xl'>Home</p>
                <PiAnchorSimpleBold className='text-black text-3xl' />
                <p className='text-black text-3xl'>Tours</p>
                <PiAnchorSimpleBold className='text-black text-3xl' />
                <p className='text-black text-3xl'>Destinations</p>
                <PiAnchorSimpleBold className='text-black text-3xl' />
                <p className='text-black text-3xl'>Activities</p>
                <PiAnchorSimpleBold className='text-black text-3xl'/>
                <p className='text-black text-3xl'>Hotel</p>
                <PiAnchorSimpleBold className='text-black text-3xl' />
                
                
            </div>

            <div  className='flex gap-4 items-center'>
                <div className='flex gap-1 items-center'>
                    <SiSimilarweb />
                    <p>EN</p>
                    <SlArrowDown />
                </div>

                <div className='flex gap-0.5 items-center'>
                    <p>USD</p>
                    <SlArrowDown />
                </div>

                <div className='flex gap-1.5 items-center'>
                    <div className='bg-gray-400 rounded-4xl p-1.5 h-3px w-7'>
                        <TiAdjustBrightness />
                    </div>

                    <div className='border rounded-2xl p-2 flex'>
                        <p>Signin</p>
                    </div>
                </div>

                <div className='bg-amber-300 h-7 p-2 w-8'>
                    <TiThSmallOutline />

                </div>
            </div>
        </div>
    )
}

export default Section1
