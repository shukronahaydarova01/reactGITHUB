import { Box, Button, Typography } from '@mui/material'
import React from 'react'

const User = ({user, setData}) => {
    function deleteUser(id) {
        setData(prev => prev.filter(el => el.id != id))
    }
        return (
            <Box>
                <img src={user.image} alt="" />
                <Typography variant='h3'>{user.name}</Typography>
                <Typography variant='p'>{user.status ? 'Active' : 'Inactive'}</Typography>
                <Button onClick={() => deleteUser(user.id)} variant='contained' color='error'>Bot?</Button>

            </Box>
        )
    }

    export default User
