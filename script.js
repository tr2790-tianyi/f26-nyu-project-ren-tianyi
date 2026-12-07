// =========================================================
// CraftNow – script.js
// Assignment 6: project data array
// Assignment 8: state + click handler
// Assignment 9: render() draws the page from the state
// Assignment 10: "change" event + functions that answer questions
// Assignment 11: materials, project guide and phone menu, all drawn by render()
// =========================================================

console.log("script.js is connected");


// ---------- 1. DATA ----------
// Each object is one DIY project. Times, costs and materials are sample
// estimates for the course project, not verified real data.
// estimatedCost = the total of all its materials.
//
// materials: everything the project needs.
//   key = matches a checkbox in "What do you already have?" (beads, cord, fabric, wire, fuse-beads)
//   key: null = something most people don't have at home, so it always counts as missing
const projects = [
  {
    id: "beaded-bracelet",
    title: "Colorful Beaded Bracelet",
    category: "Beaded jewelry",
    timeMinutes: 20,
    estimatedCost: 5,
    difficulty: "First time",
    description: "A stretchy bracelet you can finish in one sitting. Pick colors you'd actually wear.",
    image: null,
    materials: [
      { name: "Beads", key: "beads", cost: 3 },
      { name: "Elastic cord", key: "cord", cost: 2 }
    ],
    steps: [
      "Cut about 25 cm of elastic cord.",
      "Thread the beads in the color order you like.",
      "Tie a tight double knot and trim the ends."
    ]
  },
  {
    id: "beaded-keychain",
    title: "Beaded Keychain",
    category: "Keychains",
    timeMinutes: 15,
    estimatedCost: 4,
    difficulty: "First time",
    description: "A small beaded charm for your keys or bag. A good way to use leftover beads.",
    image: null,
    materials: [
      { name: "Beads", key: "beads", cost: 2 },
      { name: "Cord", key: "cord", cost: 1 },
      { name: "Keyring", key: null, cost: 1 }
    ],
    steps: [
      "Cut about 20 cm of cord and fold it in half.",
      "Thread beads onto both ends of the cord together.",
      "Loop the cord through the keyring and knot it tightly."
    ]
  },
  {
    id: "pearl-phone-charm",
    title: "Pearl Phone Charm",
    category: "Phone charms",
    timeMinutes: 45,
    estimatedCost: 15,
    difficulty: "Beginner",
    description: "A simple, wearable wrist charm for your phone. Choose your own bead colors and make it yours.",
    image: "assets/images/pearl-phone-charm.jpg",
    imageAlt: "A pearl phone charm with small gold beads and a white cord",
    materials: [
      { name: "Pearl beads", key: "beads", cost: 7 },
      { name: "Cord", key: "cord", cost: 2 },
      { name: "Phone strap connector", key: null, cost: 3 },
      { name: "Jump rings", key: null, cost: 3 }
    ],
    steps: [
      "Cut the cord to your desired length.",
      "Thread beads in your favorite color order.",
      "Secure the ends and attach the phone strap connector."
    ]
  },
  {
    id: "wire-ring",
    title: "Simple Wire Ring",
    category: "Beaded jewelry",
    timeMinutes: 30,
    estimatedCost: 6,
    difficulty: "Beginner",
    description: "A simple ring made by wrapping wire around a few small beads. Easy to resize as you go.",
    image: null,
    materials: [
      { name: "Jewelry wire", key: "wire", cost: 3 },
      { name: "Small beads", key: "beads", cost: 3 }
    ],
    steps: [
      "Wrap the wire around your finger to find your size.",
      "Thread two or three small beads onto the wire.",
      "Twist the ends together and tuck them in neatly."
    ]
  },
  {
    id: "wire-wrapped-pendant",
    title: "Wire-Wrapped Crystal Pendant",
    category: "Beaded jewelry",
    timeMinutes: 45,
    estimatedCost: 18,
    difficulty: "Experienced",
    description: "A crystal wrapped in jewelry wire and hung on a cord. Needs steady hands and some practice.",
    image: null,
    materials: [
      { name: "Crystal", key: null, cost: 10 },
      { name: "Jewelry wire", key: "wire", cost: 5 },
      { name: "Cord", key: "cord", cost: 3 }
    ],
    steps: [
      "Wrap the wire around the crystal in a simple cage.",
      "Twist a small loop at the top for hanging.",
      "Thread the cord through the loop and tie it closed."
    ]
  },
  {
    id: "beaded-coin-pouch",
    title: "Beaded Coin Pouch",
    category: "Sewing",
    timeMinutes: 75,
    estimatedCost: 12,
    difficulty: "Beginner",
    description: "A small zip pouch with a beaded pattern on the front. Uses basic hand sewing.",
    image: null,
    materials: [
      { name: "Beads", key: "beads", cost: 3 },
      { name: "Fabric", key: "fabric", cost: 5 },
      { name: "Zipper", key: null, cost: 4 }
    ],
    steps: [
      "Sew the beads onto the front piece of fabric.",
      "Sew the zipper between the front and back pieces.",
      "Turn the pouch inside out and stitch the sides."
    ]
  },
  {
    id: "pixel-art-coaster",
    title: "Pixel Art Coaster",
    category: "Fuse beads",
    timeMinutes: 30,
    estimatedCost: 12,
    difficulty: "First time",
    description: "A colorful coaster made from fuse beads and finished with an iron. Pick any simple pixel design.",
    image: null,
    materials: [
      { name: "Fuse beads", key: "fuse-beads", cost: 8 },
      { name: "Pegboard", key: null, cost: 4 }
    ],
    steps: [
      "Place the fuse beads on the pegboard in your design.",
      "Cover with ironing paper and iron for about 10 seconds.",
      "Let it cool, then peel it off the board."
    ]
  },
  {
    id: "felt-card-holder",
    title: "Felt Card Holder",
    category: "Sewing",
    timeMinutes: 50,
    estimatedCost: 10,
    difficulty: "Beginner",
    description: "A soft card holder sewn from two pieces of felt. No sewing machine needed.",
    image: null,
    materials: [
      { name: "Felt", key: "fabric", cost: 4 },
      { name: "Embroidery thread", key: null, cost: 3 },
      { name: "Needle set", key: null, cost: 3 }
    ],
    steps: [
      "Cut two felt rectangles a little bigger than a card.",
      "Stack them and sew around three edges.",
      "Add a simple stitched detail on the front if you like."
    ]
  },
  {
    id: "macrame-plant-hanger",
    title: "Macramé Plant Hanger",
    category: "Home decor",
    timeMinutes: 90,
    estimatedCost: 14,
    difficulty: "Beginner",
    description: "A hanging holder for a small plant, made with a few basic knots.",
    image: null,
    materials: [
      { name: "Macramé cord", key: null, cost: 10 },
      { name: "Wooden ring", key: null, cost: 4 }
    ],
    steps: [
      "Cut eight equal lengths of cord and loop them through the ring.",
      "Tie rows of square knots, leaving space for the pot.",
      "Gather the ends and tie one big knot at the bottom."
    ]
  },
  {
    id: "embroidery-hoop-art",
    title: "Mini Embroidery Hoop Art",
    category: "Home decor",
    timeMinutes: 60,
    estimatedCost: 28,
    difficulty: "Beginner",
    description: "A small embroidered picture in a wooden hoop that you can hang on the wall.",
    image: null,
    materials: [
      { name: "Embroidery hoop", key: null, cost: 6 },
      { name: "Fabric", key: "fabric", cost: 6 },
      { name: "Embroidery thread set", key: null, cost: 12 },
      { name: "Needles", key: null, cost: 4 }
    ],
    steps: [
      "Stretch the fabric tightly in the hoop.",
      "Lightly draw your design with a pencil.",
      "Stitch over the lines, then trim the fabric at the back."
    ]
  },
  {
    id: "leather-card-wallet",
    title: "Leather Card Wallet",
    category: "Card holders",
    timeMinutes: 90,
    estimatedCost: 32,
    difficulty: "Beginner",
    description: "A slim card wallet hand-stitched from one piece of leather.",
    image: null,
    materials: [
      { name: "Leather piece", key: null, cost: 18 },
      { name: "Waxed thread", key: null, cost: 6 },
      { name: "Leather needle and punch", key: null, cost: 8 }
    ],
    steps: [
      "Cut the leather to size and fold it in half.",
      "Punch evenly spaced holes along both sides.",
      "Stitch the sides with waxed thread and knot the ends."
    ]
  }
];

// Debugging: open the browser Console to see the array
console.log("Projects:", projects);


// ---------- 2. STATE ----------
// maxMinutes: users only want projects that fit the time they have today
let maxMinutes = 60;

// maxBudget: users only want projects they can afford right now
let maxBudget = 25;

// experienceLevel: users should only see projects they have the skills to finish
let experienceLevel = "beginner";

// ownedMaterials: users want to know which projects they can start with what they already have
let ownedMaterials = ["beads", "cord"];

// selectedProjectId: the guide should show the project the user chose
let selectedProjectId = "pearl-phone-charm";

// menuIsOpen: on phones, the nav stays out of the way until the user opens it
let menuIsOpen = false;


// ---------- 3. PAGE ELEMENTS (found once) ----------
const siteHeader = document.querySelector(".site-header");
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

const finderForm = document.getElementById("finder-form");
const materialCheckboxes = document.querySelectorAll('input[name="materials"]');
const matchPreview = document.getElementById("match-preview");
const findButton = document.getElementById("find-button");

const matchesSection = document.getElementById("matches");
const projectList = document.getElementById("project-list");
const projectCount = document.getElementById("project-count");
const timeSummary = document.getElementById("time-summary");
const budgetSummary = document.getElementById("budget-summary");
const experienceSummary = document.getElementById("experience-summary");

const guideTitle = document.getElementById("guide-title");
const guideImage = document.getElementById("guide-image");
const guideImagePlaceholder = document.getElementById("guide-image-placeholder");
const guideMeta = document.getElementById("guide-meta");
const guideDescription = document.getElementById("guide-description");
const haveList = document.getElementById("have-list");
const needList = document.getElementById("need-list");
const materialsTotal = document.getElementById("materials-total");
const getMaterialsLink = document.getElementById("get-materials");
const stepsList = document.getElementById("steps-list");

// How each experience level is written on the page
const experienceLabels = {
  "first-time": "First time",
  "beginner": "Beginner",
  "experienced": "Experienced"
};


// ---------- 4. FUNCTIONS THAT ANSWER A QUESTION ----------
// fitsExperience: can someone at the chosen experience level make this project? Returns true or false.
function fitsExperience(project) {
  if (experienceLevel === "experienced") {
    return true; // experienced makers can do every project
  }
  if (experienceLevel === "beginner") {
    return project.difficulty === "First time" || project.difficulty === "Beginner";
  }
  // experienceLevel is "first-time": only the easiest projects
  return project.difficulty === "First time";
}

// fitsUser: does this project fit the user's time, budget AND experience? Returns true or false.
function fitsUser(project) {
  return project.timeMinutes <= maxMinutes &&
         project.estimatedCost <= maxBudget &&
         fitsExperience(project);
}

// ownsMaterial: does the user already have this material at home? Returns true or false.
function ownsMaterial(material) {
  return ownedMaterials.includes(material.key);
}

// getMissingMaterials: which materials does the user still need for this project? Returns a list.
function getMissingMaterials(project) {
  const missing = [];
  project.materials.forEach(function (material) {
    if (!ownsMaterial(material)) {
      missing.push(material);
    }
  });
  return missing;
}

// getHaveMaterials: which materials for this project does the user already have? Returns a list.
function getHaveMaterials(project) {
  const have = [];
  project.materials.forEach(function (material) {
    if (ownsMaterial(material)) {
      have.push(material);
    }
  });
  return have;
}

// totalCost: what do these materials cost together? Returns a number.
function totalCost(materials) {
  let total = 0;
  materials.forEach(function (material) {
    total = total + material.cost;
  });
  return total;
}

// getMaterialInfo: what should the badge and the material line say for this project? Returns an object.
function getMaterialInfo(project) {
  const missing = getMissingMaterials(project);

  if (missing.length === 0) {
    return {
      badgeText: "Ready now",
      badgeClass: "badge-ready",
      statusText: "You have everything · $0 more"
    };
  }

  if (missing.length === project.materials.length) {
    return {
      badgeText: "Needs supplies",
      badgeClass: "badge-missing",
      statusText: "Needs all supplies · Est. $" + totalCost(missing)
    };
  }

  // Some materials missing: "1 item" vs "2 items"
  let itemWord = "items";
  if (missing.length === 1) {
    itemWord = "item";
  }
  return {
    badgeText: missing.length + " " + itemWord + " missing",
    badgeClass: "badge-missing",
    statusText: "Missing " + missing.length + " " + itemWord + " · Est. $" + totalCost(missing) + " more"
  };
}


// ---------- 5. DRAWING HELPERS (only called from render) ----------
// Builds one project card and gives it back.
function createProjectCard(project, isViewing) {
  const materialInfo = getMaterialInfo(project);

  // Card wrapper: <article class="project-card">
  const card = document.createElement("article");
  card.classList.add("project-card");
  if (isViewing) {
    card.classList.add("is-viewing");
  }

  // Badge row: one or two badges side by side
  const badgeRow = document.createElement("div");
  badgeRow.classList.add("badge-row");
  card.appendChild(badgeRow);

  const badge = document.createElement("p");
  badge.classList.add("badge", materialInfo.badgeClass);
  badge.textContent = materialInfo.badgeText;
  badgeRow.appendChild(badge);

  if (isViewing) {
    const viewingTag = document.createElement("p");
    viewingTag.classList.add("badge", "badge-viewing");
    viewingTag.textContent = "Viewing below";
    badgeRow.appendChild(viewingTag);
  }

  // Title, meta line and material line
  const title = document.createElement("h3");
  title.textContent = project.title;
  card.appendChild(title);

  const meta = document.createElement("p");
  meta.textContent = project.timeMinutes + " min · Est. $" + project.estimatedCost + " · " + project.difficulty;
  card.appendChild(meta);

  const status = document.createElement("p");
  status.classList.add("material-status");
  status.textContent = materialInfo.statusText;
  card.appendChild(status);

  // "View Project" link: picks this project for the guide, then jumps down to it
  const button = document.createElement("a");
  button.setAttribute("href", "#guide");
  button.classList.add("button", "button-secondary");
  if (isViewing) {
    button.textContent = "Viewing guide ↓";
  } else {
    button.textContent = "View Project";
  }
  button.addEventListener("click", function () {
    selectedProjectId = project.id; // change the state
    render();                       // redraw (the link then jumps to the guide)
  });
  card.appendChild(button);

  return card;
}

// Adds one <li> with this text to a list
function addListItem(list, text) {
  const item = document.createElement("li");
  item.textContent = text;
  list.appendChild(item);
}

// Draws the project guide (section 03) for one project
function renderGuide(project) {
  guideTitle.textContent = project.title;
  guideMeta.textContent = project.timeMinutes + " min · Est. $" + project.estimatedCost + " · " + project.difficulty;
  guideDescription.textContent = project.description;

  // Photo, or "Photo coming soon" if this project doesn't have one yet
  if (project.image) {
    guideImage.src = project.image;
    guideImage.alt = project.imageAlt;
    guideImage.hidden = false;
    guideImagePlaceholder.hidden = true;
  } else {
    guideImage.hidden = true;
    guideImagePlaceholder.hidden = false;
  }

  // What the user already has / still needs, worked out from ownedMaterials
  const have = getHaveMaterials(project);
  const missing = getMissingMaterials(project);

  haveList.innerHTML = "";
  have.forEach(function (material) {
    addListItem(haveList, material.name);
  });
  if (have.length === 0) {
    addListItem(haveList, "Nothing yet");
  }

  needList.innerHTML = "";
  missing.forEach(function (material) {
    addListItem(needList, material.name + " · Est. $" + material.cost);
  });

  if (missing.length === 0) {
    addListItem(needList, "Nothing, you're ready to start");
    materialsTotal.textContent = "You have everything you need.";
    getMaterialsLink.hidden = true;
  } else {
    materialsTotal.textContent = "Est. $" + totalCost(missing) + " more for missing supplies";
    // Shopping search for the missing items (opens in a new tab)
    const names = [];
    missing.forEach(function (material) {
      names.push(material.name);
    });
    getMaterialsLink.href = "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(names.join(", "));
    getMaterialsLink.hidden = false;
  }

  // Steps
  stepsList.innerHTML = "";
  project.steps.forEach(function (step) {
    addListItem(stepsList, step);
  });
}


// ---------- 6. RENDER ----------
// render: draws the matching project cards, the summary, the live count, the guide and the phone menu from the state
function render() {
  // --- Which projects fit? ---
  const matches = [];
  projects.forEach(function (project) {
    if (fitsUser(project)) {
      matches.push(project);
    }
  });

  // Projects the user can start right away come first (fewest missing materials first)
  matches.sort(function (a, b) {
    return getMissingMaterials(a).length - getMissingMaterials(b).length;
  });

  // The guide shows the chosen project. If it doesn't fit anymore, it shows the first match instead.
  let guideProject = matches[0];
  matches.forEach(function (project) {
    if (project.id === selectedProjectId) {
      guideProject = project;
    }
  });

  // --- Project cards ---
  projectList.innerHTML = "";
  matches.forEach(function (project) {
    projectList.appendChild(createProjectCard(project, project === guideProject));
  });

  // --- Summary line and live count ---
  projectCount.textContent = "Showing " + matches.length + " of " + projects.length;
  timeSummary.textContent = maxMinutes;
  budgetSummary.textContent = maxBudget;
  experienceSummary.textContent = experienceLabels[experienceLevel];

  if (matches.length === 1) {
    matchPreview.textContent = "1 project matches your choices";
  } else {
    matchPreview.textContent = matches.length + " projects match your choices";
  }

  // --- Material checkboxes match the state ("None yet" is checked when the list is empty) ---
  materialCheckboxes.forEach(function (box) {
    if (box.value === "none") {
      box.checked = ownedMaterials.length === 0;
    } else {
      box.checked = ownedMaterials.includes(box.value);
    }
  });

  // --- Project guide ---
  if (guideProject) {
    renderGuide(guideProject);
  }

  // --- Phone menu ---
  if (menuIsOpen) {
    siteHeader.classList.add("menu-open");
    menuButton.textContent = "Close";
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    siteHeader.classList.remove("menu-open");
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
  }
}


// ---------- 7. USER ACTIONS ----------
// Picking an option in the form ("change" fires for radio buttons and checkboxes)
finderForm.addEventListener("change", function (event) {
  const choice = event.target; // the exact radio button or checkbox the user changed
  console.log("changed:", choice.name, choice.value, choice.checked);

  if (choice.name === "time") {
    maxMinutes = Number(choice.value);
  } else if (choice.name === "budget") {
    maxBudget = Number(choice.value);
  } else if (choice.name === "experience") {
    experienceLevel = choice.value;
  } else if (choice.name === "materials") {
    if (choice.value === "none") {
      // "None yet" clears all the other materials
      ownedMaterials = [];
    } else if (choice.checked) {
      // Add this material to the list
      ownedMaterials.push(choice.value);
    } else {
      // Remove this material from the list (keep every material that isn't this one)
      ownedMaterials = ownedMaterials.filter(function (material) {
        return material !== choice.value;
      });
    }
  }

  render();
});

// "Find My Projects": results are already up to date, so it only scrolls down to them
findButton.addEventListener("click", function () {
  matchesSection.scrollIntoView({ behavior: "smooth" });
});

// Phone menu: open / close
menuButton.addEventListener("click", function () {
  menuIsOpen = !menuIsOpen; // ! flips true to false, and false to true
  render();
});

// Close the phone menu after the user picks a link
mainNav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    menuIsOpen = false;
    render();
  }
});


// ---------- 8. FIRST DRAW ----------
render();