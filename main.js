// Get elements
const loginForm = document.querySelector("#login-form")
const username = document.querySelector("#uname")
const password = document.querySelector("#pwd")

const modal = Document.querySelector(".modal")
const modalMessage = document.querySelector(".modal p")

// Display the error popup
function showModal(message) {
  if (modal) {
    modalMessage.textContent = message;
    modal.style.display = "block";
  }
}

function dismissModal() {
  if (modal) {
    modal.style.display = "none";
  }
  if (password) {
    password.value = "";
  }
}

// Function to validate the login form
function validateLogin(event) {
  if (!event) {
    return false;
  }
  event.preventDefault();
  const enteredUsername = username.value.trim();
  const enteredPassword = password.value.trim();
  if (enteredUsername === "") {
    showModal("Please enter your username.");
    username.focus();
    return false;
  }
  if (enteredPassword === "") {
    showModal("Please enter your password.");
    password.focus();
    return false;
  }

  dismissModal();
  alert("Yuor login details have been entere successfully. Authentication still needs to be connected to a server.");
  return true;
}

// Listen for the login submission
if (username) {
  username.addEventListener("submit", validateLogin);
}
if (username) {
  username.addEventListener("input", dismissModal);
}
if (password) {
  password.addEventListener("input", dismissModal);
}