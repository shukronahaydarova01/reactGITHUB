import React, { useEffect, useState } from 'react'
import axios from 'axios'
import User from './assets/components/User'

let api = 'https://to-dos-api.softclub.tj/api/users'



const App = () => {
  let [data, setData] = useState([])
  let [open, setOpen] = useState(false)
  let [name, setName] = useState('')
  let [age, setAge] = useState('')
  async function get() {
    let { data } = await axios.get(api)
    setData(data.data)
    console.log(data)
    try {

    } catch (error) {
      console.error(error)
    }
  }


  async function add() {
    try {
      await axios.post(api, {
        name: name,
        age: Number(age),
        status: true
      })
      get()
      setOpen(false)
      setName('')
      setAge('')

    } catch (error) {
      console.error(error)

    }
  };


  async function deleteUser(id) {
    try {
      await axios.delete(`${api}/${id}`)
      get()
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    get()
  }, [])


  return (

    <div>
      <button className='border-2 p-2 w-30' onClick={() => setOpen(true)}>Add</button>

      

      {open && (
        <div className='bg-gray-300 p-5 w-[300px]'>

          <h2>Add User</h2>
          <input type="text" placeholder='Name' value={name}
            onChange={(e) => setName(e.target.value)} />

          <input type="number" placeholder='Age' value={age}
            onChange={(e) => setAge(e.target.value)} />

          <button className='' onClick={add}>Save</button>
          <button onClick={() => setOpen(false)}>Close</button>
        </div>
      )};


      {data && data.map(el => {
        return <User key={el.id} el={el} deleteUser={deleteUser} />


      })}

    </div>

  )
}

export default App
