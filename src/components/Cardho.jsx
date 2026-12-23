import React from 'react'
import surat1 from '../assets/Container.svg'
import surat2 from '../assets/journey2.png.svg'
import surat3 from '../assets/journey3.png.svg'
import surat4 from '../assets/journey4.png.svg'
import Card from './Card'

const Cardho = () => {
    let data = [
        {
            id: 1,
            img: surat1,
            title: 'California Sunset/Twilight Boat Cruise',
            time: '7 days 6 nights - Small group',
            price: '$35.62',
        },
        {
            id: 2,
            img: surat2,
            title: 'California Sunset/Twilight Boat Cruise',
            time: '7 days 6 nights - Small group',
            price: '$35.62',

        },
        {
            id: 3,
            img: surat3,
            title: 'California Sunset/Twilight Boat Cruise',
            time: '7 days 6 nights - Small group',
            price: '$35.62',
        },
        {
            id: 4,
            img: surat4,
            title: 'California Sunset/Twilight Boat Cruise',
            time: '7 days 6 nights - Small group',
            price: '$35.62',
        }
    ]
    return (
        <div className='grid grid-cols-4 gap-4 '>
            {data.map((el) => {
                return <Card key={el.id} el={el} />
            })}

        </div>
    )
}

export default Cardho
