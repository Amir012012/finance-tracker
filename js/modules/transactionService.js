import { generateId } from "../../utils/generateId.js";

let transactions = [];

function addTransaction(transactionData) {
  const transaction = {
    id: generateId(),
    ...transactionData,
  };

  transactions.push(transaction);

  return transaction
}

function deleteTransaction(id) {
  transactions = transactions.filter((transaction) => transaction.id !== id);
}

function getTotalIncome() {
  const incomeTransactions = transactions.filter(
    (transaction) => transaction.type === "income"
  );

  const totalIncome = incomeTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );
  return totalIncome;
}

function getTotalExpenses() {
  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expense"
  );

  const totalExpenses = expenseTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );
  return totalExpenses;
}

function getBalance() {
  const income = getTotalIncome();
  const expenses = getTotalExpenses();

  return income - expenses;
}

export {
  transactions,
  addTransaction,
  deleteTransaction,
  getTotalIncome,
  getTotalExpenses,
  getBalance,
};
