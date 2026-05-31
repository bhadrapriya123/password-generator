// All the characters we can use
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// Update the length number when slider moves
function updateLength() {
  let length = document.getElementById("length").value;
  document.getElementById("lengthValue").textContent = length;
}

// Generate the password
function generatePassword() {

  // Step 1 - Read all the options user selected
  let length = document.getElementById("length").value;
  let includeUppercase = document.getElementById("uppercase").checked;
  let includeNumbers = document.getElementById("numbers").checked;
  let includeSymbols = document.getElementById("symbols").checked;

  // Step 2 - Build the character pool based on options
  let characters = lowercase;
  if (includeUppercase) characters += uppercase;
  if (includeNumbers) characters += numbers;
  if (includeSymbols) characters += symbols;

  // Step 3 - Check if at least one option is selected
  if (characters === lowercase && !includeUppercase && !includeNumbers && !includeSymbols) {
    alert("Please select at least one option!");
    return;
  }

  // Step 4 - Pick random characters one by one
  let password = "";
  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  // Step 5 - Show the password on screen
  document.getElementById("password").value = password;
}

// Copy password to clipboard
function copyPassword() {
  let password = document.getElementById("password").value;

  if (!password) {
    alert("Generate a password first!");
    return;
  }

  navigator.clipboard.writeText(password);
  alert("Password copied to clipboard!");
}