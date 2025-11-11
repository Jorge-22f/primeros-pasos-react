import { ItemCounter } from "./shopping-cart/ItemCounter";

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compra</h1>

      <ItemCounter productName="Nintendo switch" cantidad={1}/>
      <ItemCounter productName="Pro Controller" cantidad={2}/>
      <ItemCounter productName="Mario Party" cantidad={1}/>
    </>
  );
}
