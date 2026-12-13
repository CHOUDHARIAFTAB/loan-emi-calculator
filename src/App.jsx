import React, { useMemo, useState } from 'react';
import { calculateLoan } from './emi.js';
import './styles.css';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
});

function App() {
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');

  const errors = {};

  const principal = Number(amount);
  const annualRate = Number(rate);
  const tenureYears = Number(years);

  if (amount.trim() === '' || !Number.isFinite(principal) || principal <= 0) {
    errors.amount = 'Enter a loan amount greater than ₹0.';
  } else if (principal > 1000000000) {
    errors.amount = 'Loan amount must be ₹1,000 crore or less.';
  }

  if (rate.trim() === '' || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    errors.rate = 'Enter an annual rate between 0% and 100%.';
  }

  if (years.trim() === '' || !Number.isFinite(tenureYears) || tenureYears <= 0 || tenureYears > 30) {
    errors.years = 'Enter a tenure greater than 0 and up to 30 years.';
  }

  const result = useMemo(() => {
    if (Object.keys(errors).length) return null;

    return calculateLoan(
      principal,
      annualRate,
      Math.round(tenureYears * 12)
    );
  }, [amount, rate, years]);

  const months = Math.round(tenureYears * 12);

  const format = value =>
    currency.format(Number.isFinite(value) ? value : 0);

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="#" aria-label="EMI calculator home">
          <span className="brand-mark">₹</span>
          <span>EMI<span className="brand-light">wise</span></span>
        </a>
        <span className="top-note">Simple loan planning</span>
      </header>

      <section className="intro">
        <p className="eyebrow">PLAN WITH CONFIDENCE</p>
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Estimate your monthly payment and understand the total cost of your loan.
        </p>
      </section>

      <section className="calculator" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <h2>Loan details</h2>
          <p className="section-copy">
            Enter your loan information below.
          </p>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className="input-wrap">
              <span className="prefix">₹</span>
              <input
                id="amount"
                type="number"
                min="1"
                max="1000000000"
                step="1000"
                placeholder="Enter loan amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? 'amount-error' : undefined}
              />
            </div>
            {errors.amount && (
              <p className="error" id="amount-error">{errors.amount}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate</label>
            <div className="input-wrap">
              <input
                id="rate"
                className="with-suffix"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="Enter interest rate"
                value={rate}
                onChange={e => setRate(e.target.value)}
                aria-invalid={!!errors.rate}
                aria-describedby={errors.rate ? 'rate-error' : undefined}
              />
              <span className="suffix">%</span>
            </div>
            {errors.rate && (
              <p className="error" id="rate-error">{errors.rate}</p>
            )}
          </div>

          <div className="field">
            <label htmlFor="years">Loan tenure</label>
            <div className="input-wrap">
              <input
                id="years"
                className="with-suffix"
                type="number"
                min="0.08"
                max="30"
                step="0.5"
                placeholder="Enter loan tenure"
                value={years}
                onChange={e => setYears(e.target.value)}
                aria-invalid={!!errors.years}
                aria-describedby={errors.years ? 'years-error' : undefined}
              />
              <span className="suffix">Years</span>
            </div>
            {errors.years && (
              <p className="error" id="years-error">{errors.years}</p>
            )}
            {!errors.years && years.trim() !== '' && (
              <p className="hint">{months} monthly payments</p>
            )}
          </div>

          <div className="formula-note">
            <span className="info-icon">i</span>
            <span>
              EMI is calculated using the reducing-balance method.
              Actual lender charges may vary.
            </span>
          </div>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-heading">
            <div>
              <p className="result-kicker">YOUR ESTIMATE</p>
              <h2>Monthly EMI</h2>
            </div>
            <span className="calendar-icon">↗</span>
          </div>

          {result ? (
            <>
              <p className="emi-value">
                {format(result.emi)}<span>/month</span>
              </p>

              <div className="result-divider" />

              <div className="result-row">
                <span>Total interest</span>
                <strong>{format(result.totalInterest)}</strong>
              </div>

              <div className="result-row">
                <span>Total payment</span>
                <strong>{format(result.totalPayment)}</strong>
              </div>

              <div className="result-row">
                <span>Principal amount</span>
                <strong>{format(principal)}</strong>
              </div>

              <div className="bar-label">
                <span>Payment breakdown</span>
                <span>Principal / Interest</span>
              </div>

              <div
                className="stacked-bar"
                role="img"
                aria-label={`${(principal / result.totalPayment * 100).toFixed(1)} percent principal and ${(result.totalInterest / result.totalPayment * 100).toFixed(1)} percent interest`}
              >
                <span
                  style={{
                    width: `${principal / result.totalPayment * 100}%`
                  }}
                />
              </div>

              <div className="legend">
                <span><i className="dot principal-dot" />Principal</span>
                <span><i className="dot interest-dot" />Interest</span>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">₹</span>
              <strong>Enter your loan details</strong>
              <p>
                Fill in all three fields to calculate your monthly EMI.
              </p>
            </div>
          )}
        </div>
      </section>

      <footer>
        Made for clearer borrowing decisions
        <span>•</span>
        Estimates are illustrative, not a loan offer.
      </footer>
    </main>
  );
}

export default App;
