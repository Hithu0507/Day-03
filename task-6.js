let vehicle = "Car";
let engineProblem = true;
let spareParts = true;
let warranty = true;

let cost = 0;

if (vehicle == "Car") {
  cost = 5000;
} else if (vehicle == "Bike") {
  cost = 2000;
} else if (vehicle == "Van") {
  cost = 7000;
} else {
  console.log("Invalid Vehicle Type");
}

if (vehicle == "Car" || vehicle == "Bike" || vehicle == "Van") {
  if (engineProblem == true) {
    cost = cost + 3000;
  }

  if (spareParts == true) {
    cost = cost + 2000;
  }

  if (warranty == true) {
    cost = cost - 5000;
  }

  console.log("Final Service Cost: Rs.", cost);
}
