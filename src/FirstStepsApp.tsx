import { ItemCounter } from './shopping-cart/ItemCounter';

interface ItemIncart{
  productName: string;
  quantity: number;
}

const ItemsInCart: ItemIncart[] = [
  {productName: 'Nintendo switch', quantity: 1 },
  {productName: 'Pro Controller', quantity: 2 },
  {productName: 'Mario Party', quantity: 1 },
  {productName: 'joycon', quantity: 1 },
]

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compra</h1>

      {/* key debe ser un elemento unico */}
      {
        ItemsInCart.map(({productName, quantity}) => (
          <ItemCounter key={productName} productName={productName} cantidad={quantity}/>
        ))
      }


      {/* primer ejemplo
      <ItemCounter productName="Nintendo switch" cantidad={1}/>
      <ItemCounter productName="Pro Controller" cantidad={2}/>
      <ItemCounter productName="Mario Party" cantidad={1}/> */}
    </>
  );
}
