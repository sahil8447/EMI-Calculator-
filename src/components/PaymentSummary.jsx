import React from 'react';

const money = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
});

export default function PaymentSummary({ result }) {
  const display = key => result ? money.format(result[key]) : '—';
  return (
    <section>
      <p>Monthly EMI</p>
      <output>{display('monthly')}</output>
      {result && <aside aria-hidden="true" style={{ '--share': 100 * result.amount / result.total + '%' }} />}
      <div className="dot">Principal amount <b>{display('amount')}</b></div>
      <div className="dot">Total interest <b>{display('interest')}</b></div>
      <div className="total">Total payment <b>{display('total')}</b></div>
    </section>
  );
}
