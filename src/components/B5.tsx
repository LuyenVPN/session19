import React, {useState} from 'react'
const quotes = [
  "Hoc, hoc nua, hoc mai.",
  "That bai la me thanh cong.",
  "Khong gi la khong the.",
  "Kien tha lau day to.",
  "Muon di nhanh hay di mot minh, muon di xa hay di cung nhau."
];
export default function B5() {
    const [quote, setQuote] = useState("")
    const handleClick=()=>{
        const random=Math.floor(Math.random() * quotes.length);
        setQuote(quotes[random])
    }
  return (
    <div>
      <h2>Cau noi truyen cam hung hom nay</h2>
      <p>{quote}</p>
      <button onClick={handleClick}>Lay cau noi moi</button>
    </div>
  )
}
