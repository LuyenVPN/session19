import React,{useState, useEffect } from 'react'

export default function B6() {
    const [keydow, setKeydow] = useState("")
    useEffect(()=>{
        const getkey=(e:React.KeyboardEvent<HTMLDivElement>)=>{
            setKeydow(e.key)
        }
        window.addEventListener('keydow', getkey)
        return()=>{
            window.removeEventListener('keydow',getkey)
        }
    },[])
  return (
    <div>
      <h3>Phim vua nhan: </h3>
      <p>{keydow}</p>
    </div>
  )
}
