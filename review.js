"use strict";

const deliveryLines = {
  early: [
    "turns in work early enough to give the committee time to change the requirements.",
    "regularly beats deadlines, a practice management hopes will become sustainable once it is mandatory.",
    "completes assignments ahead of schedule, creating valuable opportunities to review work that was previously considered finished."
  ],
  mostly: [
    "delivers work within the window in which it can still be called a priority.",
    "meets deadlines with sufficient regularity to preserve the current reporting format.",
    "has completed most assignments within the period covered by this appraisal."
  ],
  late: [
    "has helped the department distinguish between the published deadline and the date the work is needed.",
    "continues to make progress on several initiatives that other departments have already commemorated.",
    "shows a consistent willingness to revisit delivery estimates as more dates become available."
  ]
};

const meetingLines = {
  leads: [
    "Colleagues can reliably count on leaving a meeting with three action items and a date for the next meeting.",
    "Discussion rarely ends without someone volunteering to circulate a new agenda.",
    "The team credits this approach with keeping several conversations alive across multiple quarters."
  ],
  listens: [
    "Meeting notes are consistently available to anyone seeking a written record of what remains undecided.",
    "Careful listening has preserved valuable context about who originally suggested the meeting.",
    "The notes provide a reliable record of which decisions were deferred and who was in the room when it happened."
  ],
  vanishes: [
    "The ability to leave before action items are assigned has been observed by several senior colleagues.",
    "Participation is concentrated in the opening minutes, when most of the optimism is still available.",
    "Several meetings have continued in this employee’s absence, which the committee considers a sign of team resilience."
  ]
};

const initiativeLines = {
  independent: [
    "Minimal supervision has allowed management to learn of several initiatives only after their completion.",
    "Independent judgment is frequently exercised during the interval between a question and management’s reply.",
    "This employee identifies work the department has yet to put on a spreadsheet."
  ],
  checkins: [
    "A short check-in usually restores agreement on what the assignment was.",
    "Occasional guidance has kept the work broadly aligned with whichever priorities were discussed most recently.",
    "Regular check-ins have helped the team maintain a shared understanding of the next check-in."
  ],
  detailed: [
    "Detailed written instructions have measurably improved the quality of the written instructions.",
    "Clear direction produces dependable results once all reviewers agree on what the directions say.",
    "The department can attribute completed work to specific instructions, several of which are still in draft."
  ]
};

const closingLines = [
  "Management recommends carrying forward the current objectives, especially the ones that have already been approved.",
  "The committee will consider an expanded remit when someone can locate the existing one.",
  "Further progress will be assessed once the department has agreed on a unit of measurement.",
  "The next review should revisit these findings when they are old enough to qualify as a trend."
];

function pick(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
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
  const delivery = deliveryLines[answers.get("delivery")];
  const meetings = meetingLines[answers.get("meetings")];
  const initiative = initiativeLines[answers.get("initiative")];
  const initiativeLine = pick(initiative);
  const closingLine = pick(closingLines);
  const paragraphs = [
    name + " " + pick(delivery) + " " + pick(meetings),
    initiativeLine + " " + closingLine
  ];
  const previous = Array.from(content.children, (paragraph) => paragraph.textContent);

  if (paragraphs.every((paragraph, index) => paragraph === previous[index])) {
    const nextClosing = closingLines[(closingLines.indexOf(closingLine) + 1) % closingLines.length];
    paragraphs[1] = initiativeLine + " " + nextClosing;
  }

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
