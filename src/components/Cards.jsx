import { Box } from '@mui/material'
import React from 'react'
import Card from './Card'

const Cards = () => {
  return (
    <Box sx={{display:"flex",justifyContent:"space-evenly",backgroundColor:'#170D29'}}>
      <Card/>
      <Card/>
      <Card/>
      <Card/>
    </Box>
  )
}

export default Cards
