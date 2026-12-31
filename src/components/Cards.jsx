import React, { useState } from 'react'
import Card from './Card'
import foto1 from "../assets/foto1.svg"
import foto2 from '../assets/foto2.svg'
import foto3 from '../assets/foto3.svg'
import foto4 from '../assets/foto4.svg'
import foto5 from '../assets/foto5.svg'
import foto6 from '../assets/foto6.svg'

const Cards = () => {
     let [data,setData]=useState([

    {
      id: 1,
      title: 'Miami Beaches',
      img: foto1,
      category: 'Chill',
      duration: '2 Days, 1 Nights',
      date: '20.5.2023',
      price: '850$',

    },
    {
      id: 2,
      title: 'Japan',
      img: foto2,
      category: 'Relax',
      duration: '2 Days, 1 Nights',
      date: '20.5.2023',
      price: '1200$'
    },
    {
      id: 3,
      title: 'Dubai',
      img: foto3,
      category: 'Chill',
      duration: '2 Days, 1 Nights',
      date: '20.5.2023',
      price: '500$',

    },
    {
      id: 4,
    title: 'Taj-Mahal',
    img:foto4 ,
    category: 'Relax',
    duratgion: '2 Days, 1 Nights',
    date: '20.5.2023',
    price: '350$',

    },
    {
      id: 5,
    title: 'NewYork',
    img:foto5 ,
    category: 'Chill',
    duration: '2 Days, 1 Nights',
    date: '20.5.2023',
    price: '500$',
    },
    {
      id: 6,
    title: 'Greece',
    img:foto6,
    category: 'Relax',
    duration: '2 Days, 1 Nights',
    date: '20.5.2023',
    price:'950$'
    }

    
  ]);

  return (
    <div className=' gap-10 mt-20  flex flex-wrap wra w-32% justify-between'>
        <h1></h1>
        {data.map((el)=>{
            return <Card key={el.id} el={el} setData={setData}/>
        })}
      
    </div>
  )
}

export default Cards
