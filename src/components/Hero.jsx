import { Box, Button, Typography } from '@mui/material'
import React from 'react'

const Hero = () => {
    return (
        <Box>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '60px 50px',
                backgroundColor: '#170D29',
                color: 'white'
            }}>
                <Box>
                    <Typography sx={{ fontSize: '45px', fontWeight: 'bold' }}>
                        Discover , Collect
                        <br />
                        And Sell NFTs
                    </Typography>
                    <Typography sx={{ marginTop: '20px' }}>
                        Explore the world of digital art
                    </Typography>
                    <Box sx={{display:'flex',gap:'30px'}}>
                        <Button variant='contained' sx={{ marginTop: '25px',backgroundColor:'purple',color:'white' }}>
                            EXPLORE MORE
                        </Button>
                        <Button variant='contained' sx={{ marginTop: '25px' }}>CLEAR</Button>
                    </Box>
                </Box>
            </Box>

        </Box>
    )
}

export default Hero
