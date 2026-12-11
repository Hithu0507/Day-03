let admission = true;
let serviceArea = true;
let routeAvailable = true;
let seatAvailable = true;
let feePaid = true;
let pickupAssigned = true;

if (admission == true) {
  if (serviceArea == true) {
    if (routeAvailable == true) {
      if (seatAvailable == true) {
        if (feePaid == true) {
          if (pickupAssigned == true) {
            console.log("Transport Registration Confirmed");
          } else {
            console.log("Pickup Point Not Assigned");
          }
        } else {
          console.log("Transport Fee Not Paid");
        }
      } else {
        console.log("No Seats Available");
      }
    } else {
      console.log("Route Not Available");
    }
  } else {
    console.log("Location Outside Service Area");
  }
} else {
  console.log("School Admission Not Active");
}
