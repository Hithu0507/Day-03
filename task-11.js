let age = 25;
let degree = true;
let experience = 1;
let technicalScore = 80;
let communicationScore = 70;
let interview = true;
let hrApproval = true;

if (age >= 21 && age <= 35) {
  if (degree == true) {
    if (experience >= 2) {
      if (technicalScore >= 70) {
        if (communicationScore >= 60) {
          if (interview == true) {
            if (hrApproval == true) {
              console.log("Candidate Selected");
            } else {
              console.log("HR Approval Rejected");
            }
          } else {
            console.log("Interview Not Completed");
          }
        } else {
          console.log("Low Communication Score");
        }
      } else {
        console.log("Low Technical Score");
      }
    } else {
      console.log("Insufficient Experience");
    }
  } else {
    console.log("Degree Not Completed");
  }
} else {
  console.log("Age Not Eligible");
}
