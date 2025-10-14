import { sum } from "../Component/sum";

test("Testing sum of two numbers ", () => {
  const result = sum(3, 5);

  expect(result).toBe(8);
});
