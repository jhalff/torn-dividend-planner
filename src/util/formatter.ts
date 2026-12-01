export function formatCurrency(value: number): string {
  return `$${Math.round(value).toLocaleString()}`;
}

export function formatShares(value: number): string {
  return `${value.toLocaleString()} shares`;
}

export function formatPayoutCycle(days: number): string {
  return days ? `Every ${days} days` : '';
}
