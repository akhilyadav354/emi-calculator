export const LIMITS = {
  amount: { min: 1000, max: 100000000 },
  rate: { min: 0, max: 50 },
  months: { min: 1, max: 360 },
};

// EMI = P * r * (1+r)^n / ((1+r)^n - 1)
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100;
  const emi =
    r === 0
      ? principal / months // 0% interest: avoid divide-by-zero
      : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export function toMonths(value, unit) {
  return unit === "years" ? value * 12 : value;
}

export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const toNum = (v) => (String(v).trim() === "" ? NaN : Number(v));
  const a = toNum(amount);
  const r = toNum(rate);
  const t = toNum(tenure);

  if (Number.isNaN(a)) errors.amount = "Enter the loan amount.";
  else if (a < LIMITS.amount.min || a > LIMITS.amount.max)
    errors.amount = "Amount must be between 1,000 and 10,00,00,000.";

  if (Number.isNaN(r)) errors.rate = "Enter the interest rate.";
  else if (r < LIMITS.rate.min || r > LIMITS.rate.max)
    errors.rate = "Rate must be between 0% and 50%.";

  if (Number.isNaN(t)) errors.tenure = "Enter the tenure.";
  else if (unit === "months" && !Number.isInteger(t))
    errors.tenure = "Months must be a whole number.";
  else {
    const m = toMonths(t, unit);
    if (m < LIMITS.months.min || m > LIMITS.months.max)
      errors.tenure = "Tenure must be between 1 month and 30 years.";
  }

  const valid = Object.keys(errors).length === 0;
  return {
    errors,
    values: valid ? { amount: a, rate: r, months: toMonths(t, unit) } : null,
  };
}