import { Box, Button, Typography } from '@mui/material'
import React from 'react'
import logo from '../assets/Rectangle 4.svg'
import odamcha from '../assets/User Profile.svg'

const Header = () => {
    return (
        <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#170D29',
            color: 'white',
            padding: '20px'
        }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <img src={logo} alt="" />
                <Typography sx={{ fontSize: '50px' }}>IHAMI</Typography>

            </Box>

            <Box sx={{ display: 'flex', gap: '30px' }}>
                <Typography>EXPLORE</Typography>
                <Typography>TRENDING NFTs</Typography>
                <Typography>AUCTIONED NFTs</Typography>
                <Typography>INFLUENCERS</Typography>
            </Box>
            <Box sx={{display:'flex',gap:'20px'}}>
                <Button variant='contained' sx={{backgroundColor:'purple',color:'white'}}>CONNECT WALLET</Button>
                <img src={odamcha} alt="" />
            </Box>
        </Box>
    )
}

export default Header
