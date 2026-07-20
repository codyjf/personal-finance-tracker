// APP STATE

let currentUser = null;
let currentBalance = 0.00;

let spendingSummary = {
    "Food": 0.00,
    "Rent": 0.00,
    "Textbooks/Materials": 0.00,
    "Transportation": 0.00,
    "Entertainment": 0.00,
    "Miscellaneous": 0.00
};

// DOM ELEMENTS

// sections
const signupScreen = document.getElementById("signup-screen");
const loginScreen = document.getElementById("login-screen");
const dashboardScreen = document.getElementById("dashboard-screen");

// text link buttons
const toLoginBtn = document.getElementById("to-login-btn");
const toSignupBtn = document.getElementById("to-signup-btn");
const logoutBtn = document.getElementById("logout-btn");

// forms
const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");
const purchaseForm = document.getElementById("purchase-form");
const editBalanceForm = document.getElementById("edit-balance-form");

// display elements
const userDisplayName = document.getElementById("user-display-name");
const totalBalanceDisplay = document.getElementById("total-balance");
const editBalanceBtn = document.getElementById("edit-balance-btn");
const cancelBalanceEdit = document.getElementById("cancel-balance-edit");
const newBalanceInput = document.getElementById("new-balance-input");

// FUNCTIONS

// Transition between screens
function showScreen(screenToShow) {
    signupScreen.classList.add("hidden");
    loginScreen.classList.add("hidden");
    dashboardScreen.classList.add("hidden");

    screenToShow.classList.remove("hidden");
}

// Display user information on the dashboard
function updateDashboard() {
    totalBalanceDisplay.textContent = `$${currentBalance.toFixed(2)}`

    document.getElementById("food-total").textContent = `$${spendingSummary["Food"].toFixed(2)}`;
    document.getElementById("rent-total").textContent = `$${spendingSummary["Rent"].toFixed(2)}`;
    document.getElementById("textbooks-total").textContent = `$${spendingSummary["Textbooks/Materials"].toFixed(2)}`;
    document.getElementById("transportation-total").textContent = `$${spendingSummary["Transportation"].toFixed(2)}`;
    document.getElementById("entertainment-total").textContent = `$${spendingSummary["Entertainment"].toFixed(2)}`;
    document.getElementById("miscellaneous-total").textContent = `$${spendingSummary["Miscellaneous"].toFixed(2)}`;
}

// EVENT LISTENERS

// Navigation links event handlers
toLoginBtn.addEventListener("click", () => showScreen(loginScreen));
toSignupBtn.addEventListener("click", () => showScreen(signupScreen));
logoutBtn.addEventListener("click", () => {
    currentUser = null;
    currentBalance = 0.00;
    showScreen(loginScreen);
});

// Signup form submission
signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const usernameInput = document.getElementById("signup-username").value;
    const initialBalanceInput = parseFloat(document.getElementById("signup-initial-balance").value);

    currentUser = usernameInput;
    currentBalance = initialBalanceInput;

    userDisplayName.textContent = currentUser;
    updateDashboard();

    showScreen(dashboardScreen);
    signupForm.reset();
});

// Edit balance
editBalanceBtn.addEventListener("click", () => {
    editBalanceForm.classList.remove("hidden");
    newBalanceInput.value = currentBalance;
});

cancelBalanceEdit.addEventListener("click", () => {
    editBalanceForm.classList.add("hidden");
});

editBalanceForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const updatedAmount = parseFloat(newBalanceInput.value);

    currentBalance = updatedAmount;

    updateDashboard();
    editBalanceForm.classList.add("hidden");
});

purchaseForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const amount = parseFloat(document.getElementById("purchase-amount").value);
    const category = document.getElementById("purchase-category").value;

    if (amount > currentBalance) {
        alert("Insufficient funds for this purchase.");
        return;
    }

    currentBalance -= amount;
    spendingSummary[category] += amount;

    updateDashboard();
    purchaseForm.reset();
})