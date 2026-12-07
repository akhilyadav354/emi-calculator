const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ResultCard({ result }) {
  if (!result) {
    return (
      <section className="result result-empty" aria-live="polite">
        <p>Fill the Input fields to see your EMI.</p>
      </section>
    );
  }

  const interestShare = (result.totalInterest / result.totalPayment) * 100;

  return (
    <section className="result" aria-live="polite">
      <p className="result-label">Monthly EMI</p>
      <p className="result-emi">{money.format(result.emi)}</p>

      <div
        className="split-bar"
        role="img"
        aria-label={`Interest is ${interestShare.toFixed(0)} percent of total payment`}
      >
        <span style={{ width: `${100 - interestShare}%` }} className="split-principal" />
        <span style={{ width: `${interestShare}%` }} className="split-interest" />
      </div>

      <dl className="result-rows">
        <div>
          <dt><i className="dot dot-principal" />Principal</dt>
          <dd>{money.format(result.totalPayment - result.totalInterest)}</dd>
        </div>
        <div>
          <dt><i className="dot dot-interest" />Total interest</dt>
          <dd>{money.format(result.totalInterest)}</dd>
        </div>
        <div className="row-total">
          <dt>Total payment</dt>
          <dd>{money.format(result.totalPayment)}</dd>
        </div>
      </dl>
    </section>
  );
}