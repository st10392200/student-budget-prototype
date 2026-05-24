/* =========================
   BUDGET CALCULATION
========================= */

function calculateBudget() {
    let income = Number(document.getElementById("income").value) || 0;
    let accommodation = Number(document.getElementById("accommodation").value) || 0;
    let transport = Number(document.getElementById("transport").value) || 0;
    let food = Number(document.getElementById("food").value) || 0;
    let supplies = Number(document.getElementById("supplies").value) || 0;
    let cellular = Number(document.getElementById("cellular").value) || 0;

    let total = accommodation + transport + food + supplies + cellular;
    let remaining = income - total;

    document.getElementById("totalExpenses").innerText = "R" + total;
    document.getElementById("remainingBalance").innerText = "R" + remaining;

    localStorage.setItem("income", income);
    localStorage.setItem("totalExpenses", total);
    localStorage.setItem("remainingBalance", remaining);

    alert("Budget saved successfully!");
}

/* =========================
   EXPENSE TRACKER
========================= */

function addExpense() {
    let name = document.getElementById("expenseName").value;
    let amount = document.getElementById("expenseAmount").value;
    let category = document.getElementById("expenseCategory").value;
    let date = document.getElementById("expenseDate").value;

    if (name === "" || amount === "" || date === "") {
        alert("Please fill all fields");
        return;
    }

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    expenses.push({
        name: name,
        amount: amount,
        category: category,
        date: date
    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseDate").value = "";

    alert("Expense saved successfully!");
}

function displayExpenses() {

    let table = document.getElementById("expenseTable");

    if (!table) return;

    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

    table.innerHTML = `
        <tr>
            <th>Expense</th>
            <th>Category</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Action</th>
        </tr>
    `;

    expenses.forEach(function (expense, index) {

        let row = table.insertRow();

        row.innerHTML = `
            <td>${expense.name}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>R${expense.amount}</td>
            <td>
                <button class="delete-btn"
                    onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        `;
    });

    function deleteExpense(index) {
        let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

        expenses.splice(index, 1);

        localStorage.setItem("expenses", JSON.stringify(expenses));

        displayExpenses();

        alert("Expense deleted successfully!");
    }



}

/* =========================
   REPORTS
========================= */

function loadReportData() {
    let income = localStorage.getItem("income") || 0;
    let totalExpenses = localStorage.getItem("totalExpenses") || 0;
    let remaining = localStorage.getItem("remainingBalance") || 0;

    if (document.getElementById("reportIncome")) {
        document.getElementById("reportIncome").innerText = "R" + income;
    }

    if (document.getElementById("reportExpenses")) {
        document.getElementById("reportExpenses").innerText = "R" + totalExpenses;
    }

    if (document.getElementById("reportRemaining")) {
        document.getElementById("reportRemaining").innerText = "R" + remaining;
    }
}

/* =========================
   PAGE LOAD
========================= */

document.addEventListener("DOMContentLoaded", function () {
    displayExpenses();
    loadReportData();
});