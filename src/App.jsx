
import { Box, Button } from '@mui/material'
import surat from './assets/react.svg'
import {  useState } from "react"
import AddDialog from './components/AddDialog'
import User from './components/User'



const App = () => {
  let [data, setData] = useState([
    {
      id: 1,
      name: 'Ali',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl5B4Oj1IUDJsNbCoef5Obu955y56emZeZwiINZxhtyQ&s=10',
      status: false
    },
    {
      id: 2,
      name: 'Muhammad',
      image: surat,
      status: true,
    }
  ])


  let [addOpen, setAddOpen] = useState(false)
  return (
    <>
      <Button variant='outlined' onClick={() => setAddOpen(true)}>Add User</Button>
      <Box>
        {data && data.map((el) => {
          return <User key={el.id} user={el} setData={setData} />
        })}

      </Box>
      <AddDialog addOpen={addOpen} setAddOpen={setAddOpen} setData={setData} />
    </>

  )
}

export default App
