# Loan EMI Calculator

A responsive React + Vite web app that estimates a loan's monthly EMI, total interest, and total repayment.

## Features

- Inputs for loan amount (INR), annual interest rate, and tenure in years.
- Live calculation as the user edits the inputs.
- Validation for empty, non-numeric, negative, and out-of-range values.
- Supports a 0% interest rate.
- Shows monthly EMI, total interest, total payment, and a principal/interest breakdown.
- Responsive layout for desktop and mobile.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For principal `P`, monthly interest rate `r` (annual rate divided by 12 and 100), and number of monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

When the interest rate is 0%, EMI is `P / n`.

## Project structure

```text
src/
  App.jsx       React UI and input validation
  emi.js        Pure EMI calculation function
  main.jsx      React entry point
  styles.css    Responsive styling
index.html
package.json
```

## Notes

This calculator provides an estimate using a standard reducing-balance EMI formula. Actual lender calculations may include fees, insurance, rate changes, or other terms.
