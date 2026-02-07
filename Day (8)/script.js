const expenseForm = document.getElementById("expenseForm");
const expenseTable = document.getElementById("expenseTable");
const errorEl = document.getElementById("error");

const totalEl = document.getElementById("total");
const foodTotalEl = document.getElementById("foodTotal");
const travelTotalEl = document.getElementById("travelTotal");
const billsTotalEl = document.getElementById("billsTotal");
const othersTotalEl = document.getElementById("othersTotal");

let expenses = [];
const LARGE_EXPENSE_LIMIT = 1000;

expenseForm.addEventListener("submit", e => {
  e.preventDefault();

  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;
  const notes = document.getElementById("notes").value;

  if (amount <= 0 || isNaN(amount)) {
    errorEl.textContent = "Amount must be greater than 0";
    return;
  }

  if (!date) {
    errorEl.textContent = "Date is required";
    return;
  }

  errorEl.textContent = "";

  expenses.push({ amount, category, date, notes });
  renderExpenses();
  expenseForm.reset();
});

const renderExpenses = () => {
  expenseTable.innerHTML = "";

  expenses.forEach((exp, index) => {
    const row = document.createElement("tr");

    if (exp.amount > LARGE_EXPENSE_LIMIT) {
      row.classList.add("large-expense");
    }

    row.innerHTML = `
      <td>₹${exp.amount}</td>
      <td>${exp.category}</td>
      <td>${exp.date}</td>
      <td>${exp.notes}</td>
      <td><button onclick="deleteExpense(${index})">❌</button></td>
    `;

    expenseTable.appendChild(row);
  });

  updateSummary();
};

const deleteExpense = index => {
  expenses.splice(index, 1);
  renderExpenses();
};

const updateSummary = () => {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce(
    (acc, e) => {
      acc[e.category] += e.amount;
      return acc;
    },
    { Food: 0, Travel: 0, Bills: 0, Others: 0 }
  );

  totalEl.textContent = total;
  foodTotalEl.textContent = categoryTotals.Food;
  travelTotalEl.textContent = categoryTotals.Travel;
  billsTotalEl.textContent = categoryTotals.Bills;
  othersTotalEl.textContent = categoryTotals.Others;
};