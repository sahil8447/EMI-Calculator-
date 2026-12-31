import React, { useState } from 'react';
import LoanInput from './components/LoanInput';
import PaymentSummary from './components/PaymentSummary';
import { calculate } from './calculate';

const fields = [
  { label: 'Loan amount', prefix: '₹', min: 1, max: 5000000, step: 1 },
  { label: 'Annual interest rate', suffix: '%', min: 0, max: 30, step: 'any' },
  { label: 'Loan tenure', suffix: 'months', min: 1, max: 360, step: 1 },
];
const defaults = ['1000000', '8.5', '60'];

export default function App() {
  const [values, setValues] = useState(defaults);
  const numbers = values.map(Number);
  const valid = fields.every(({ min, max, step }, i) =>
    values[i] !== '' && numbers[i] >= min && numbers[i] <= max &&
    (step === 'any' || Number.isInteger(numbers[i]))
  );

  return (
    <main>
      <header>
        <h1>EMI Calculator</h1>
        <p>Estimate your monthly payment and total loan cost.</p>
      </header>
      <article>
        <form onSubmit={event => event.preventDefault()}>
          <div className="row">
            <h2>Loan details</h2>
            <button type="button" onClick={() => setValues(defaults)}>↺ Reset</button>
          </div>
          {fields.map((field, i) => (
            <LoanInput key={field.label} {...field} value={values[i]}
              onChange={value => setValues(values.with(i, value))} />
          ))}
          {!valid && <p role="alert">Enter a valid value in each field. Use whole months and rupees.</p>}
        </form>
        <PaymentSummary result={valid ? calculate(...numbers) : null} />
      </article>
      <small>Estimates assume a fixed interest rate and exclude fees. Amounts are rounded to the nearest rupee.</small>
    </main>
  );
}
