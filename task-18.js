let walletActive = true;
let pinCorrect = true;
let wrongAttempts = 0;

let amount = 60000;
let otpRequired = true;
let otpCorrect = true;

let balance = 100000;
let dailyLimit = 100000;
let todaySpent = 20000;

if (wrongAttempts >= 3) {
  console.log("Wallet Temporarily Blocked");
} else if (walletActive == false) {
  console.log("Wallet Not Active");
} else if (pinCorrect == false) {
  console.log("Incorrect PIN");
} else {
  if (amount > 50000) {
    if (otpRequired == true && otpCorrect == false) {
      console.log("OTP Verification Failed");
    } else {
      if (amount <= balance) {
        if (todaySpent + amount <= dailyLimit) {
          console.log("Transaction Successful");
        } else {
          console.log("Daily Limit Exceeded");
        }
      } else {
        console.log("Insufficient Balance");
      }
    }
  } else {
    if (amount <= balance) {
      if (todaySpent + amount <= dailyLimit) {
        console.log("Transaction Successful");
      } else {
        console.log("Daily Limit Exceeded");
      }
    } else {
      console.log("Insufficient Balance");
    }
  }
}
