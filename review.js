"use strict";

const reviewLayouts = [
  [["delivery", "meetings"], ["initiative", "closing"]],
  [["opening", "delivery"], ["initiative", "meetings"], ["closing"]],
  [["meetings", "initiative"], ["delivery", "observation", "closing"]],
  [["opening", "meetings", "delivery"], ["initiative", "observation"], ["closing"]],
  [["initiative", "delivery"], ["meetings", "closing"]],
  [["opening", "initiative"], ["delivery", "meetings", "observation", "closing"]]
];

const drawsByPool = new WeakMap();

function draw(lines) {
  if (!drawsByPool.has(lines)) {
    drawsByPool.set(lines, { remaining: [], last: undefined });
  }

  const pool = drawsByPool.get(lines);
  if (pool.remaining.length === 0) {
    pool.remaining = [...lines];
  }

  let index = Math.floor(Math.random() * pool.remaining.length);
  if (pool.remaining[index] === pool.last) {
    index = (index + 1) % pool.remaining.length;
  }

  [pool.last] = pool.remaining.splice(index, 1);
  return pool.last;
}

const form = document.querySelector("#questionnaire");
const employee = document.querySelector("#employee");
const heading = document.querySelector("#appraisal-heading");
const appraisal = document.querySelector("#appraisal");
const content = document.querySelector("#review-content");
const example = document.querySelector("#example-label");
const actions = document.querySelector("#review-actions");
const status = document.querySelector("#action-status");

function writeReview(answers) {
  const name = answers.get("employee").trim();
  const lines = {
    opening: () => draw(openingLines),
    delivery: () => name + " " + draw(deliveryLines[answers.get("delivery")]),
    meetings: () => draw(meetingLines[answers.get("meetings")]),
    initiative: () => draw(initiativeLines[answers.get("initiative")]),
    observation: () => draw(officeObservations),
    closing: () => draw(closingLines)
  };
  const paragraphs = draw(reviewLayouts).map((group) => (
    group.map((section) => lines[section]()).join(" ")
  ));

  heading.textContent = name;
  content.replaceChildren(...paragraphs.map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
  example.hidden = true;
  actions.hidden = false;
  status.textContent = "";
  heading.focus();
}

employee.addEventListener("input", () => employee.setCustomValidity(""));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!employee.value.trim()) {
    employee.setCustomValidity("Enter an employee name.");
    employee.reportValidity();
    return;
  }
  writeReview(new FormData(form));
});

document.querySelector("#copy-review").addEventListener("click", async () => {
  const text = [
    "Performance appraisal for " + heading.textContent,
    ...Array.from(content.children, (paragraph) => paragraph.textContent),
    "For internal circulation"
  ].join("\n\n");

  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "Review copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(appraisal);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Review selected. Use your device’s copy command.";
  }
});

document.querySelector("#print-review").addEventListener("click", () => window.print());
