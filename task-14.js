let crop = "Rice";
let quantity = 100;
let grade = "A";
let highMoisture = false;
let lowDemand = true;

let price = 0;
let total = 0;

if (crop == "Rice") {
  price = 100;
} else if (crop == "Corn") {
  price = 80;
} else if (crop == "Vegetables") {
  price = 60;
} else {
  console.log("Invalid Crop Type");
}

if (price > 0) {
  total = price * quantity;

  if (grade == "A") {
    total = total + (total * 20) / 100;
  } else if (grade == "B") {
    total = total;
  } else if (grade == "C") {
    total = total - (total * 20) / 100;
  } else {
    console.log("Invalid Grade");
  }

  if (grade == "A" || grade == "B" || grade == "C") {
    if (highMoisture == true) {
      total = total - (total * 10) / 100;
    }

    if (lowDemand == true) {
      total = total - (total * 10) / 100;
    }

    console.log("Final Amount: Rs.", total);
  }
}
