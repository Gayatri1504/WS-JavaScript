let num = Number(prompt("Enter a number:"));

console.log("Number entered: " + num);

if (num > 0) {
  console.log("Sign: Positive");
} else if (num < 0) {
  console.log("Sign: Negative");
} else {
  console.log("Sign: Zero");
}

if (num !== 0) {
  if (num % 2 === 0) {
    console.log("Parity: Even");
  } else {
    console.log("Parity: Odd");
  }
}

if (num % 3 === 0 && num % 5 === 0) {
  console.log("Divisibility: Divisible by both 3 and 5");
} else {
  console.log("Divisibility: Not divisible by both 3 and 5");
}

let temp = num;
if (temp < 0) {
  temp = -temp;
}

if (temp >= 10 && temp <= 99) {
  console.log("Digits: Two-digit number");
} else if (temp >= 100 && temp <= 999) {
  console.log("Digits: Three-digit number");
} else {
  console.log("Digits: Other number");
}