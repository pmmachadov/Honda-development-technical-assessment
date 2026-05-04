const transactions = [
  { userId: "u1", amount: 100 },
  { userId: "u2", amount: -50 },
  { userId: "u1", amount: -30 },
  { userId: "u3", amount: 200 },
  { userId: "u2", amount: 70 }
];

function calculateUserBalances(transactions) {
  const balances = new Map();

  for (const { userId, amount } of transactions) {
    const current = balances.get(userId) || 0;
    balances.set(userId, current + amount);
  }

  return Array.from(balances.entries())
    .map(([userId, balance]) => ({
      userId,
      balance,
      isNegative: balance < 0
    }))
    .sort((a, b) => b.balance - a.balance);
}

console.log("=== Exercise 1 ===");
console.log(JSON.stringify(calculateUserBalances(transactions), null, 2));

function getTopUsers(transactions) {
  const totals = new Map();

  for (const { userId, amount } of transactions) {
    totals.set(userId, (totals.get(userId) || 0) + amount);
  }

  return Array.from(totals.entries())
    .map(([userId, total]) => ({ userId, total }))
    .sort((a, b) => b.total - a.total);
}

console.log("\n=== Exercise 2 ===");
console.log(JSON.stringify(getTopUsers(transactions), null, 2));

console.log("\nDedup check: result length === unique users?",
  getTopUsers(transactions).length === new Set(transactions.map(t => t.userId)).size);
