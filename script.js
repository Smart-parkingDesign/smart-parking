
// PARKING SLOT DATA

const parkingSlots = {
    Bike: {
        A1: "available",
        A2: "occupied",
        A3: "available",
        A4: "available",
        A5: "occupied",
        A6: "available"
    },

    Car: {
        C1: "available",
        C2: "occupied",
        C3: "available",
        C4: "available",
        C5: "occupied",
        C6: "available"
    }
};

let selectedSlot = null;
let bookingConfirmed = false;
let bookedVehicle = null;
let bookedSlot = null;


// CHANGE VEHICLE

function changeVehicle() {

    if (bookingConfirmed) {
        alert("Cancel your current booking first.");
        document.getElementById("vehicle").value = bookedVehicle;
        return;
    }

    selectedSlot = null;

    document.getElementById("selectedSlot").value = "";
    document.getElementById("vehicleDisplay").value =
        document.getElementById("vehicle").value;

    document.getElementById("bookingResult").innerHTML = "";

    renderSlots();
    calculateAmount();
}


// DISPLAY SLOTS

function renderSlots() {

    let vehicle = document.getElementById("vehicle").value;

    let container = document.getElementById("slotContainer");

    container.innerHTML = "";

    document.getElementById("slotHeading").innerText =
        vehicle + " Parking Slots";

    let slots = parkingSlots[vehicle];

    for (let slot in slots) {

        let button = document.createElement("button");

        button.innerText = slot;

        button.className = "slot " + slots[slot];

        if (slots[slot] === "occupied") {
            button.disabled = true;
        }

        if (selectedSlot === slot) {
            button.classList.remove("available");
            button.classList.add("selected");
        }

        button.onclick = function() {
            selectSlot(slot);
        };

        container.appendChild(button);
    }

    updateCounts();
}


// SELECT SLOT

function selectSlot(slot) {

    let vehicle = document.getElementById("vehicle").value;

    if (bookingConfirmed) {
        alert("Cancel current booking first.");
        return;
    }

    if (parkingSlots[vehicle][slot] !== "available") {
        alert("Slot is occupied!");
        return;
    }

    selectedSlot = slot;

    document.getElementById("selectedSlot").value = slot;

    renderSlots();
}


// UPDATE COUNTS

function updateCounts() {

    let vehicle = document.getElementById("vehicle").value;

    let slots = Object.values(parkingSlots[vehicle]);

    let available = slots.filter(
        s => s === "available"
    ).length;

    let occupied = slots.filter(
        s => s === "occupied"
    ).length;

    document.getElementById("availableCount").innerText =
        available;

    document.getElementById("occupiedCount").innerText =
        occupied;
}


// CALCULATE AMOUNT

function calculateAmount() {

    let vehicle = document.getElementById("vehicle").value;

    let hours = Number(document.getElementById("hours").value);

    let rate = vehicle === "Bike" ? 20 : 40;

    let amount = hours >= 1 && Number.isInteger(hours)
        ? hours * rate : 0;

    document.getElementById("amount").innerText = amount;
}


// CONFIRM BOOKING

function confirmBooking() {

    if (bookingConfirmed) {
        alert("Booking already exists!");
        return;
    }

    let vehicle = document.getElementById("vehicle").value;

    let hours = Number(document.getElementById("hours").value);

    let amount = Number(document.getElementById("amount").innerText);

    if (!selectedSlot) {
        alert("Please select an available slot!");
        return;
    }

    if (hours < 1 || !Number.isInteger(hours)) {
        alert("Enter valid parking hours!");
        return;
    }

    if (parkingSlots[vehicle][selectedSlot] !== "available") {
        alert("Slot is not available!");
        return;
    }

    bookedVehicle = vehicle;
    bookedSlot = selectedSlot;

    parkingSlots[vehicle][selectedSlot] = "occupied";

    bookingConfirmed = true;

    renderSlots();

    document.getElementById("bookingResult").innerHTML = `
        <h3>Booking Successful!</h3>

        <p>Vehicle: ${vehicle}</p>
        <p>Slot: ${bookedSlot}</p>
        <p>Duration: ${hours} Hours</p>
        <p>Total Amount: ₹${amount}</p>
        <p>Status: Pending Payment</p>

        <button class="payment" onclick="payNow()">
            Proceed to Payment
        </button>

        <button class="cancel" onclick="cancelBooking()">
            Cancel Booking
        </button>
    `;
}


// CANCEL BOOKING

function cancelBooking() {

    if (!bookingConfirmed) return;

    let answer = confirm(
        "Are you sure you want to cancel booking?"
    );

    if (!answer) return;

    parkingSlots[bookedVehicle][bookedSlot] = "available";

    bookingConfirmed = false;

    selectedSlot = null;
    bookedSlot = null;
    bookedVehicle = null;

    document.getElementById("selectedSlot").value = "";

    document.getElementById("bookingResult").innerHTML =
        "<h3>Booking Cancelled Successfully!</h3>";

    renderSlots();

    alert("Booking cancelled!");
}


// PAYMENT

function payNow() {
    alert("Payment gateway will be connected next.");
}


// EMERGENCY EXIT

function emergencyExit() {

    if (confirm("Are you sure you need emergency exit?")) {
        alert("Emergency exit request submitted!");
    }
}


// LOGOUT

function logout() {
    window.location.href = "index.html";
}


// START

document.getElementById("vehicleDisplay").value = "Bike";

renderSlots();
calculateAmount();

