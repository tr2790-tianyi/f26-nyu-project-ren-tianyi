# CraftNow

CraftNow helps beginner and casual crafters find DIY projects that fit their real life: how much time they have, their budget, their experience, and the materials they already own.

## Mockups

Latest hi-fi mockups (Figma): https://www.figma.com/design/JVJ8EpvkllWxKOUqmRWJ4y/Tianyi_Assignment4_Mockups?node-id=0-1&t=gqy8eDRvn6D1zGTa-1

## Audit Task List (page vs. mockup)

- [x] Add the hero photo, the project guide photo and the two inspiration photos
- [x] Remove the divider lines between sections (the mockup uses white space instead)
- [x] Remove the frames around each question and make the preferences section a white card
- [x] Show selected options with a green fill and a dark border, like the Figma chips
- [ ] Add photos to the project cards (the 3 new projects don't have photos yet)
- [ ] Replace the default radio circles and checkboxes with the check icon from the mockup
- [ ] Make the Menu button open and close the nav with JavaScript

---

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
