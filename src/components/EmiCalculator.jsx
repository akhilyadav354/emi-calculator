import { useMemo, useState } from "react";
import { calculateEmi, validate } from "../utils/emi";
import InputField from "./InputField";
import ResultCard from "./ResultCard";
import "../styles/calculator.css";

export default function EmiCalculator() {
  const [form, setForm] = useState({
    amount: "1000000",
    rate: "10",
    tenure: "5",
    unit: "years",
  });
  const [touched, setTouched] = useState({});

  const { errors, values } = useMemo(() => validate(form), [form]);
  const result = useMemo(
    () => (values ? calculateEmi(values.amount, values.rate, values.months) : null),
    [values]
  );

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleBlur = (e) =>
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));

  const errorFor = (name) => (touched[name] ? errors[name] : undefined);
  const ariaFor = (name) => ({
    "aria-invalid": Boolean(errorFor(name)),
    "aria-describedby": errorFor(name) ? `${name}-error` : `${name}-hint`,
  });

  return (
    <div className="calculator">
      <div className="calculator-form">
        <h1>Loan EMI calculator</h1>
        <p className="subtitle">See what you'll pay each month before you borrow.</p>

        <InputField id="amount" label="Loan amount" hint="₹1,000 to ₹10 crore" error={errorFor("amount")}>
          <div className="input-wrap">
            <span className="affix">₹</span>
            <input
              id="amount" name="amount" type="number" inputMode="decimal"
              value={form.amount} onChange={handleChange} onBlur={handleBlur}
              {...ariaFor("amount")}
            />
          </div>
        </InputField>

        <InputField id="rate" label="Interest rate (per year)" hint="0% to 50%" error={errorFor("rate")}>
          <div className="input-wrap">
            <input
              id="rate" name="rate" type="number" inputMode="decimal" step="0.01"
              value={form.rate} onChange={handleChange} onBlur={handleBlur}
              {...ariaFor("rate")}
            />
            <span className="affix affix-end">%</span>
          </div>
        </InputField>

        <InputField id="tenure" label="Tenure" hint="Up to 30 years" error={errorFor("tenure")}>
          <div className="tenure-row">
            <input
              id="tenure" name="tenure" type="number" inputMode="decimal"
              value={form.tenure} onChange={handleChange} onBlur={handleBlur}
              {...ariaFor("tenure")}
            />
            <select name="unit" value={form.unit} onChange={handleChange} aria-label="Tenure unit">
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
        </InputField>
      </div>

      <ResultCard result={result} />
    </div>
  );
}