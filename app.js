// FETCH + POST Functions

const API_URL = "http://127.0.0.1:5000/api";

async function fetchUserData(username) {
    if (!username) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/user?username=${encodeURIComponent(username)}`);

        if(!response.ok) {
            throw new Error("Failed to fetch user data");
        }

        const data = await response.json();
        console.log("User data loaded from backend: ", data);

        updateDashboard(data);

    } catch (error) {
        console.error("Error fetching user data: ", error);
    }
}

async function logPurchaseToBackend(amount, category) {
    try {
        const response = await fetch(`${API_URL}/purchase`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: currentUser,
                amount: amount,
                category: category
            })
        });

        const data = await response.json();

        if(!response.ok) {
            alert(`Error: ${data.error}`);
            return;
        }

        updateDashboard(data);
        alert("Purchase logged successfully!");

    } catch (error) {
        console.error("Error connection to backend", error);
        alert("Could not reach server...check if server is running");
    }
}

async function updateBalanceInBackend(newBalance) {
    try {
        const response = await fetch(`${API_URL}/user/balance`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                username: currentUser,
                balance: newBalance
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(`Error: ${data.error}`);
            return;
        }

        updateDashboard(data);

    } catch (error) {
        console.error("Error updating balance: ", error);
    }
}

// Signup user into the backend
async function signupUserInBackend(username, password, initial_balance) {
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                username: username,
                password: password,
                initial_balance: initial_balance
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(`Signup Error: ${data.error}`);
            return false;
        }

        currentUser = data.username;
        userDisplayName.textContent = currentUser;
        updateDashboard(data);
        return true;

    } catch (error) {
        console.error("Error during signup: ", error);
        alert("Could not complete signup. Please try again another time.");
        return false;
    }
}

// Login user to the backend
async function loginUserInBackend(username, password) {
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                "username": username,
                "password": password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(`Login Error: ${data.error}`);
            return false;
        }

        currentUser = data.username;
        userDisplayName.textContent = currentUser;
        updateDashboard(data);
        return true;

    } catch (error) {
        console.error("Error during login: ", error);
        alert("Could not complete login. Please try again another time");
        return false;
    }
}

// DOM Event Listener

document.addEventListener("DOMContentLoaded", () => {
    // Load user data on startup
    fetchUserData(currentUser);
})

// APP STATE

let currentUser = null;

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
function updateDashboard(data) {
    totalBalanceDisplay.textContent = `$${data.balance.toFixed(2)}`;

    const spending = data.spending;

    if (spending) {
        document.getElementById("food-total").textContent = `$${(spending["Food"] || 0).toFixed(2)}`;
        document.getElementById("rent-total").textContent = `$${(spending["Rent"] || 0).toFixed(2)}`;
        document.getElementById("textbooks-total").textContent = `$${(spending["Textbooks/Materials"] || 0).toFixed(2)}`;
        document.getElementById("transportation-total").textContent = `$${(spending["Transportation"] || 0).toFixed(2)}`;
        document.getElementById("entertainment-total").textContent = `$${(spending["Entertainment"] || 0).toFixed(2)}`;
        document.getElementById("miscellaneous-total").textContent = `$${(spending["Miscellaneous"] || 0).toFixed(2)}`;
    }
}

// EVENT LISTENERS

// Navigation links event handlers
toLoginBtn.addEventListener("click", () => showScreen(loginScreen));
toSignupBtn.addEventListener("click", () => showScreen(signupScreen));
logoutBtn.addEventListener("click", () => {
    currentUser = null;
    showScreen(loginScreen);
});

// Signup form submission
signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const usernameInput = document.getElementById("signup-username").value;
    const passwordInput = document.getElementById("signup-password").value;
    const initialBalanceInput = parseFloat(document.getElementById("signup-initial-balance").value);

    if (!usernameInput || !passwordInput || isNaN(initialBalanceInput) || initialBalanceInput < 0) {
        alert("Please ensure all fields are filled correctly.");
        return;
    }

    const success = await signupUserInBackend(usernameInput, passwordInput, initialBalanceInput);
   
    if (success) {
        showScreen(dashboardScreen);
        signupForm.reset();
    }
});

// Login form submission
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const usernameInput = document.getElementById("login-username").value;
    const passwordInput = document.getElementById("login-password").value;

    if (!usernameInput || !passwordInput) {
        alert("Please enter your username and password.");
        return;
    }

    const success = await loginUserInBackend(usernameInput, passwordInput);

    if (success) {
        showScreen(dashboardScreen);
        loginForm.reset();
    }
})

// Edit balance
editBalanceBtn.addEventListener("click", () => {
    editBalanceForm.classList.remove("hidden");
});

cancelBalanceEdit.addEventListener("click", () => {
    editBalanceForm.classList.add("hidden");
});

editBalanceForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const updatedAmount = parseFloat(newBalanceInput.value);

    if (isNaN(updatedAmount) || updatedAmount < 0) {
        alert("Please enter a valid balance.");
        return;
    }

    await updateBalanceInBackend(updatedAmount);

    editBalanceForm.classList.add("hidden");
});

purchaseForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const amount = parseFloat(document.getElementById("purchase-amount").value);
    const category = document.getElementById("purchase-category").value;

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    await logPurchaseToBackend(amount, category);

    purchaseForm.reset();
})