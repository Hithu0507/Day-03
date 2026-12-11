let plan = "Monthly";
let trainer = true;
let locker = true;
let paymentSuccess = true;
let activeMembership = true;

let amount = 0;

if (plan == "Monthly") {
  amount = 3000;
} else if (plan == "Quarterly") {
  amount = 8000;
} else if (plan == "Annual") {
  amount = 25000;
} else {
  console.log("Invalid Membership Plan");
}

if (amount > 0) {
  if (paymentSuccess == true) {
    if (trainer == true) {
      amount = amount + 5000;
    }

    if (locker == true) {
      amount = amount + 1000;
    }

    if (activeMembership == true) {
      console.log("Membership Renewal");
    } else {
      console.log("New Membership");
    }

    console.log("Final Amount: Rs.", amount);
  } else {
    console.log("Payment Failed");
  }
}
