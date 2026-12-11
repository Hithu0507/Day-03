let ticketValid = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;
let prohibitedItem = false;
let deadlinePassed = false;

let limit = 0;
let extraCharge = 0;

if (ticketValid == true) {
  if (passportVerified == true) {
    if (prohibitedItem == false) {
      if (deadlinePassed == false) {
        if (flightType == "Domestic") {
          limit = 20;
        } else if (flightType == "International") {
          limit = 30;
        } else {
          console.log("Invalid Flight Type");
        }

        if (limit > 0) {
          if (baggageWeight > limit) {
            extraCharge = Math.ceil(baggageWeight - limit) * 1000;
          }

          console.log("Check-in Successful");
          console.log("Extra Charge: Rs.", extraCharge);
        }
      } else {
        console.log("Check-in Deadline Passed");
      }
    } else {
      console.log("Prohibited Items Found");
    }
  } else {
    console.log("Passport Verification Failed");
  }
} else {
  console.log("Invalid Flight Ticket");
}
