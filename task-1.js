let age = 10;
let ticketPrice = 2000;
let availableSeats = 5;
let travelDate = "Valid";

let finalPrice = 0;


if (availableSeats > 0) {

  if (travelDate == "Valid") {
    
    if (age < 5) {
      finalPrice = 0;
    } else if (age <= 12) {
      finalPrice = ticketPrice / 2;
    } else {
      finalPrice = ticketPrice;
    }

    console.log("Booking Successful");
    console.log("Passenger Age:", age);
    console.log("Ticket Price:", finalPrice);
  } else {
    console.log("Invalid Travel Date");
  }
} else {
  console.log("No Seats Available");
}
