// =========================================================
// CraftNow – script.js
// Assignment 6: project data array
// Assignment 8: state + click handler
// Assignment 9: render() draws the project list from the state
// =========================================================

console.log("script.js is connected");


// ---------- 1. DATA ----------
// Each object is one DIY project. Times and costs are sample
// estimates for the course project, not verified real data.
// Every project here is beginner-friendly. Time and budget are
// filtered by the user's choices (see STATE below).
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
  },
  {
    id: "embroidery-hoop-art",
    title: "Mini Embroidery Hoop Art",
    category: "Home decor",
    timeMinutes: 60,
    estimatedCost: 28,
    difficulty: "Beginner",
    materialStatus: "needs",
    missingCount: 3,
    missingCost: 28
  },
  {
    id: "leather-card-wallet",
    title: "Leather Card Wallet",
    category: "Card holders",
    timeMinutes: 90,
    estimatedCost: 32,
    difficulty: "Beginner",
    materialStatus: "needs",
    missingCount: 3,
    missingCost: 32
  }
];

// The project whose guide is shown in section 03
const viewingProjectId = "pearl-phone-charm";

// Debugging: open the browser Console to see the array
console.log("Projects:", projects);


// ---------- 2. STATE ----------
// maxMinutes: users only want projects that fit the time they have today
let maxMinutes = 60;

// maxBudget: users only want projects they can afford right now
let maxBudget = 25;


// ---------- 3. PAGE ELEMENTS (found once) ----------
const projectList = document.getElementById("project-list");
const projectCount = document.getElementById("project-count");
const timeSummary = document.getElementById("time-summary");
const budgetSummary = document.getElementById("budget-summary");
const findButton = document.getElementById("find-button");
const matchesSection = document.getElementById("matches");


// ---------- 4. HELPER FUNCTIONS ----------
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

// Builds one project card (the same card as Assignment 6) and gives it back.
// render() calls this for every project that should be on screen.
function createProjectCard(project) {
  const materialInfo = getMaterialInfo(project);
  const isViewing = project.id === viewingProjectId;

  // Card wrapper: <article class="project-card">
  const card = document.createElement("article");
  card.classList.add("project-card");
  if (isViewing) {
    card.classList.add("is-viewing");
  }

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

  return card;
}


// ---------- 5. RENDER ----------
// render: draws the project cards that fit the time and budget, plus the summary line
function render() {
  // 1. Clear the old cards, so nothing is added twice
  projectList.innerHTML = "";

  // 2. Loop over the projects, and decide what to do with each one
  let shown = 0;
  projects.forEach(function (project) {
    // The if reads the state: only draw projects that fit BOTH the time and the budget
    if (project.timeMinutes <= maxMinutes && project.estimatedCost <= maxBudget) {
      projectList.appendChild(createProjectCard(project));
      shown = shown + 1;
    }
  });

  // 3. Work out everything else the user sees, from the state
  projectCount.textContent = "Showing " + shown + " of " + projects.length;
  timeSummary.textContent = maxMinutes;
  budgetSummary.textContent = maxBudget;
}


// ---------- 6. USER ACTION: "Find My Projects" ----------
// The handler only changes the state, then calls render()
findButton.addEventListener("click", function () {
  // Read which options are selected right now
  const checkedTime = document.querySelector('input[name="time"]:checked');
  const checkedBudget = document.querySelector('input[name="budget"]:checked');

  // Change the state (Number() turns the text "30" into the number 30)
  maxMinutes = Number(checkedTime.value);
  maxBudget = Number(checkedBudget.value);
  console.log("maxMinutes:", maxMinutes, "maxBudget:", maxBudget);

  // Redraw the page from the new state
  render();

  // This doesn't draw anything: it only scrolls so the user can see the new results
  matchesSection.scrollIntoView({ behavior: "smooth" });
});


// ---------- 7. FIRST DRAW ----------
// Draw the starting screen from the starting state (60 min, $25)
render();