let category = "Gold";
let quantity = 3;
let age = 20;
let ticketsAvailable = true;
let price = 0;
let total = 0;

if (category == "Silver") {
  price = 2000;
} else if (category == "Gold") {
  price = 5000;
} else if (category == "Platinum") {
  price = 10000;
} else if (category == "VIP") {
  price = 15000;
} else {
  console.log("Invalid Ticket Category");
}

if (price > 0) {
  if (ticketsAvailable == true) {
    if (quantity >= 1 && quantity <= 5) {
      if (category == "VIP" && age < 18) {
        console.log("VIP Ticket Requires 18 Years");
      } else {
        total = price * quantity;

        if (quantity >= 3) {
          total = total - (total * 5) / 100;
        }

        console.log("Total Amount: Rs.", total);
      }
    } else {
      console.log("Maximum 5 Tickets Only");
    }
  } else {
    console.log("Tickets Not Available");
  }
}
