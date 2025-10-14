import Contact from "../Component/Contact";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
test("Testing Contact page is Loading", () => {
  render(<Contact />);

  const heading = screen.getByRole("heading");

  //  should work once setup is correct
  expect(heading).toBeInTheDocument();
});

test("in the contact page submit text  is presented  or not ", () => {
  render(<Contact />); // render component

  const text = screen.getByText("Submit"); //query

  expect(text).toBeInTheDocument();
});

test("in a contact page 2 input is present check ", () => {
  render(<Contact />);

  const textbox = screen.getAllByRole("textbox"); //query

  expect(textbox.length).toBe(2);
});

test("in contact page how many butten is present check", () => {
  render(<Contact />);

  const button = screen.getAllByRole("button");

  expect(button.length).toBe(1);
});
