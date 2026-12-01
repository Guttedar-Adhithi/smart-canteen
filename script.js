
// SMART CANTEEN - FOOD WASTE MANAGEMENT SYSTEM

// Store food records
let foodData = JSON.parse(
    localStorage.getItem("foodRecords") || "[]"
);

// Save data in browser
function saveData() {
    localStorage.setItem(
        "foodRecords",
        JSON.stringify(foodData)
    );
}

// Add food details
document.getElementById("foodForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("foodName").value.trim();

    let students = Number(
        document.getElementById("students").value
    );

    let prepared = Number(
        document.getElementById("foodPrepared").value
    );

    let leftover = Number(
        document.getElementById("foodLeftover").value
    );

    // Validate inputs
    if (
        !name ||
        !Number.isInteger(students) ||
        students <= 0 ||
        !Number.isFinite(prepared) ||
        prepared <= 0 ||
        !Number.isFinite(leftover) ||
        leftover < 0 ||
        leftover > prepared
    ) {
        alert("Please enter valid food details!");
        return;
    }

    // Calculate consumed food
    let consumed = prepared - leftover;

    // Create record
    let record = {
        name: name,
        students: students,
        prepared: prepared,
        consumed: consumed,
        leftover: leftover,
        date: new Date().toLocaleDateString()
    };

    // Add record
    foodData.push(record);

    saveData();

    updateDashboard();

    // Clear form
    document.getElementById("foodForm").reset();

    alert("Food details saved successfully!");
});

// Update dashboard
function updateDashboard() {

    let totalPrepared = 0;
    let totalConsumed = 0;
    let totalWasted = 0;

    foodData.forEach(function(item) {

        totalPrepared += item.prepared;
        totalConsumed += item.consumed;
        totalWasted += item.leftover;

    });

    // Calculate waste percentage
    let percentage = totalPrepared > 0
        ? (totalWasted / totalPrepared) * 100
        : 0;

    // Display dashboard values
    document.getElementById("prepared").innerText =
        totalPrepared.toFixed(2) + " kg";

    document.getElementById("consumed").innerText =
        totalConsumed.toFixed(2) + " kg";

    document.getElementById("wasted").innerText =
        totalWasted.toFixed(2) + " kg";

    document.getElementById("percentage").innerText =
        percentage.toFixed(1) + "%";

    // Update progress bar
    document.getElementById("wasteBar").style.width =
        Math.min(percentage, 100) + "%";

    // Update message
    document.getElementById("wasteMessage").innerText =
        foodData.length === 0
        ? "No records yet."
        : "Your canteen wasted " +
          percentage.toFixed(1) +
          "% of the prepared food.";

    displayRecords();
}

// Display food records
function displayRecords() {

    let recordsDiv = document.getElementById("records");

    recordsDiv.innerHTML = "";

    if (foodData.length === 0) {
        recordsDiv.innerText = "No records available.";
        return;
    }

    foodData.slice().reverse().forEach(function(item) {

        let div = document.createElement("div");

        let title = document.createElement("strong");
        title.textContent = item.name;

        let details = document.createElement("p");
        details.textContent =
            "Date: " + item.date +
            " | Students: " + item.students +
            " | Prepared: " + item.prepared + " kg" +
            " | Consumed: " + item.consumed + " kg" +
            " | Leftover: " + item.leftover + " kg";

        div.appendChild(title);
        div.appendChild(details);

        recordsDiv.appendChild(div);

    });
}

// Predict tomorrow's food demand
function predictDemand() {

    let prediction = document.getElementById("prediction");

    if (foodData.length === 0) {

        prediction.innerText =
            "Please add food records first.";

        return;
    }

    let totalConsumed = 0;

    foodData.forEach(function(item) {
        totalConsumed += item.consumed;
    });

    // Calculate average consumption
    let average = totalConsumed / foodData.length;

    // Add 5% safety buffer
    let estimatedDemand = average * 1.05;

    prediction.innerText =
        "Estimated food requirement for tomorrow: " +
        estimatedDemand.toFixed(2) +
        " kg. This is a basic estimate based on historical average consumption with a 5% buffer.";
}

// Initial dashboard loading
updateDashboard();

