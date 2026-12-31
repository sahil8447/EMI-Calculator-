import React from 'react';

export default function LoanInput({ label, prefix, suffix, min, max, step, value, onChange }) {
  const props = { min, max, value, onChange: event => onChange(event.target.value) };
  return (
    <>
      <label>
        {label}
        <span>
          {prefix}
          <input type="number" {...props} step={step} required />
          {suffix}
        </span>
      </label>
      <input type="range" {...props} step={step === 'any' ? 0.1 : step}
        aria-label={label + ' slider'} />
    </>
  );
}
