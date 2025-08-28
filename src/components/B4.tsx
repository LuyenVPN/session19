import React, {useState}from 'react'

export default function B4() {
    const [data, setData] = useState({name:'',email:''})
    const [error, setError] = useState({name:'',email:''})
    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target
        if (value === ''){
            setError({...error,[name]:`${name} khong duoc de trong`})
        }else {
            setError({...error,[name]:''})
        }
        setData({...data,[name]:value})
    }
  return (
    <div>
      <div>
        <input type="text" name="name" onChange={handleChange} placeholder="Nhap ten" />
        <p style={{color:"red"}}>{error.name}</p>
      </div>
      <div>
         <input type="text" name="email" onChange={handleChange} placeholder="Nhap email" />
        <p style={{color:"red"}}>{error.email}</p>
      </div>
    </div>
  )
}
