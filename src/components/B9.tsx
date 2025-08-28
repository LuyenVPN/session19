import React, { useState } from "react";

export default function B9() {
  const [language, setLanguage] = useState("en");

  return (
    <div>
      <div>
        <span>Ngon ngu hien tai   </span> 
        <select
          value={language}
          onChange={e => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="vi">Tieng Viet</option>
        </select>
      </div>
      <h1>
        {language === "en" ? "Welcome!" : "Xin chao!"}
      </h1>
    </div>
  );
}
