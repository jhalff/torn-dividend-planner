export function formatCurrency(value) {
  return `$${Math.round(value).toLocaleString()}`;
}

export function formatShares(value) {
  return `${value.toLocaleString()} shares`;
}

export function formatPayoutCycle(days) {
  return days ? `Every ${days} days` : '';
}
