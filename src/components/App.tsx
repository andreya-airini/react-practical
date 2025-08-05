// src/App.tsx
import Product from "./Product";
import ProductTwo from "./ProductTwo";
import { useState } from "react";
import ClickCounter from "./ClickCounter";
import ValuesXY from "./ValuesXY";

export default function App() {
  const [clicks, setClicks] = useState(10);

  const handleClick = () => {
    setClicks(clicks + 1);
    console.log(clicks);
  };

  return (
    <>
      <h1>Best selling</h1>
      <Product name="Tacos With Lime" />
      <Product name="Fries and Burger" />
      <ProductTwo
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <ProductTwo
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
      <ClickCounter value={clicks} onUpdate={handleClick} />
      <ClickCounter value={clicks} onUpdate={handleClick} />

      <ValuesXY />
    </>
  );
}
