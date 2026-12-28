import React from 'react'
import logo from '../assets/Group 2.svg'
import hona from '../assets/image.svg'
import { DiDatabase } from 'react-icons/di'
import layer from '../assets/Layer 2.svg'
import person from '../assets/person 1.svg'
import search from '../assets/search-outline 1.svg'
import pin from '../assets/pin 1.svg'

const Section1 = () => {
    return (
        <>
            <div className='flex p-15 gap-10'>
                <div className=''>
                    <h1 className='text-6xl font-bold mt-25'>Find your perfect place to stay</h1>
                    <p className='text-gray-600 text-2xl mt-15'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <div className='flex gap-2.5 items-center mt-20'>
                        <img src={logo} alt="" />
                        <p className='font-bold'>Watch video</p>
                    </div>

                </div>
                <img src={hona} alt="" />

                <div>

                </div>

            </div>

            <div className='flex gap-10 justify-center border border-[grey] p-4 rounded-2xl mb-44 '>
                <div className='flex items-center gap-3'>
                    <img src={pin} alt="" />
                    <p>Location</p>
                </div>
                <p>United States</p>
                <div className='flex gap-3'>
                    <img src={layer} alt="" />
                    <p>Chack in</p>
                </div>
                <p>10 Jun 2021</p>
                 <div className='flex gap-3'>
                    <img src={person} alt="" />
                    <p>Rooms for</p>
                </div>
                <p>1 room, 2 guests</p>

                <div className='flex gap-2'>
                    <img  className=' text-black'src={search} alt="" />
                    <p>Search...</p>
                </div>
            </div>

        </>
    )
}

export default Section1
