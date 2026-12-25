import React from 'react'
import villa from '../assets/Group 127.svg'
import dubay from '../assets/Group 128.svg'
import hers from '../assets/Group 129.svg'
import sur from '../assets/Group 130.svg'
import knopka from '../assets/dots.svg'


const Hero = () => {
    return (
        <>
            <div className='flex gap-40 p-30'>
                <div>
                    <h1 className='text-amber-50 text-6xl'>Latest projects</h1>
                </div>

                <div className='flex gap-20'>
                    <p className='text-amber-300 text-3xl'>All</p>
                    <p className='text-amber-50 text-3xl'>Building</p>
                    <p className='text-amber-50 text-3xl'>Interior</p>
                    <p className='text-gray-600 text-3xl'>View all projects</p>
                </div>

            </div>

            <div className='flex justify-evenly gap-10'>
                <img className='w-100' src={villa} alt="" />
                <img className='w-100'  src={dubay} alt="" />
                <img className='w-100'  src={hers} alt="" />
                <img className='w-100'  src={sur} alt="" />
            </div>
            <img className='p-20 ml-170' src={knopka} alt="" />
        </>


    )
}

export default Hero
