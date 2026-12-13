
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React, JavaScript, and CSS. It helps users estimate their monthly EMI, total interest, and total repayment based on their loan details.

## Features

- Enter loan amount in INR.
- Enter annual interest rate.
- Select loan tenure in years.
- Real-time EMI calculation.
- Input validation for empty, invalid, negative, and out-of-range values.
- Supports 0% interest rate.
- Displays monthly EMI, total interest, and total repayment.
- Visual principal and interest breakdown.
- Responsive design for desktop and mobile devices.

## Technology Stack

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Run Locally

Requirements: Node.js 18 or newer and npm.

1. Clone the repository:

   ```bash
   git clone https://github.com/CHOUDHARIAFTAB/loan-emi-calculator.git
   ```

2. Navigate to the project directory:

   ```bash
   cd loan-emi-calculator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite, usually:

   `http://localhost:5173`

## Production Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## EMI Formula

The calculator uses the reducing-balance EMI formula:

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

Where:

- P = Principal loan amount
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Total number of monthly instalments

For 0% interest:

EMI = P / n

## Project Structure

```text
loan-emi-calculator/
│
├── src/
│   ├── App.jsx
│   ├── emi.js
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Disclaimer

This calculator provides an estimated EMI using a standard reducing-balance formula. Actual lender calculations may vary depending on processing fees, insurance, interest rate changes, and other loan terms.
