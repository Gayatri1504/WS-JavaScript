let username = prompt("Enter a username:");

let isValid = true;
let reason = "";

// 1. Check minimum 5 characters
if (username.length < 5) {
  isValid = false;
  reason = "Username must contain at least 5 characters.";
}

// 2. Check if it contains spaces
let hasSpace = false;
for (let i = 0; i < username.length; i++) {
  if (username[i] === " ") {
    hasSpace = true;
    break;
  }
}
if (hasSpace) {
  isValid = false;
  reason = "Username must not contain spaces.";
}

// 3. Check if it starts with an alphabet (a-z or A-Z)
if (username.length > 0) {
  let firstChar = username[0];
  let isAlphabet = (firstChar >= 'a' && firstChar <= 'z') || (firstChar >= 'A' && firstChar <= 'Z');
  if (!isAlphabet) {
    isValid = false;
    reason = "Username must start with an alphabet.";
  }
}

// 4. Check if it contains at least one number (0-9)
let hasNumber = false;
for (let i = 0; i < username.length; i++) {
  if (username[i] >= '0' && username[i] <= '9') {
    hasNumber = true;
    break;
  }
}
if (!hasNumber) {
  isValid = false;
  reason = "Username must contain at least one number.";
}

// 5. Check if it ends with a number
if (username.length > 0) {
  let lastChar = username[username.length - 1];
  if (lastChar >= '0' && lastChar <= '9') {
    isValid = false;
    reason = "Username must not end with a number.";
  }
}

console.log("Entered Username: " + username);
if (isValid) {
  console.log("Result: Valid Username!");
} else {
  console.log("Result: Invalid Username.");
  console.log("Reason: " + reason);
}