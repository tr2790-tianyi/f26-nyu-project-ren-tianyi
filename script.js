// =========================================================
// CraftNow – script.js
// Assignment 6: build the project cards from a data array
// =========================================================


// ---------- 1. DATA ----------
// Each object is one DIY project. Times and costs are sample
// estimates for the course project, not verified real data.
// For now the list is already filtered for the example preferences
// (up to 60 min, up to $25, beginner, owns beads + cord), and
// projects you can start right away come first.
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
  }
];

// The project whose guide is shown in section 03
const viewingProjectId = "pearl-phone-charm";

// Debugging: open the browser Console to see the array
console.log("Projects:", projects);


// ---------- 2. HELPER FUNCTION ----------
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


// ---------- 3. BUILD THE CARDS ----------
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


// ---------- 4. UPDATE THE PROJECT COUNT ----------
// "6 projects · Up to 60 min ..." uses the real length of the array
const projectCount = document.getElementById("project-count");
projectCount.textContent = projects.length;