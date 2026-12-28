import React from 'react'

const Heder = () => {
  return (
    <>
      <div className='flex items-center justify-between p-10'>
        <div className=' flex items-center gap-10 ml-120'>
          <p className='font-bold'>Booking</p>
          <p className='font-bold'>Facilities</p>
          <p className='font-bold'>About Us</p>
          <p className='font-bold'>Location</p>
          <p className='font-bold'>Contact</p>
        </div>

        <div className='bg-emerald-600 rounded-2xl p-1.5 w-40 mr-20'>
          <p className='text-amber-50 ml-13 font-bold'>Login</p>
        </div>
      </div>

    </>
  )
}

export default Heder
