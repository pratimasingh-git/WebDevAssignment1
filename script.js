// Get Elements
const form = document.getElementById("eventForm");
const eventsList = document.getElementById("eventsList");
const clearBtn = document.getElementById("clearEvents");
const sampleBtn = document.getElementById("sampleEvents");
const keyDisplay = document.getElementById("keyPressed");

// Prevent page refresh + Add Event
form.addEventListener("submit", function (e) {
    e.preventDefault(); // 🚀 STOP REFRESH

    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;

    addEvent(title, date, category, description);

    form.reset();
});

// Function to Add Event to DOM
function addEvent(title, date, category, description) {

    // Remove empty message
    const empty = document.querySelector(".empty");
    if (empty) empty.remove();

    const eventDiv = document.createElement("div");
    eventDiv.classList.add("event");

    eventDiv.innerHTML = `
        <h3>${title}</h3>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Category:</strong> ${category}</p>
        <p>${description}</p>
    `;

    eventsList.appendChild(eventDiv);
}

// Clear All Events
clearBtn.addEventListener("click", function () {
    eventsList.innerHTML = `<p class="empty">No events yet. Add your first event!</p>`;
});

// Add Sample Events
sampleBtn.addEventListener("click", function () {

    eventsList.innerHTML = "";

    addEvent("Design Workshop", "2026-04-05", "Workshop", "Hands-on UI/UX workshop.");
    addEvent("Startup Meetup", "2026-05-15", "Meetup", "Networking event for founders.");
});

// DOM Manipulation Demo (Key Press)
document.addEventListener("keydown", function (e) {
    keyDisplay.textContent = e.key;
});
