const balance = document.getElementById('balance');
const desc = document.getElementById('desc');
const amount = document.getElementById('amount');
const addBtn = document.getElementById('addBtn');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const list = document.getElementById('list');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// update balance, income and expense
function updateSummary() {
    const amounts = transactions.map(t => t.amount);
    const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);
    const totalIncome = amounts.filter(a=> a > 0).reduce((acc, val) => acc + val, 0).toFixed(2);
    const totalExpense = (amounts.filter(a => a < 0).reduce((acc, val) => acc + val, 0) * -1).toFixed(2);

    balance.textContent = `₹${total}`;
    income.textContent = `₹${totalIncome}`;
    expense.textContent = `₹${totalExpense}`;
}

// add transaction
addBtn.addEventListener('click', () => {
    const descValue = desc.value.trim();
    const amountValue = +amount.value.trim();

    if (!descValue || !amountValue) {
        alert('Please enter a valid description and amount');
        return;
    }
    const newTransaction = {
        id: Date.now(),
        desc:descValue,
        amount: amountValue
};

transactions.push(newTransaction);
addToDom(newTransaction);
updateSummary();
updateLocalStorage();

desc.value = '';
amount.value = '';
});

// Add transaction to ui
function addToDom(transaction) {
    const li = document.createElement('li');
    li.classList.add(transaction.amount > 0 ? 'income' : 'expense');


    li.innerHTML = `
        ${transaction.desc} <span>${transaction.amount > 0 ? "+":"-"}₹${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">remove</button>
    `;
    list.appendChild(li);
}

// remove transaction
function removeTransaction(id) {
    transactions = transactions.filter(t => t.id !== id);
    updateLocalStorage();
    init();
}

// update local storage
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// init app
function init() {
    list.innerHTML = '';
    transactions.forEach(addToDom);
    updateSummary();
}
init();