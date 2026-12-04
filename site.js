const families = [
  "Observation-oriented nudging",
  "SST and sea-ice perturbations",
  "Arctic response mechanisms",
  "Arctic grid refinement",
  "Regional CO₂ · abrupt experiments",
  "Regional CO₂ · fixed boundary conditions",
];
const query = document.querySelector("#query");
const family = document.querySelector("#family");
const tier = document.querySelector("#tier");
const rows = document.querySelector("#rows");
const count = document.querySelector("#count");
for (const [index, name] of families.entries()) {
  family.add(new Option(name, String(index + 1)));
}
const designButtons = document.querySelectorAll("[data-design]");
const main = document.querySelector("main");
const protocol = document.querySelector("#protocol");
const overview = document.querySelector("#about");
const resources = document.querySelector("#resources");

function selectDesign(view) {
  document.documentElement.dataset.view = view;
  for (const button of designButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.design === view));
  }
  main.insertBefore(protocol, view === "lab" ? overview : resources);
}

for (const button of designButtons) {
  button.addEventListener("click", () => selectDesign(button.dataset.design));
}
selectDesign(document.documentElement.dataset.view);
function render() {
  const term = query.value.trim().toLowerCase();
  const matches = experiments.filter(([id, name, setup, description, priority]) => {
    const group = id.split(".")[0];
    return (!family.value || group === family.value)
      && (!tier.value || priority === tier.value)
      && [id, name, setup, description, families[Number(group) - 1]].join(" ").toLowerCase().includes(term);
  });
  const fragment = document.createDocumentFragment();
  for (const record of matches) {
    const [id, name, setup, description, priority] = record;
    const years = record.at(-1);
    const row = document.createElement("tr");
    for (const [index, value] of [id, name, setup, priority, years, description].entries()) {
      const cell = document.createElement(index === 1 ? "th" : "td");
      if (index === 1) cell.scope = "row";
      cell.textContent = value;
      row.append(cell);
    }
    fragment.append(row);
  }
  rows.replaceChildren(fragment);
  count.textContent = matches.length ? `${matches.length} of ${experiments.length} experiments` : "No experiments match these filters.";
}
document.querySelector(".filters").addEventListener("submit", event => event.preventDefault());
query.addEventListener("input", render);
family.addEventListener("change", render);
tier.addEventListener("change", render);
render();
const image = document.querySelector(".heroimage img");
function markImageUnavailable() {
  image.closest("figure").classList.add("image-unavailable");
}
image.addEventListener("error", markImageUnavailable);
if (image.complete && !image.naturalWidth) markImageUnavailable();
