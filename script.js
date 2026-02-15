
let flights = JSON.parse(localStorage.getItem("flights")) || [];

const form = document.getElementById("flightForm");
const table = document.getElementById("flightTable");
const totalHoursDisplay = document.getElementById("totalHours");

function renderFlights() {
    table.innerHTML = "";
    let total = 0;

    flights.forEach(flight => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${flight.date}</td>
            <td>${flight.aircraft}</td>
            <td>${flight.route}</td>
            <td>${flight.duration}</td>
        `;
        table.appendChild(row);
        total += parseFloat(flight.duration);
    });

    totalHoursDisplay.textContent = total.toFixed(1);
    localStorage.setItem("flights", JSON.stringify(flights));
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const newFlight = {
        date: document.getElementById("date").value,
        aircraft: document.getElementById("aircraft").value,
        route: document.getElementById("route").value,
        duration: document.getElementById("duration").value
    };

    flights.push(newFlight);
    form.reset();
    renderFlights();
});

renderFlights();

