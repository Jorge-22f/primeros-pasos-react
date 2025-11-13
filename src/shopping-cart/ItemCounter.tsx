import { useState} from "react";

import './ItemCounter.css'

/*
  const myStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginTop: 5,
};
*/

interface Props {
  productName: string;
  cantidad?: number;
}

export const ItemCounter = ({ productName, cantidad = 1}: Props) => {
  //hook
  const [count, setCount] = useState(cantidad);

  const handleAdd = () => {
    setCount(count + 1)
  };

  const handlesubtract = () => {
    if (count === 1) return;

    setCount(count - 1)
  };

  return (
    <section className="item-row">
      <span
        className="item-text"
        style={{          
          color: count === 1 ? 'red' : 'black',
        }}        
      >
        {productName}
      </span>
      <button onClick={handleAdd}>+1</button>
      <span data-testid="spanCount">{count}</span>
      <button onClick={handlesubtract}>-1</button>
    </section>
  );
};
