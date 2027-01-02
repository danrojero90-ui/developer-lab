// Named exports

export function calculateIncome(hours, rate) {
  return hours * rate;
}

export function calculateWeeklyIncome(hours, rate, days) {
  return hours * rate * days;
}

export function calculateProjectCost(hours, rate) {
  return hours * rate;
}

export function calculateDiscount(price, percentage) {
  return price - (price * percentage) / 100;
}
