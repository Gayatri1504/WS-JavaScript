let balance = 10000;
let choice;

do {
  // Show menu and take user choice
  choice = Number(prompt(
    "--- Digital ATM Menu ---\n" +
    "1. Check Balance\n" +
    "2. Deposit Money\n" +
    "3. Withdraw Money\n" +
    "4. Exit\n" +
    "Enter your choice (1-4):"
  ));

  switch (choice) {
    case 1:
      console.log("Current Balance: ₹" + balance);
      break;

    case 2:
      let deposit = Number(prompt("Enter amount to deposit:"));
      if (deposit > 0) {
        balance = balance + deposit;
        console.log("Deposited ₹" + deposit + " successfully. New Balance: ₹" + balance);
      } else {
        console.log("Invalid amount! Deposit must be greater than zero.");
      }
      break;

    case 3:
      let withdraw = Number(prompt("Enter amount to withdraw (multiples of 100):"));
      if (withdraw <= 0) {
        console.log("Invalid amount! Withdrawal must be greater than zero.");
      } else if (withdraw > balance) {
        console.log("Insufficient balance! Your current balance is ₹" + balance);
      } else if (withdraw % 100 !== 0) {
        console.log("Invalid amount! Withdrawal must be a multiple of 100.");
      } else {
        balance = balance - withdraw;
        console.log("Withdrawn ₹" + withdraw + " successfully. Remaining Balance: ₹" + balance);
      }
      break;

    case 4:
      console.log("Thank you for using the ATM. Goodbye!");
      break;

    default:
      console.log("Invalid choice! Please select a number between 1 and 4.");
  }

} while (choice !== 4);