// Puedo definir las constantes que se que no van a cambiar, o que no tienen nada que ver con el estado
// las puedo poner arriba del componente, para que no se ejecute conmstantemente

import type { CSSProperties } from "react";

const firstName = "Jorge";
const lastName = "Fonseca";

const favoriteGames = ["Halo", "Skyrim", "Pokemon"];
const isActive = true;

const address = {
  zipCode: "5111111",
  country: "Colombia",
};

const myStyles: CSSProperties = {
  backgroundColor: isActive ? "green" : "blue",
  borderRadius: 7,
  padding: 5,
};

export function MyAwesomeApp() {
  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>

      <p>{favoriteGames.join(", ")}</p>
      {/*Puedo poner expresiones de javascrip dentro de los*/}
      <p>{2 + 2}</p>

      {/*Los booleanos no se pueden representar sin embargo se peude hacer un ternario para ello*/}
      <h2>{isActive ? "Activo" : "No activo"}</h2>

      {/* Para imprimir un objeto se debe pasar a JSON 
        Puedo agregar estylos 
      */}
      <p style={myStyles}>{JSON.stringify(address)}</p>

      {/* <p
        style={{
            backgroundColor: isActive ? 'green' : 'blue',
            borderRadius: 7,
            padding: 5,
        }}
      >{JSON.stringify(address)}</p> */}
    </>
  );
}
