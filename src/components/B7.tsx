import React, { useRef } from "react";

export default function B7() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <div>
        <h1>Cuon toi noi dung</h1>
        <button onClick={handleScroll}>Di toi phan noi dung</button>
      </div>

      <div>
        <h2>Day la noi dung gia lap de tao khoang cach cho trang...</h2>
        <h2>Ban co the them nhieu doan nhu the nay de tang chieu dai.</h2>
        <h2>Cuon trang se muot ma hon khi co nhieu noi dung.</h2>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </div>
      <div ref={sectionRef}>
        <h2>Ban da den noi dung can tim!</h2>
        <p>Day la phan noi dung ma nut se cuon toi.</p>
      </div>
    </div>
  );
}
