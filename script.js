// =========================================================
// CraftNow – script.js
// Assignment 6: build the project cards from a data array
// Assignment 8: filter the cards by the time the user has
// =========================================================

console.log("script.js is connected");


// ---------- 1. DATA ----------
// Each object is one DIY project. Times and costs are sample
// estimates for the course project, not verified real data.
// Every project here fits "up to $25" and a beginner level.
// Time is filtered by the user's choice (see STATE below).
// Projects you can start right away come first.
//
// materialStatus:
//   "ready"   = the user already has everything
//   "missing" = the user has some materials, needs a few more
//   "needs"   = the user needs to buy all the materials
const projects = [
  {
    id: "beaded-bracelet",
    title: "Colorful Beaded Bracelet",
    category: "Beaded jewelry",
    timeMinutes: 20,
    estimatedCost: 5,
    difficulty: "First time",
    materialStatus: "ready",
    missingCount: 0,
    missingCost: 0
  },
  {
    id: "beaded-keychain",
    title: "Beaded Keychain",
    category: "Keychains",
    timeMinutes: 15,
    estimatedCost: 4,
    difficulty: "First time",
    materialStatus: "ready",
    missingCount: 0,
    missingCost: 0
  },
  {
    id: "pearl-phone-charm",
    title: "Pearl Phone Charm",
    category: "Phone charms",
    timeMinutes: 45,
    estimatedCost: 15,
    difficulty: "Beginner",
    materialStatus: "missing",
    missingCount: 2,
    missingCost: 6
  },
  {
    id: "wire-ring",
    title: "Simple Wire Ring",
    category: "Beaded jewelry",
    timeMinutes: 30,
    estimatedCost: 6,
    difficulty: "Beginner",
    materialStatus: "missing",
    missingCount: 1,
    missingCost: 3
  },
  {
    id: "beaded-coin-pouch",
    title: "Beaded Coin Pouch",
    category: "Sewing",
    timeMinutes: 75,
    estimatedCost: 12,
    difficulty: "Beginner",
    materialStatus: "missing",
    missingCount: 2,
    missingCost: 9
  },
  {
    id: "pixel-art-coaster",
    title: "Pixel Art Coaster",
    category: "Fuse beads",
    timeMinutes: 30,
    estimatedCost: 12,
    difficulty: "First time",
    materialStatus: "needs",
    missingCount: 3,
    missingCost: 12
  },
  {
    id: "felt-card-holder",
    title: "Felt Card Holder",
    category: "Sewing",
    timeMinutes: 50,
    estimatedCost: 10,
    difficulty: "Beginner",
    materialStatus: "needs",
    missingCount: 3,
    missingCost: 10
  },
  {
    id: "macrame-plant-hanger",
    title: "Macramé Plant Hanger",
    category: "Home decor",
    timeMinutes: 90,
    estimatedCost: 14,
    difficulty: "Beginner",
    materialStatus: "needs",
    missingCount: 2,
    missingCost: 14
  }
];

// The project whose guide is shown in section 03
const viewingProjectId = "pearl-phone-charm";

// Debugging: open the browser Console to see the array
console.log("Projects:", projects);


// ---------- 2. STATE ----------
// maxMinutes: users only want to see projects that fit the time they have today
let maxMinutes = 60;


// ---------- 3. HELPER FUNCTION ----------
// Turns a project's material info into the text and class
// for its badge and its "material status" line.
function getMaterialInfo(project) {
  if (project.materialStatus === "ready") {
    return {
      badgeText: "Ready now",
      badgeClass: "badge-ready",
      statusText: "You have everything · $0 more"
    };
  }

  if (project.materialStatus === "missing") {
    // "1 item" vs "2 items"
    let itemWord = "items";
    if (project.missingCount === 1) {
      itemWord = "item";
    }
    return {
      badgeText: project.missingCount + " " + itemWord + " missing",
      badgeClass: "badge-missing",
      statusText: "Missing " + project.missingCount + " " + itemWord + " · Est. $" + project.missingCost + " more"
    };
  }

  // materialStatus is "needs"
  return {
    badgeText: "Needs supplies",
    badgeClass: "badge-missing",
    statusText: "Needs all supplies · Est. $" + project.missingCost
  };
}


// ---------- 4. BUILD THE CARDS (runs once) ----------
// Get the empty container from index.html
const projectList = document.getElementById("project-list");

// Loop through every project and create one card for each
projects.forEach(function (project) {
  const materialInfo = getMaterialInfo(project);
  const isViewing = project.id === viewingProjectId;

  // Card wrapper: <article class="project-card">
  const card = document.createElement("article");
  card.classList.add("project-card");
  if (isViewing) {
    card.classList.add("is-viewing");
  }

  // Remember how long this project takes, so the filter can read it later
  // (this adds data-minutes="20" to the card's HTML)
  card.dataset.minutes = project.timeMinutes;

  // Badge row: <div class="badge-row"> holds one or two badges side by side
  const badgeRow = document.createElement("div");
  badgeRow.classList.add("badge-row");
  card.appendChild(badgeRow);

  // Badge: <p class="badge badge-ready">Ready now</p>
  const badge = document.createElement("p");
  badge.classList.add("badge", materialInfo.badgeClass);
  badge.textContent = materialInfo.badgeText;
  badgeRow.appendChild(badge);

  // Extra tag for the card shown in the guide below
  if (isViewing) {
    const viewingTag = document.createElement("p");
    viewingTag.classList.add("badge", "badge-viewing");
    viewingTag.textContent = "Viewing below";
    badgeRow.appendChild(viewingTag);
  }

  // Title: <h3>Colorful Beaded Bracelet</h3>
  const title = document.createElement("h3");
  title.textContent = project.title;
  card.appendChild(title);

  // Meta line: <p>20 min · Est. $5 · First time</p>
  const meta = document.createElement("p");
  meta.textContent = project.timeMinutes + " min · Est. $" + project.estimatedCost + " · " + project.difficulty;
  card.appendChild(meta);

  // Material status: <p class="material-status">...</p>
  const status = document.createElement("p");
  status.classList.add("material-status");
  status.textContent = materialInfo.statusText;
  card.appendChild(status);

  // Button: <a href="#guide" class="button button-secondary">View Project</a>
  const button = document.createElement("a");
  button.setAttribute("href", "#guide");
  button.classList.add("button", "button-secondary");
  if (isViewing) {
    button.textContent = "Viewing guide ↓";
  } else {
    button.textContent = "View Project";
  }
  card.appendChild(button);

  // Put the finished card into the container
  projectList.appendChild(card);
});


// ---------- 5. UPDATE THE PAGE FROM THE STATE ----------
const projectCount = document.getElementById("project-count");
const timeSummary = document.getElementById("time-summary");

// Shows the cards that fit in maxMinutes and hides the rest
function showMatchingProjects() {
  const cards = document.querySelectorAll(".project-card");
  let visibleCount = 0;

  cards.forEach(function (card) {
    const minutes = Number(card.dataset.minutes);

    // The if/else reads the state and decides what the user sees
    if (minutes <= maxMinutes) {
      card.classList.remove("is-hidden");
      visibleCount = visibleCount + 1;
    } else {
      card.classList.add("is-hidden");
    }
  });

  // Update the summary line: "4 projects · Up to 30 min ..."
  projectCount.textContent = visibleCount;
  timeSummary.textContent = maxMinutes;
}

// Run once at the start, so the page matches the starting value (60 min)
showMatchingProjects();


// ---------- 6. USER ACTION: "Find My Projects" ----------
const findButton = document.getElementById("find-button");

findButton.addEventListener("click", function () {
  // Read which time option is selected right now (30, 60 or 120)
  const checkedTime = document.querySelector('input[name="time"]:checked');

  // Change the state. The value is text ("30"), so Number() turns it into 30
  maxMinutes = Number(checkedTime.value);
  console.log("maxMinutes:", maxMinutes);

  // Update the page from the new state
  showMatchingProjects();

  // Scroll down so the user can see the results change
  document.getElementById("matches").scrollIntoView({ behavior: "smooth" });
});