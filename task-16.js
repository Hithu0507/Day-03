let fault = "Transformer";
let affectedCustomers = 100;
let hospitalAffected = true;
let backupPower = true;
let technicianAvailable = false;

console.log("Affected Customers:", affectedCustomers);

if (hospitalAffected == true) {
    console.log("Highest Priority Incident");
}
else {
    console.log("Normal Priority Incident");
}

if (backupPower == true) {
    console.log("Temporary Power Supply Provided");
}

if (technicianAvailable == false) {
    console.log("Maintenance Request Created");
}
else {

    if (fault == "Transformer") {
        console.log("Specialist Technician Required");
    }
    else if (fault == "Cable") {
        console.log("Repair Team Required");
    }
    else if (fault == "Meter") {
        console.log("Meter Repair Required");
    }
    else {
        console.log("Invalid Fault Type");
    }
}