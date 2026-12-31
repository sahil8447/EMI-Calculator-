export function calculate(amount, annualRate, months) {
  const rate = annualRate / 1200;
  const monthly = rate === 0 ? amount / months :
    amount * rate / -Math.expm1(-months * Math.log1p(rate));
  const total = Math.max(amount, monthly * months);
  return { amount, monthly, total, interest: total - amount };
}
