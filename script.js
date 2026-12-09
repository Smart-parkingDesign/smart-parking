
const bikeSlots = ["B1", "B2", "B3", "B4", "B5", "B6"];
const carSlots = ["C1", "C2", "C3", "C4", "C5", "C6"];

let selectedSlot = null;
let currentVehicle = "Bike";

let parkingData = JSON.parse(localStorage.getItem("parkingData")) || {
    Bike: {},
    Car: {}
};

let activeBooking = JSON.parse(localStorage.getItem("activeBooking")) || null;

function saveData() {
    localStorage.setItem("parkingData", JSON.stringify(parkingData));
    localStorage.setItem("activeBooking", JSON.stringify(activeBooking));
}

function changeVehicle() {
    currentVehicle = document.getElementById("vehicle").value;
    selectedSlot = null;

    document.getElementById("selectedSlot").textContent = "None";
    document.getElementById("vehicleDisplay").textContent = currentVehicle;
    document.getElementById("slotHeading").textContent =
        currentVehicle + " Parking Slots";

    document.getElementById("rateInfo").textContent =
        currentVehicle === "Bike" ? "Bike: ₹25/hour" : "Car: ₹60/hour";

    displaySlots();
    calculateAmount();
}

function displaySlots() {
    const container = document.getElementById("slotContainer");
    const slots = currentVehicle === "Bike" ? bikeSlots : carSlots;

    container.innerHTML = "";

    slots.forEach(slot => {
        const button = document.createElement("button");
        button.className = "slot";
        button.textContent = slot;

        if (parkingData[currentVehicle][slot]) {
            button.classList.add("occupied");
            button.textContent = slot + " Occupied";
            button.disabled = true;
        } else {
            if (selectedSlot === slot) {
                button.classList.add("selected");
            }

            button.onclick = () => selectSlot(slot);
        }

        container.appendChild(button);
    });

    updateCounts();
}

function selectSlot(slot) {
    selectedSlot = slot;
    document.getElementById("selectedSlot").textContent = slot;
    displaySlots();
}

function updateCounts() {
    const bikeOccupied = Object.keys(parkingData.Bike).length;
    const carOccupied = Object.keys(parkingData.Car).length;

    document.getElementById("bikeAvailable").textContent =
        bikeSlots.length - bikeOccupied;

    document.getElementById("bikeOccupied").textContent = bikeOccupied;

    document.getElementById("carAvailable").textContent =
        carSlots.length - carOccupied;

    document.getElementById("carOccupied").textContent = carOccupied;
}

function calculateAmount() {
    const startDate = document.getElementById("startDate").value;
    const startTime = document.getElementById("startTime").value;
    const endDate = document.getElementById("endDate").value;
    const endTime = document.getElementById("endTime").value;

    const base = currentVehicle === "Bike" ? 20 : 50;
    const extra = currentVehicle === "Bike" ? 5 : 10;
    const rate = base + extra;

    document.getElementById("baseAmount").textContent = base;
    document.getElementById("extraAmount").textContent = extra;
    document.getElementById("rateInfo").textContent =
        currentVehicle + ": ₹" + rate + "/hour";

    if (!startDate || !startTime || !endDate || !endTime) {
        document.getElementById("duration").textContent = "0";
        document.getElementById("amount").textContent = "0";
        return 0;
    }

    const start = new Date(startDate + "T" + startTime);
    const end = new Date(endDate + "T" + endTime);

    const milliseconds = end - start;

    if (milliseconds <= 0) {
        document.getElementById("duration").textContent = "Invalid";
        document.getElementById("amount").textContent = "0";
        return 0;
    }

    const hours = Math.ceil(milliseconds / (1000 * 60 * 60));
    const total = hours * rate;

    document.getElementById("duration").textContent = hours;
    document.getElementById("amount").textContent = total;

    return total;
}

function confirmBooking() {
    const result = document.getElementById("bookingResult");

    if (!selectedSlot) {
        result.textContent = "Please select a parking slot!";
        return;
    }

    if (activeBooking) {
        result.textContent = "You already have an active booking. Cancel it first.";
        return;
    }

    const startDate = document.getElementById("startDate").value;
    const startTime = document.getElementById("startTime").value;
    const endDate = document.getElementById("endDate").value;
    const endTime = document.getElementById("endTime").value;

    if (!startDate || !startTime || !endDate || !endTime) {
        result.textContent = "Please select parking date and time.";
        return;
    }

    const total = calculateAmount();

    if (total <= 0) {
        result.textContent = "Please enter a valid exit date and time.";
        return;
    }

    if (parkingData[currentVehicle][selectedSlot]) {
        result.textContent = "This slot is already occupied!";
        return;
    }

    const booking = {
        vehicle: currentVehicle,
        slot: selectedSlot,
        startDate,
        startTime,
        endDate,
        endTime,
        amount: total
    };

    parkingData[currentVehicle][selectedSlot] = booking;
    activeBooking = booking;

    saveData();
    displaySlots();

    result.textContent =
        "Booking Successful! Slot: " + selectedSlot +
        " | Amount: ₹" + total;
}

function cancelBooking() {
    const result = document.getElementById("bookingResult");

    if (!activeBooking) {
        result.textContent = "No active booking found.";
        return;
    }

    delete parkingData[activeBooking.vehicle][activeBooking.slot];
    activeBooking = null;
    selectedSlot = null;

    saveData();
    changeVehicle();

    result.textContent = "Booking cancelled successfully.";
}

function emergencyExit() {
    if (!activeBooking) {
        document.getElementById("bookingResult").textContent =
            "No active booking found.";
        return;
    }

    delete parkingData[activeBooking.vehicle][activeBooking.slot];
    activeBooking = null;
    selectedSlot = null;

    saveData();
    changeVehicle();

    document.getElementById("bookingResult").textContent =
        "Emergency exit completed. Slot is now available.";
}

function logout() {
    window.location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", function() {
    ["startDate", "startTime", "endDate", "endTime"].forEach(id => {
        document.getElementById(id).addEventListener("input", calculateAmount);
    });

    displaySlots();
    calculateAmount();
});
