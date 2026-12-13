// Calculates monthly EMI using the standard reducing-balance formula.
export function calculateLoan(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;

  // At 0% interest, the principal is simply divided across the months.
  const emi = monthlyRate === 0
    ? principal / tenureMonths
    : principal * monthlyRate * (1 + monthlyRate) ** tenureMonths
      / ((1 + monthlyRate) ** tenureMonths - 1);

  const totalPayment = emi * tenureMonths;
  return {
    emi,
    totalPayment,
    totalInterest: totalPayment - principal
  };
}
