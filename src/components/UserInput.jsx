import React, { useEffect } from 'react'
import { useState } from 'react'
const UserInput = () => {
    const [name,setname]=useState("")
    useEffect(()=>{
        console.log("chnaging",name)
    },[name])
  return (
    <div>
        <h3>UserInput</h3>
      <input
      type="text"
      value={name}
      onChange={(s)=>{setname(s.target.value)}}
      placeholder='please enter the name'
      />
      <p>Welcome {name} </p>
    </div>
  )
}

export default UserInput
