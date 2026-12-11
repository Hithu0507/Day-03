let people = 4;
let tableAvailable = true;
let reservationTime = 19;

if (reservationTime >= 10 && reservationTime <= 22) {
  if (tableAvailable == true) {
    if (people >= 1 && people <= 2) {
      console.log("Small Table");
    } else if (people <= 5) {
      console.log("Medium Table");
    } else if (people <= 10) {
      console.log("Large Table");
    } else if (people > 10) {
      console.log("Group Reservation");
    } else {
      console.log("Invalid Number of People");
    }

    console.log("Reservation Successful");
  } else {
    console.log("Table Not Available");
  }
} else {
  console.log("Restaurant Closed");
}
