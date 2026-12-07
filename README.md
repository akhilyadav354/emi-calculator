# Loan EMI Calculator

A small React app that calculates the monthly EMI and total interest for a loan.
I built it as a sample task using React and Vite.

Live demo: <paste your CodeSandbox or Vercel link here>

## What it does

You enter three things:

- Loan amount
- Interest rate (per year)
- Tenure (in years or months)

It then shows:

- Monthly EMI
- Total interest
- Total payment

The results update as you type. If any input is wrong, the results are hidden and an error message is shown instead of a wrong number.

## How to run it

You need Node.js installed.

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## How the EMI is calculated

```
EMI = P x r x (1 + r)^n / ((1 + r)^n - 1)
```

- P = loan amount
- r = monthly interest rate (yearly rate / 12 / 100)
- n = number of months

Total payment = EMI x n
Total interest = Total payment - loan amount

If the interest rate is 0%, the formula would divide by zero, so I use EMI = P / n in that case.

## Validation rules

| Field | Allowed values |
| --- | --- |
| Loan amount | 1,000 to 10,00,00,000 |
| Interest rate | 0% to 50% |
| Tenure | 1 month to 30 years (months must be a whole number) |

Empty fields are not allowed. An error shows only after you click out of a field, so it doesn't appear while you are still typing.

## Project structure

```
src/
  components/
    EmiCalculator.jsx   main component, holds the state
    InputField.jsx      label + input + error message
    ResultCard.jsx      shows the EMI and interest
  styles/
    calculator.css      all the styling
  utils/
    emi.js              EMI calculation and validation (no React)
  App.jsx
  main.jsx
```

## Decisions I made

- I kept the calculation and validation in `emi.js`, separate from React, so it is easy to read and test.
- Input values are stored as text in state. This lets the user clear a field or type "8." without the value jumping around.
- The layout switches to one column on small screens.
- Inputs have labels, and error messages are linked to their fields so screen readers can read them.

## What I would add next

- A table showing the month-by-month payment breakdown
- A currency option
- Unit tests for the calculation