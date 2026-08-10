// Scroll to planner
function scrollToPlanner() {
  document.getElementById("planner").scrollIntoView({
    behavior: "smooth"
  });
}


// Scroll to destinations
function scrollToDestinations() {
  document.getElementById("destinations").scrollIntoView({
    behavior: "smooth"
  });
}


// Search destinations
function searchDestinations() {

  const search =
    document.getElementById("searchBox").value.toLowerCase();

  const cards =
    document.querySelectorAll(".destination-card");

  cards.forEach(function(card) {

    const name =
      card.getAttribute("data-name");

    if (name.includes(search)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });
}


// Generate itinerary
function generateTrip() {

  const destination =
    document.getElementById("destination").value;

  const days =
    Number(document.getElementById("days").value);

  const budget =
    Number(document.getElementById("budget").value);

  const interest =
    document.getElementById("interest").value;

  const result =
    document.getElementById("result");


  if (days < 1 || budget < 1000) {

    result.innerHTML = `
      <div class="itinerary">
        <h3>Please enter valid details.</h3>
        <p>Choose at least 1 day and a budget of ₹1,000 or more.</p>
      </div>
    `;

    return;
  }


  let html = `
    <div class="itinerary">

      <h3>
        Your ${destination} Trip
      </h3>

      <p>
        <strong>${days} days</strong> ·
        Budget ₹${budget.toLocaleString("en-IN")} ·
        ${interest}
      </p>
  `;


  for (let i = 1; i <= days; i++) {

    let activity;

    if (interest === "Food") {
      activity =
        "Explore local food and popular markets.";
    }
    else if (interest === "Nature") {
      activity =
        "Visit scenic locations and enjoy nature.";
    }
    else if (interest === "Adventure") {
      activity =
        "Try an exciting outdoor activity.";
    }
    else if (interest === "Spirituality") {
      activity =
        "Visit important spiritual and cultural places.";
    }
    else if (interest === "Beaches") {
      activity =
        "Explore beaches and enjoy the coastal scenery.";
    }
    else {
      activity =
        "Explore historical monuments and local culture.";
    }


    html += `
      <div class="day">

        <strong>Day ${i}</strong>

        <p>
          ${activity}
        </p>

      </div>
    `;
  }


  html += `
      <p style="margin-top:20px;">
        Estimated daily budget:
        ₹${Math.round(budget / days).toLocaleString("en-IN")}
      </p>

    </div>
  `;


  result.innerHTML = html;
}