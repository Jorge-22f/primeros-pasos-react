import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";

import { MyAwesomeApp } from "./MyAwesomeApp";

describe("MyAwesomeApp", () => {
  test("should render firtName and lastName container", () => {
    const { container } = render(<MyAwesomeApp />);
    screen.debug();
    console.log(container.innerHTML); // evaluar el estado inicial

    const h1 = container.querySelector("h1");
    const h3 = container.querySelector("h3");

    expect(h1?.innerHTML).toContain("Jorge");
    expect(h3?.innerHTML).toContain("Fonseca");
  });

  //   test("should render firtName and lastName - screen", () => {
  //     render(<MyAwesomeApp />);

  //     screen.debug(); // sirve para evaluar eventos
  //     // console.log(container.innerHTML); // evaluar el estado inicial
  //     const h1 = screen.getByTestId("first-name-title");
  //     expect(h1.innerHTML).toContain("Fernando");
  //   });
  test("should match snapshot", () => {
    const { container } = render(<MyAwesomeApp />);
    expect(container).toMatchSnapshot();
  });

  //   test("should match snapshot", () => {
  //     render(<MyAwesomeApp />);
  //     expect(screen.getByTestId("div-app")).toMatchSnapshot();
  //   });
});
