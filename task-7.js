let membership = "Premium";
let active = true;
let borrowedBooks = 3;
let overdueBooks = false;
let bookAvailable = true;

let limit = 0;

if (membership == "Basic") {
  limit = 2;
} else if (membership == "Premium") {
  limit = 5;
} else if (membership == "Gold") {
  limit = 10;
} else {
  console.log("Invalid Membership");
}

if (limit > 0) {
  if (active == true) {
    if (borrowedBooks < limit) {
      if (overdueBooks == false) {
        if (bookAvailable == true) {
          console.log("Book Issued Successfully");
        } else {
          console.log("Book Not Available");
        }
      } else {
        console.log("You Have Overdue Books");
      }
    } else {
      console.log("Borrowing Limit Reached");
    }
  } else {
    console.log("Membership Not Active");
  }
}
