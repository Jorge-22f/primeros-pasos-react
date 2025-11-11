import type { CSSProperties } from "react";

const myStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginTop: 5,
};

interface Props{
    productName: string;
    cantidad: number
}

export const ItemCounter = ({productName, cantidad}: Props) => {

  return (
    <section style={myStyle}>
        <span style={{
            width: 150,
        }}>{productName}</span>
        <button>+1</button>
        <span>{cantidad}</span>
        <button>-1</button>
    </section>
  )
}
