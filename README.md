# CraftNow

CraftNow helps beginner and casual crafters find DIY projects that fit their real life: their time, budget, experience, and the materials they already own.

**Latest mockups:** https://www.figma.com/design/JVJ8EpvkllWxKOUqmRWJ4y
**Live site:** Not published yet

## Project Log

Add a new entry at the top each week.

### Week 11

**Main user story:** As a beginner or casual craft hobbyist, I want to understand which projects fit my current time, budget, experience, and available materials so that I can choose something I am realistically able to complete instead of becoming overwhelmed or giving up before I start.
**Live page:** https://tr2790-tianyi.github.io/f26-nyu-project-ren-tianyi/

**Main story audit (acceptance criteria)**

1. I can set my time, budget, experience and materials before I see any projects. ✅
2. I only see projects that fit my time, budget and experience, with a count. ✅
3. Each project shows its time, cost, difficulty and whether I have the materials. ⚠️ Material status is fixed in the data and doesn't change when I check materials.
4. Projects I can start right away come first. ⚠️ The order is fixed in the data.
5. A beginner with no materials can still use the site. ⚠️ "None yet" doesn't do anything.
6. I can open a project and see what I have, what I still need, and the extra cost. ❌ The guide always shows the Pearl Phone Charm.

**Test tasks**

1. You have about 30 minutes and $10 tonight, and you've never made anything before. Find a project you could finish tonight.
2. You already have beads and cord at home. Find a project you can start right now without buying anything.
3. You want to make the Pearl Phone Charm. Find out what you still need to buy and about how much it will cost.

**What my user test showed:** I asked one person who hadn't seen CraftNow to try my three test tasks on the live page while I watched without helping.

- Task 1: They checked "None yet", but Beads and Cord stayed checked, so the form said they had beads and also had nothing. They expected "None yet" to clear the other options. I changed it so "None yet" unchecks the other materials, and picking a material unchecks "None yet".
- Task 2: They found a project they already had everything for, but "View Project" took them to the Pearl Phone Charm guide, which told them to buy more supplies. That didn't match the "Ready now" badge on the card. Now "View Project" opens that project's own guide, and if they already have everything, it says so and hides "Get Missing Materials".
- Task 3: They finished it without any problems. They suggested adding a search box to look up a specific craft. I decided not to add it this week (see Cut), but it's on my list for later.

**Punch list**

Must-ship:

- [x] Publish the page on GitHub Pages
- [x] Work out each project's material status from the materials the user checks
- [x] Make "None yet" clear the other materials (user test, task 1)
- [x] "View Project" opens that project's guide (materials, extra cost, steps) (user test, task 2)
- [x] Show projects the user can start right away first
- [x] If the chosen project no longer fits, the guide switches to one that does
- [x] Make the Menu button open and close the nav on phones
- [x] Fix dead links in the nav, the footer and the inspiration cards
- [x] Make "Get Missing Materials" do something (open a shopping search for the missing items)
- [x] Replace the "Start Project" button, which doesn't do anything
- [x] If the user already has everything, the guide says so and hides "Get Missing Materials" (user test, task 2)

Nice to have:

- [ ] Photos on the project cards and in every guide

Cut:

- A real shop or material kits: out of scope for this course. The prototype opens a shopping search instead.
- Community sharing and creator posts: a supporting story. The inspiration cards stay as context, labeled "coming soon".
- A search box (suggested in my user test): with 11 projects, the filters already narrow things down, and searching by name first would bring back the outcome-first flow my instructor steered me away from in Assignment 3. I'd add it once there are a lot more projects.

### Week 10

**Event Plan**

- **User story:** As a beginner crafter, I want the project list to update as soon as I change my time, budget or experience level, so that I can quickly see how each choice changes what I'm able to make.
- **The event:** `change` on the preferences form (`#finder-form`). One listener catches every radio button. It fits because the user is picking one option from a set, and `change` fires right when the choice changes, with the mouse or the arrow keys.
- **State:** My Week 9 state, `maxMinutes` (starts at 60) and `maxBudget` (starts at 25), plus a new one, `experienceLevel`, which starts at `"beginner"`.
- **My function:** `fitsExperience(project)` answers "can someone at the chosen experience level make this project?" It takes one project and returns `true` or `false`. `fitsUser(project)` answers "does this project fit the time, the budget AND the experience level?" `render()` uses its answer in the `if`.

**What changed:**

- Added a `change` event listener on the whole preferences form. The handler reads `event.target.name` and `event.target.value` to see which option the user picked, updates the matching state, and calls `render()`.
- Added a new state, `experienceLevel`, so the experience question filters the projects too (one of my goals from Week 9).
- Wrote two functions that answer a question: `fitsExperience(project)` and `fitsUser(project)`. Both return `true` or `false`, and the `if` inside `render()` now uses `fitsUser(project)`.
- Added a live count next to the button ("6 projects match your choices"), worked out inside `render()`, so users see the result right away even though the cards are further down the page.
- The "Find My Projects" button now only scrolls down to the results, because they're already up to date.
- Added one Experienced project, so choosing "Experienced" actually shows something different.
- The experience level in the summary line now comes from the state.

**Why redraw on every event:** `render()` is the only place that draws the cards, the summary line and the live count, so calling it after every change keeps all three in sync with the state. If the handler changed the page itself, I would have to remember to update every part each time, and sooner or later one of them would be wrong. That's what happened last week, when the selected chips and the summary disagreed until the user clicked the button.

**What was hard, and what I tried:** This week there were more small edits in different places: three changes in the HTML, a new block at the end of the CSS, and a new script. I used Cmd + F to find each line before replacing it, and checked the Console after each step, so it went more smoothly than in earlier weeks. The part I had to think about most was the event object. At first I wasn't sure what the difference was between `event` and `event.target`. Watching the Console print "changed: time 30" every time I picked an option helped me see that `event.target` is the exact radio button I clicked, and `.name` and `.value` tell me which question and which answer it was.

**What happened when I tried to break it:**

- At the start: 6 cards, "Showing 6 of 11 projects · Up to 60 min · Up to $25 · Beginner", and "6 projects match your choices".
- In normal use: picking 30 min showed 4, adding $10 showed 3, and adding First time showed 2. Experienced + 120 min + $50 showed all 11.
- At the limit: I switched the time quickly between 30, 60 and 120. When I stopped, the cards, the summary and the live count all matched the last option I picked.
- Keyboard: I clicked 60 min and pressed the right arrow key. It moved to 120 min and the page updated, because arrow keys also fire `change`.
- Does it agree with itself: every time, the selected chips, the summary line, the live count and the number of cards matched. This fixes the disagreement I found last week.
- Something I didn't plan for: checking a material like Fabric also fires `change` (I saw it in the Console), but nothing happens because materials don't filter yet. And at 30 min, the Pearl Phone Charm card still disappears while its guide stays below.
- No matches: the strictest combination (First time + 30 min + $10) still shows 2 projects, so my choices can't lead to an empty list. I skipped the "no matches" message for now.

**What I learned or changed my mind about:** I learned that a function can answer a question. `fitsUser(project)` takes one project and gives back `true` or `false`, and `render()` just asks it, project by project. Testing it in the Console, like typing `fitsUser(projects[0])` and getting `true`, made functions feel less abstract, because I could check the answer before it reached the page. I also changed my mind about the "Find My Projects" button: I thought the page needed a button to update, but updating right when the user picks an option actually keeps everything in sync better.

**Should the state survive a refresh?** No. Someone's free time and budget change from day to day, so I think each visit should start fresh with the default options.

**Question for Joey:** Now that the results update as soon as an option changes, the "Find My Projects" button only scrolls down. Should I keep it, rename it (for example "See my matches"), or remove it?

**Next week's goal:** Use the materials checkboxes to work out which projects are "Ready now" or missing items, and let users choose a project with "View Project" so the guide shows the project they picked. Leftover: make the Menu button open and close the nav on phones.

**AI use:** I used Claude to help me choose the event, plan the state and functions, and write the JavaScript, and asked it to explain how the event object and the functions work. I pasted the code in myself, tested the functions in the Console, ran every test above in the browser, and checked for errors.

### Week 9

**Render Plan**

- **User story:** As a beginner crafter with limited time and money, I want to see only the projects that fit both my time and my budget today, so that I don't get excited about a project I can't afford or finish.
- **State:** `maxMinutes` (starts at 60) and `maxBudget` (starts at 25), matching the options that are selected when the page loads.
- **What changes it:** Clicking "Find My Projects" sets `maxMinutes` to the selected time (30, 60 or 120) and `maxBudget` to the selected budget (10, 25 or 50).
- **What render() draws:** The project cards in the "Your matches" section, rebuilt from the `projects` array.
- **The if inside the loop:** For each project, draw its card only if it takes `maxMinutes` or less AND costs `maxBudget` or less.
- **What else render() works out:** The summary line, for example "Showing 6 of 10 projects · Up to 60 min · Up to $25".

**What changed:**

- Replaced last week's `showMatchingProjects()` with `render()`. It clears the list, then rebuilds only the cards that fit.
- Moved the card-building code into `createProjectCard(project)`, which `render()` calls for each project that fits.
- Added a second state, `maxBudget`, so the budget question filters too (one of my goals from Week 8).
- Added two projects over $25, so choosing $50 actually shows more.
- The summary line now says "Showing X of 10", and the time and budget in it also come from the state.
- The click handler only reads the form, changes the state, and calls `render()`. `render()` is also called once when the page loads.
- Removed the `.is-hidden` CSS rule, because cards that don't fit are no longer drawn at all.

**Patching vs. rendering:** Last week, the cards were built once and the click handler patched the page: it hid or showed cards and updated the count as separate steps. This week, clicking only changes `maxMinutes` and `maxBudget`, and `render()` redraws the whole list and the summary from that state. Because the cards and the count come from the same loop, they can't disagree.

**What was hard, and what I tried:**
This week went more smoothly than last week. I was already used to finding the right line with Cmd + F, doing a hard refresh, and checking the Console after every change, so I didn't get stuck on the editing part as much. The harder part was the idea itself: at first I didn't really get why we would delete all the cards and draw them again, instead of just hiding the ones that don't fit like last week. I went through the comments in `render()` step by step (clear the list → loop → check the if → draw the card → update the summary), and once I tested it by clicking many times, it made sense.

**What I learned or changed my mind about:**
I learned the difference between patching and rendering. Last week, each click changed several parts of the page separately, so they could easily get out of sync. Now the whole list and the count are drawn from the state in one place, so clicking ten times gives the same result as clicking once, and the count always matches the cards on screen. I also learned that `&&` means both conditions have to be true, which is how I combined time and budget in one `if`.

**What happened when I tried to break it:**

- At the start: 6 cards and "Showing 6 of 10 projects · Up to 60 min · Up to $25", which matches the starting state.
- In normal use: 30 min + $10 showed 3 cards, 120 min + $50 showed all 10, 60 min + $50 showed 7, and 120 min + $25 showed 8.
- At the limit: I picked 30 min and $10 and clicked "Find My Projects" more than ten times. I still saw 3 cards and "Showing 3 of 10", with no duplicates, because `render()` clears the list first.
- Does it agree with itself: every time, the number in "Showing X of 10" matched the cards I counted on screen.
- An order I didn't plan for: if I change the options but don't click the button, the chips show my new choice, but the summary still shows the old values until I click. Also, at 30 min the Pearl Phone Charm card disappears but its guide still shows below. I found this last week and haven't fixed it yet.

**Question for Joey:** Should the cards update as soon as the user picks an option, instead of waiting for "Find My Projects"? Right now the selected chips and the summary can disagree until the button is clicked.

**Next week's goal:** Make the experience level filter the projects too, and let users choose a project with "View Project" so the guide shows the project they picked. Leftover: make the Menu button open and close the nav on phones.

**AI use:** I used Claude to help me plan the render pattern and write the JavaScript, and asked it to explain how `render()` works. I pasted the code in myself, ran every test above in the browser, and checked the Console for errors.

### Week 8

**State Plan**

- **User story:** As a beginner crafter with limited free time, I want to see only the projects that fit the time I have today, so that I don't start something I can't finish.
- **What does the page remember?** The most time the user has right now, in minutes (`maxMinutes`).
- **What does it start at?** 60, because "60 min" is the option that's selected when the page loads.
- **What changes it?** Picking 30, 60 or 120 min and clicking "Find My Projects".
- **What does the user see?** Projects that take longer disappear, the summary line updates (for example "4 projects · Up to 30 min"), and the page scrolls down to the results.
- **What does the `if/else` decide?** For each project card: if the project takes `maxMinutes` or less, show it; otherwise, hide it.

**What changed:**

- Added a `let maxMinutes` state variable and a click event on the "Find My Projects" button.
- Each card now stores its time (`data-minutes`), and an `if/else` shows or hides it with an `.is-hidden` class.
- The project count and the "Up to \_\_ min" text in the summary update from the state.
- Added two longer projects (75 and 90 min) to the data, so choosing 120 min actually shows more.
- Changed the button from `type="submit"` to `type="button"`, so clicking it doesn't reload the page.

**What was hard, and what I tried:**
The hardest part for me was editing the HTML and CSS, especially finding the right lines to change without breaking something else. A couple of times I saved my changes but the preview didn't update, so I wasn't sure if my code was wrong or if the page just hadn't refreshed. The Console also kept showing errors while I was working. I ended up redoing my edits several times, checking the Console after each try, until everything worked and the errors were gone.

**What happened when I tried to break it:**

- At the start: the page shows 6 projects and "Up to 60 min", which matches the starting value.
- In normal use: 30 min shows 4 projects, 60 min shows 6, and 120 min shows all 8.
- At the limit: clicking "Find My Projects" many times in a row doesn't add duplicate cards, because the cards are only built once and the button only shows or hides them.
- Something I didn't plan for: if I pick 30 min, the Pearl Phone Charm card disappears, but its guide still shows below. I left it for now. The guide should probably follow whichever project the user picks.
- Choosing a time without clicking the button doesn't change anything. I think that's okay, because my user flow is "set your constraints → Find My Projects".

**What I learned or changed my mind about:**
I learned to open the Console first whenever something doesn't work, because it tells me if the problem is in my script. I also learned that a hard refresh (Cmd + Shift + R) is sometimes needed before I can see my changes. And it finally clicked that changing a variable doesn't change the screen by itself. The page only updates when the code tells it to, like adding or removing a class.

**Question for Joey:** Right now only the time question filters the projects. Is it okay to add budget, experience and materials one at a time over the next weeks, or should they all work together from the start?

**Next week's goal:** Make the budget and experience options filter the projects too, and show a message when no projects match. Leftover from Assignment 7: make the Menu button open and close the nav on phones.

**AI use:** I used Claude to help me plan the state and write the JavaScript. I choose the interaction and pasted the code in myself, fixed the problems that came up with its help, tested each case above in the browser, and checked the Console for errors.

## Audit Task List (page vs. mockup)

- [x] Add the hero photo, the project guide photo and the two inspiration photos
- [x] Remove the divider lines between sections (the mockup uses white space instead)
- [x] Remove the frames around each question and make the preferences section a white card
- [x] Show selected options with a green fill and a dark border, like the Figma chips
- [ ] Add photos to the project cards (the 3 new projects don't have photos yet)
- [ ] Replace the default radio circles and checkboxes with the check icon from the mockup
- [ ] Make the Menu button open and close the nav with JavaScript

---

---

## Weekly Update – Assignment 7 (Layout with CSS Grid)

### Key changes

- Turned `<main>` into the page grid (`.page`): one column with a 32px gap, which replaced the divider lines between sections.
- Gridded the hero, the preferences form, the project cards, the project guide and the inspiration cards. The hero, form and guide use `grid-template-areas`.
- Used Flexbox for the nav, the footer, the badge row on each card, and to keep every card's button at the bottom.
- Added two breakpoints: 768px for wider page margins, and 1024px for the desktop layout from my Assignment 4 annotations (side-by-side hero, multi-column filters, image and info side by side in the guide).
- Added the hero, guide and inspiration photos, and made selected options look like the chips in my mockup.

### Questions

- On phones, I kept the nav links visible under the logo, because the Menu button doesn't work yet. Is that okay until we add JavaScript for the menu?

### Next week

- Make the Menu button open and close the nav.
- Start connecting the preferences form to the project data, so the cards actually filter.

## Weekly Update – Week of Assignment 6

### Key changes

- Added `script.js` and linked it at the bottom of `index.html`.
- Replaced the three hardcoded project cards in the "Your matches" section with an empty container (`#project-list`). JavaScript now builds the cards from a data array.
- Expanded the project list from 3 to 6 projects.
- The project count in the filter summary ("6 projects · Up to 60 min…") now comes from the length of the array instead of being typed in.
- Added a CSS grid for the card list: 1 column on a phone, 3 columns on a wide screen.

### Challenges

- [The hardest part this week was thinking through the overall page flow, especially the steps where users choose which craft project to make. I kept going back and forth on how much information people need on the project cards to pick one, and what should only show up later in the project guide. Turning the cards into data made me realize I need to be clearer about this flow before I add filtering next week.]

### Questions

- For now, each project's material status ("Ready now", "2 items missing") is written into the data. Later I want to calculate it from the materials the user checks in the form. Is it okay to keep it simple like this for this assignment?

### Next week

- Connect the preferences form to the data, so choosing time, budget, experience and materials actually filters the project list.
- Show a friendly message when no projects match.

---

## Assignment 6 – Dynamic Content with JavaScript

### What data I'm displaying

An array called `projects` in `script.js`. Each object is one DIY project with:

| Field            | Example                             | Used for                |
| ---------------- | ----------------------------------- | ----------------------- |
| `id`             | `"pearl-phone-charm"`               | Telling projects apart  |
| `title`          | `"Pearl Phone Charm"`               | Card heading            |
| `category`       | `"Phone charms"`                    | Future filtering        |
| `timeMinutes`    | `45`                                | "45 min"                |
| `estimatedCost`  | `15`                                | "Est. $15"              |
| `difficulty`     | `"Beginner"`                        | Experience level        |
| `materialStatus` | `"ready"`, `"missing"` or `"needs"` | Badge and material line |
| `missingCount`   | `2`                                 | "2 items missing"       |
| `missingCost`    | `6`                                 | "Est. $6 more"          |

Times and costs are sample estimates for this course project, not tested real data.

### How the JavaScript builds the HTML

1. `document.getElementById("project-list")` finds the empty container in `index.html`.
2. `projects.forEach(...)` loops through every project.
3. For each project, `document.createElement()` creates an `<article>` card, the badge, the `<h3>` title, two `<p>` lines and the "View Project" link.
4. A helper function, `getMaterialInfo()`, uses `if` statements to pick the right badge text, badge color class and material line for each project.
5. Text is set with `textContent`, and classes are added with `classList.add()`, so the cards reuse the CSS I already wrote for my Style Tile.
6. `appendChild()` puts each part inside the card, and then puts the card inside the container.
7. Finally, `projects.length` updates the project count in the summary line.

### Challenges

- [Same as above, or anything specific to the JavaScript.]
