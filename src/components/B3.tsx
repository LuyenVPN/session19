import React, { useState, useRef } from 'react'

export default function B3() {
    const [inputValue,setInputValue]= useState('');
    const ref = useRef(0)
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setInputValue(e.target.value)
        ref.current++
    }
  return (
    <div>
      <input value={inputValue} onChange={handleChange} type="text" />
      <p>component da render: {ref.current}lan</p>
    </div>
  )
}
