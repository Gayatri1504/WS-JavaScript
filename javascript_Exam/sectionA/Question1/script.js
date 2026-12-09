let units = Number(prompt("Enter the number of electricity units consumed:"));

let charges = 0;
let surcharge = 0;


if (units <= 100) {
  charges = units * 2;
} else if (units <= 200) {
  charges = (100 * 2) + ((units - 100) * 3);
} else {
  charges = (100 * 2) + (100 * 3) + ((units - 200) * 5);
}

if (charges > 1000) {
  surcharge = charges * 0.05;
}

let finalBill = charges + surcharge;

console.log("Units consumed: " + units);
console.log("Electricity charges: ₹" + charges);
console.log("Surcharge: ₹" + surcharge);
console.log("Final bill amount: ₹" + finalBill);