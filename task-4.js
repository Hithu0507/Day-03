let weight = 3;
let international = true;
let restrictedItem = false;
let charge = 0;

if (restrictedItem == true) {
  console.log("Delivery Rejected");
} else {
  if (weight <= 1) {
    charge = 200;
  } else if (weight <= 5) {
    charge = 500;
  } else if (weight <= 10) {
    charge = 1000;
  } else {
    charge = 1500;
  }

  if (international == true) {
    charge = charge + 2000;
  }

  console.log("Courier Charge: Rs.", charge);
}
