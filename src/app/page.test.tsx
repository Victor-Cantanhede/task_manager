import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("mostra o título da aplicação", () => {
  render(<Home />);

  expect(
    screen.getByRole("heading", { level: 1, name: "Task Manager" }),
  ).toBeDefined();
});
