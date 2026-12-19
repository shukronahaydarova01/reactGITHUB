import { Box, Typography } from '@mui/material'
import React from 'react'

const Wallets = () => {
  return (
    <Box sx={{backgroundColor:'#170D29',
        color:'white',
        padding:'60px 40px',
        textAlign:'center'
    }}>
        <Typography sx={{fontSize:'15px'}}>
            Trade With World's Most Trusted And Fastest Wallets
        </Typography>
        <Typography sx={{fontSize:'40px',marginTop:'20px',color:'white'}}>Wallets We Support</Typography>
      
    </Box>
  )
}

export default Wallets
