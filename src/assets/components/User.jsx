import React from 'react'

const User = ({ el,deleteUser}) => {
    console.log(el)
    return (
        <div style={{border: '2px solid black',width:'150px',borderRadius:'8px',justifyContent:'center'}}>
            <h3>Name:{el.name}</h3>
            <p>Age:{el.age}</p>
            <p>Status: {el.status ? 'Active' : 'Inactive'}</p>
            <p>create:{el?.createdAt?.slice(0, 10)}</p>
            <button className='border-2  w-18' onClick={() => deleteUser(el.id)}>Delete</button>
        </div>
    )
}

export default User
