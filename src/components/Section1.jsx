import React from 'react'
import slider from '../assets/bg.svg'
import air from '../assets/airplane.svg'
import building from '../assets/building-4.svg'
import icon from '../assets/icon.svg'
import icon1 from '../assets/icon1.svg'
const Section1 = () => {
    return (
        <div className='relative w-full  h-[1000px]'>

            <img className='w-full h-full object-cover' src={slider} alt="" />
            <div className='absolute top-10 left-10 text-amber-50 text-7xl font-bold'>
                <h1>Travello</h1>
            </div>

            <div className='absolute top-10 left-10 flex gap-8 text-amber-50 text-2xl ml-140 mt-10'>
                <p>Home</p>
                <p>Offers</p>
                <p>E-book</p>
                <p>Deetinations</p>
                <p>blog</p>
                <p>testemonial</p>
                <p>contact</p>

            </div>

            <div className='absolute top-8 left-10 text-8xl text-amber-50 font-bold mt-70 ml-40'>
                <h1>Explore, Dream, Travel </h1>
            </div>



            <div className=' bg-[#FFFFFFB2]'>
                <div className='absolute bottom-5  flex gap-8 ml-120 '>
                    <div className='bg-[#177BA5] w-30  flex gap-3 p-2 rounded-2xl'>
                        <img src={air} alt="" />
                        <p className='text-amber-50'>Flight</p>
                    </div>

                    <div className='flex gap-2 items-center'>
                        <img src={building} alt="" />
                        <p className='font-bold text-1xl'>Hotel</p>
                    </div>
                </div>

                <div className='flex gap-20 justify-center'>

                    <div className='flex gap-6'>
                        <div>
                            <p className='text-gray-500 font-bold'>Living From</p>
                            <p className='font-bold'>Dubai</p>
                        </div>

                        <div>
                            <img src={icon} alt="" />
                        </div>

                        <div>
                            <p className='text-gray-500 font-bold'>Going to</p>
                            <p className='font-bold'>Istanbul</p>
                        </div>
                    </div>

                    <div className='flex gap-6'>
                        <div>
                            <p className='text-gray-500 font-bold'>Leave </p>
                            <p className='font-bold'>23 Jan, Sat</p>
                        </div>

                        <div>
                            <img src={icon1} alt="" />
                        </div>

                        <div>
                            <p className='text-gray-500 font-bold'>Return</p>
                            <p className='font-bold'>14 Jan, Thu</p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Section1
