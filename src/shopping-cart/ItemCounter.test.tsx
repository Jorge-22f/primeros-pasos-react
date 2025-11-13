import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ItemCounter } from "./ItemCounter";

describe("ItemCounter", () => {
  test("should render with default values", () => {
    const name = "Control de Nintendo";

    render(<ItemCounter productName={name} />);

    expect(screen.getByText(name)).toBeDefined();
    expect(screen.getByText(name)).not.toBeNull();
  });

  test("should render with custom quantity", () => {
    const name = "Control de Nintendo";
    const quantity = 5;

    render(<ItemCounter productName={name} cantidad={quantity} />);

    expect(screen.getByText(name)).toBeDefined();
    expect(screen.getByText(name)).not.toBeNull();
    expect(screen.getByText(quantity)).toBeDefined();
  });

  test("should increase count when +1 button is pressed", () => {
    render(<ItemCounter productName={"Control de Nintendo"} cantidad={5} />);

    const [buttonAdd] = screen.getAllByRole("button");

    fireEvent.click(buttonAdd);

    expect(screen.getByText("6")).toBeDefined();
  });

  test("should decrease count when -1 button is pressed", () => {
    const name = "Control de Nintendo";
    const quantity = 5;

    render(<ItemCounter productName={name} cantidad={quantity} />);
    const [, buttonSubtract] = screen.getAllByRole("button");

    fireEvent.click(buttonSubtract);

    expect(screen.getByText("4")).toBeDefined();
  });

  test("should not decrease count when -1 button is pressed and quantity is 1", () => {
    const name = "Control de Nintendo";
    const quantity = 1;

    render(<ItemCounter productName={name} cantidad={quantity} />);
    const [, buttonSubtract] = screen.getAllByRole("button");

    fireEvent.click(buttonSubtract);

    const spanCount = screen.getByTestId("spanCount");
    expect(spanCount.textContent).toBe(quantity.toString());
  });

  test("should change to red when count is 1", () => {
    const name = "Control de Nintendo";
    const quantity = 1;

    render(<ItemCounter productName={name} cantidad={quantity} />);
    const [, buttonSubtract] = screen.getAllByRole("button");

    fireEvent.click(buttonSubtract);

    const spanCount = screen.getByTestId("spanCount");
    expect(spanCount.textContent).toBe(quantity.toString());
  });

  test('should change to red when count is 1', () => {
    const quantity = 1;
    const name = 'Test item';
    render(<ItemCounter productName={name} cantidad={quantity} />);

    const itemText = screen.getByText(name);

    expect(itemText.style.color).toBe('red');
  });

  test('should change to black when count is greater than 1', () => {
    const quantity = 2;
    const name = 'Test item';
    render(<ItemCounter productName={name} cantidad={quantity} />);

    const itemText = screen.getByText(name);

    expect(itemText.style.color).toBe('black');
  });
});
