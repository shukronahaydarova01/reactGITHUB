import { Box } from '@mui/material'
import React from 'react'
import fox from "../assets/fox.png"
const Card   = () => {
  return (
    <Box sx={{bgcolor:"purple", width:"272px",height:"332px", padding:"30px",borderRadius:'30px', }}>
        <Box>
            <Box sx={{bgcolor:"grey",width:'203px',height:"203px", borderRadius:"100%", display:"flex", justifyContent:"center", alignItems:"center"}}>
<img className='rounded-full w-28.5 h-28.25 object-cover' src={fox} alt="" />
            </Box>
            <Box sx={{textAlign:"center" ,marginTop:"30px"}}>
                Metamask
            </Box>
        </Box>

      
    </Box>
  )
}

export default Card
