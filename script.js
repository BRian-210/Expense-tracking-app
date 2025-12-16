const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const incomeFormEl = document.getElementById("income-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const incomeInputEl = document.getElementById("income");

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let totalIncome = parseFloat(localStorage.getItem('totalIncome')) || 0;

transactionFormEl.addEventListener('submit', addTransaction);
incomeFormEl.addEventListener('submit', setIncome);

function setIncome(e) {
    e.preventDefault();

    const income = parseFloat(incomeInputEl.value);
    
    if (income < 0) {
        alert("Income cannot be negative");
        return;
    }

    totalIncome = income;
    localStorage.setItem("totalIncome", totalIncome.toString());

    updateSummary();
    incomeFormEl.reset();
}

function addTransaction(e) {
    e.preventDefault();

    const description = descriptionEl.value.trim()
    const amount = parseFloat(amountEl.value);

    if (amount <= 0) {
        alert("Expense amount must be positive");
        return;
    }

    // Store as negative for expenses
    transactions.push({
        id: Date.now(),
        description,
        amount: -Math.abs(amount),
    })

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList()
    updateSummary()

    transactionFormEl.reset()
}

function updateTransactionList() {
    transactionListEl.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach((transaction) => {
        const transactionEl = createTransactionElement(transaction);
        transactionListEl.appendChild(transactionEl)
    })
}

function createTransactionElement(transaction) {
    const li = document.createElement('li')
    li.classList.add('transaction')
    li.classList.add('expense') // All transactions are expenses now

    // Display as positive amount
    const displayAmount = Math.abs(transaction.amount);

    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${formatCurrency(displayAmount)}
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;

    return li;
};

function updateSummary() {
    const expenses = transactions.reduce((acc, transaction) => acc + Math.abs(transaction.amount), 0);
    const balance = totalIncome - expenses;

    balanceEl.textContent = formatCurrency(balance);
    incomeAmountEl.textContent = formatCurrency(totalIncome);
    expenseAmountEl.textContent = formatCurrency(expenses);
}

function formatCurrency(number){
    return new Intl.NumberFormat('en-KE', {
        style: "currency",
        currency: "KSH",
    }).format(number)
}

function removeTransaction(id){
    transactions = transactions.filter(transaction => transaction.id !== id);

    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateTransactionList();
    updateSummary();
}

// Set initial income value in input if it exists
if (totalIncome > 0) {
    incomeInputEl.value = totalIncome;
}

// initial render
updateTransactionList();
updateSummary();