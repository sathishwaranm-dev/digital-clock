let is24Hour = true;

function toggleFormat() {

    is24Hour = !is24Hour;

    const btn = document.getElementById("toggleBtn");

    if (is24Hour) {
        btn.textContent = "Switch to 12-Hour Format";
    }
    else {
        btn.textContent = "Switch to 24-Hour Format";
    }

    displayTime();
}

function displayTime() {

    const time = new Date();

    let hour = time.getHours();
    let minute = time.getMinutes();
    let second = time.getSeconds();

    const ampmElement = document.getElementById("ampm");

    if (!is24Hour) {

        let period = hour >= 12 ? "PM" : "AM";

        if (hour > 12) {
            hour -= 12;
        }

        if (hour === 0) {
            hour = 12;
        }

        ampmElement.textContent = period;
    }
    else {
        ampmElement.textContent = "";
    }

    hour = String(hour).padStart(2, "0");
    minute = String(minute).padStart(2, "0");
    second = String(second).padStart(2, "0");

    document.getElementById("hr").textContent = hour;
    document.getElementById("min").textContent = minute;
    document.getElementById("sec").textContent = second;
}

displayTime();

setInterval(displayTime, 1000);