let vehicleAge = 6;
let accident = true;
let noClaimBonus = true;
let documentsValid = true;

let premium = 0;

if (documentsValid == false) {
  console.log("Insurance Renewal Rejected");
} else {
  if (vehicleAge < 5) {
    premium = 10000;
  } else if (vehicleAge <= 10) {
    premium = 15000;
  } else {
    premium = 20000;
  }

  if (accident == true) {
    premium = premium + (premium * 15) / 100;
  }

  if (noClaimBonus == true) {
    premium = premium - (premium * 10) / 100;
  }

  console.log("Final Insurance Premium: Rs.", premium);
}
