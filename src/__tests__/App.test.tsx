import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

test("can add task", async () => {
  render(<App />);
  await userEvent.click(screen.getByText("+ Dodaj"));
  await userEvent.type(screen.getByPlaceholderText("Tytuł"), "Nowe");
  await userEvent.click(screen.getByText("Zapisz"));
  expect(await screen.findByText("Nowe")).toBeInTheDocument();
});
