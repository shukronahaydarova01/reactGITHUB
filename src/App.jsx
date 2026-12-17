import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';



const App = () => {
  let [user,setUser]=useState([
    {
      name:'Ali',
      desc:'botPro',

    }
  ])

  return (
      <Box sx={{
        display:'flex'
      }}>
        {user.map(el=>{
          return <Card variant='elevation' sx={{
            p:2
          }}>
            <Typography variant='h3'>{el.name}</Typography>
            <Button variant='contained' color='error'>Delete</Button>
            <Button variant='contained' color='warning'>Edit</Button>
          </Card>
        })}

      </Box>
  )
}

export default App
