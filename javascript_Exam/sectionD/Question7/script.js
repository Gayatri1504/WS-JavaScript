let customerName = prompt("Enter customer name:");
let numProducts = Number(prompt("Enter number of different products purchased:"));

let totalAmount = 0;
let totalQuantity = 0;

// Loop through each product to get price and quantity
for (let i = 1; i <= numProducts; i++) {
  let productName = prompt("Enter name of product " + i + ":");
  let price = Number(prompt("Enter price of " + productName + ":"));
  let quantity = Number(prompt("Enter quantity of " + productName + ":"));

  totalAmount = totalAmount + (price * quantity);
  totalQuantity = totalQuantity + quantity;
}

// Calculate main discount based on total bill
let discount = 0;
if (totalAmount >= 1000 && totalAmount <= 4999) {
  discount = totalAmount * 0.05;
} else if (totalAmount >= 5000 && totalAmount <= 9999) {
  discount = totalAmount * 0.10;
} else if (totalAmount >= 10000) {
  discount = totalAmount * 0.15;
}

// Check additional ₹100 discount if total quantity > 5
let additionalDiscount = 0;
if (totalQuantity > 5) {
  additionalDiscount = 100;
}

let finalAmount = totalAmount - discount - additionalDiscount;

// Check customer category
let category = "Regular Customer";
if (finalAmount > 10000) {
  category = "Premium Customer";
}


console.log("Customer Name: " + customerName);
console.log("Total Products: " + totalQuantity);
console.log("Total Amount: ₹" + totalAmount);
console.log("Discount: ₹" + discount);
console.log("Additional Discount: ₹" + additionalDiscount);
console.log("Final Amount: ₹" + finalAmount);
console.log("Customer Category: " + category);