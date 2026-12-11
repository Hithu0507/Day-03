let signal = "Green";
let emergency = false;
let pedestrian = true;
let policeOverride = false;

if (policeOverride == true) {
  console.log("Follow Traffic Police Instruction");
} else if (emergency == true) {
  console.log("Give Priority to Emergency Vehicle");
} else if (pedestrian == true) {
  console.log("Stop Vehicles");
} else if (signal == "Red") {
  console.log("Stop");
} else if (signal == "Yellow") {
  console.log("Prepare to Stop");
} else if (signal == "Green") {
  console.log("Move");
} else {
  console.log("Invalid Signal");
}
