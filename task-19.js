let material = "Cement";
let quantity = 100;
let stock = 200;

let supplierVerified = true;
let qualityApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproval = true;

let price = 0;
let total = 0;

if (material == "Cement") {
  price = 1200;
} else if (material == "Steel") {
  price = 5000;
} else if (material == "Sand") {
  price = 1000;
} else if (material == "Bricks") {
  price = 50;
} else {
  console.log("Invalid Material Type");
}

if (price > 0) {
  if (quantity <= stock) {
    if (supplierVerified == true) {
      if (qualityApproved == true) {
        if (vehicleAvailable == true) {
          if (managerApproval == true) {
            total = quantity * price;

            if (urgentDelivery == true) {
              total = total + (total * 15) / 100;
            }

            console.log("Order Approved");
            console.log("Total Cost: Rs.", total);
          } else {
            console.log("Manager Approval Required");
          }
        } else {
          console.log("Delivery Vehicle Not Available");
        }
      } else {
        console.log("Quality Certificate Not Approved");
      }
    } else {
      console.log("Supplier Not Verified");
    }
  } else {
    console.log("Insufficient Material Stock");
  }
}
