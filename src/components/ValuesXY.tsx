import { useState } from "react";

interface Values {
  x: number;
  y: number;
}

export default function ValuesXY() {
  const [values, setValues] = useState<Values>({ x: 0, y: 0 });

  // V.1.  const updateX = () => {
  //     setValues({
  //       ...values,
  //       x: values.x + 1,
  //     });
  //   };

  //   const updateY = () => {
  //     setValues({
  //       ...values,
  //       y: values.y + 1,
  //     });
  //   };

  const updateValue = (key: keyof Values) => {
    setValues({
      ...values,
      [key]: values[key] + 1,
    });
  };

  return (
    <div>
      <p>
        x: {values.x}, y: {values.y}
      </p>
      {/* V.1. <button onClick={updateX}>Update x</button>
      <button onClick={updateY}>Update y</button> */}
      <button onClick={() => updateValue("x")}>Update x</button>
      <button onClick={() => updateValue("y")}>Update y</button>
    </div>
  );
}
