import React from 'react'
import { PiArrowArcRightBold } from 'react-icons/pi'
import { SiWebgpu } from 'react-icons/si'



const Header = () => {
    return (
        <div className='flex justify-around bg-black h-20 p-8 ' >
            < SiWebgpu className='text-white' />
            <h1 className='text-white'>Unlock the Magic of Travel with Travila - Your Gateway to Extraordinary Experiences</h1>
            <h4 className='text-white'>Get This Now </h4>
            <PiArrowArcRightBold className='text-white'/>

        </div>
    )
}

export default Header
