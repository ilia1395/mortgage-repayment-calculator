import { describe, it, expect } from "vitest"
import { calculateMortgage } from "./calculateMortgage"

const edgeCases = [
  // undefined, '', 0
  { mortgageAmount: undefined, interestRateInput: 5, yearsInput: 5, mortgageType: 'repayment', description: "mortgageAmount is null"},
  { mortgageAmount: 200_000, interestRateInput: '', yearsInput: 5, mortgageType: 'repayment', description: "interestRateInput is blank"},
  { mortgageAmount: 300_000, interestRateInput: 5, yearsInput: 0, mortgageType: 'repayment', description: "yearsInput is 0"},

  // negative values
  { mortgageAmount: -200_000, interestRateInput: 5, yearsInput: 5, mortgageType: 'repayment', description: "mortgageAmount is negative"},
  { mortgageAmount: 200_000, interestRateInput: -5, yearsInput: 5, mortgageType: 'repayment', description: "interestRateInput is negative"},
  { mortgageAmount: 300_000, interestRateInput: 5, yearsInput: -10, mortgageType: 'repayment', description: "yearsInput is negative"},
];

describe("calculate mortgage edge cases", () => {
  edgeCases.forEach(({ mortgageAmount, interestRateInput, yearsInput, mortgageType, description }) => {
    it(description, () => {
      const result = calculateMortgage(mortgageAmount, interestRateInput, yearsInput, mortgageType);
      expect(result).toBeNull();
    })
  })
})