"use strict";

const deliveryLines = {
  early: [
    "turned in the first draft before the kickoff. The kickoff went ahead as planned.",
    "has been arriving at the finish line while the department is still deciding what to call the race.",
    "regularly gives approvers an extra week to request the original version.",
    "finished the backlog in time for the backlog reduction task force to list it as an early win.",
    "completes assignments ahead of schedule, a habit that has complicated the way management estimates effort.",
    "submitted the quarterly report while the previous quarter’s report was still being circulated for comment.",
    "continues to meet dates that were chosen to leave room for a crisis.",
    "made the expedited process look remarkably similar to doing the work when it came in.",
    "delivered two days early. The dashboard recorded the work as on time, which is the highest setting available.",
    "typically has an answer by the time the request has been assigned a tracking number.",
    "has created enough room in the schedule for management to add a second launch.",
    "completed the work before the sponsor could secure an extension. The sponsor would appreciate more notice next time."
  ],
  mostly: [
    "delivers work within the window in which it can still be called a priority.",
    "has met enough deadlines to keep the quarterly chart the same color.",
    "wrapped up the project on the date eventually selected for the record.",
    "has established a reliable cadence of submitting work shortly before someone asks about it.",
    "typically delivers by close of business in at least one of the company’s time zones.",
    "kept the work on schedule through several changes to the schedule.",
    "hit the deadline even after it was renamed a target. The distinction was important to several people.",
    "finished the quarter with a respectable balance of completed work and explanations.",
    "can be counted on to close a ticket shortly before it becomes the subject of a separate meeting.",
    "handled the regular workload with the consistency required for it to be described as additional capacity.",
    "hands in most assignments at a point when there is still time to thank everyone for their patience.",
    "kept the calendar accurate enough that the team only needed one version of it by the end of the quarter."
  ],
  late: [
    "recently closed an item that several coworkers recognized from their orientation.",
    "has helped the department distinguish between the published deadline and the date the work is needed.",
    "has shown that a deliverable can be overdue in two fiscal years and still be called a quick win.",
    "offered a revised estimate ahead of schedule. This is being tracked as a separate accomplishment.",
    "has kept the project active long enough to give a second sponsor ownership of the same issue.",
    "delivered after the reminder sequence ended, which the system recorded as unassisted completion.",
    "was able to hand off the work at the same meeting where its replacement was introduced.",
    "gave the team time to prepare two contingency plans and a retrospective.",
    "has been asked to include the month when providing a target date.",
    "gave a detailed account of what remained to be done. The account itself was the week’s only on-time delivery.",
    "finished the assignment after a delay that has since been rounded down to a dependency.",
    "has moved several deadlines beyond the end of the dashboard. The dashboard now looks much better."
  ]
};

const meetingLines = {
  leads: [
    "Discussions generally conclude with a decision to involve someone who was never invited.",
    "The group’s ability to fill a 30-minute slot has been demonstrated in meetings with as few as two agenda items.",
    "The standing meeting now has subcommittees. They share a standing meeting.",
    "Attendees are given clear ownership of action items, including a few they first learn about in the minutes.",
    "An instinct for drawing others into the discussion has produced broad participation, sometimes from people who had already left.",
    "Questions are actively encouraged and ordinarily assigned their own calendar invitation.",
    "The agenda has survived three reorganizations and is expected to outlast its remaining items.",
    "The team has benefited from firm facilitation on questions as difficult as who should create the shared document.",
    "Meetings now end with a recap of the decisions that would have been made if the right people had attended.",
    "Even brief disagreements are given the time and structure they need to become recurring commitments.",
    "The phrase “I’ll give everyone five minutes back” is consistently delivered with four minutes remaining.",
    "The meeting routinely produces a decision, an exception to the decision, and a person responsible for telling Finance."
  ],
  listens: [
    "Meeting notes are available to anyone seeking a written record of what remains undecided.",
    "Careful listening has preserved valuable context about who originally suggested the meeting.",
    "The minutes distinguish between people who agreed and people who had another call.",
    "Colleagues rely on these notes when they remember agreeing to something different.",
    "The record is sufficiently thorough to identify the exact moment a routine update became a strategic concern.",
    "Several agenda items survive solely because they are accurately transcribed.",
    "The notes are regularly praised by people who confirm that they intend to read them.",
    "Neutral minutes have allowed both sides of a disagreement to forward the same email as evidence.",
    "On at least one occasion the written summary was shorter than the farewell and contained more decisions.",
    "The record captures both the decisions and the brief intervals during which everyone believed a decision had been made.",
    "A talent for listening has made it possible to distinguish substantive objections from microphone trouble.",
    "The team can now search the minutes for unresolved work by year."
  ],
  vanishes: [
    "Participation is concentrated in the opening minutes, when most of the optimism is still available.",
    "Several meetings have continued in this employee’s absence, which the committee considers a sign of team resilience.",
    "The employee’s calendar reliably identifies the point at which a discussion stops requiring a decision and starts requiring a volunteer.",
    "There is a documented ability to depart before the screen share starts working.",
    "The team has come to regard a sudden hard stop as an informal vote on the agenda.",
    "An impressive attendance record is supported by the company’s decision to count joining and staying as the same event.",
    "When offered a choice of follow-up dates, the employee has typically already left the meeting.",
    "Camera-off participation has been highly convincing until a direct question is asked.",
    "The notes often record an early departure immediately before an item is assigned to the employee.",
    "Meeting exits have become a reliable early indicator that the group is about to discuss next steps.",
    "A great deal of calendar capacity has been recovered in increments too small for anyone to reclaim.",
    "The employee has a standing conflict with the part of the meeting after the status updates."
  ]
};

const initiativeLines = {
  independent: [
    "Minimal supervision has allowed management to learn of several initiatives only after their completion.",
    "Independent judgment is frequently exercised during the interval between a question and management’s reply.",
    "There is a demonstrated talent for solving problems before a steering committee can claim jurisdiction.",
    "The employee has been trusted to work without a checklist and, on several occasions, without a current org chart.",
    "The department appreciates this employee’s ability to find useful things to do during periods of complete strategic clarity.",
    "Several improvements were made without an escalation, leaving the company with unusually little evidence of how they happened.",
    "Progress has been steady on work whose approved scope was last updated by someone who no longer works here.",
    "The employee works with limited oversight even when oversight has been added as a project milestone.",
    "Questions tend to arrive with a proposed solution, which has caused some confusion about which half management is expected to answer.",
    "Routine decisions are made promptly, leaving executives free to review them retrospectively.",
    "The most effective handoff this quarter consisted of a folder, a description, and no further conversation.",
    "One proposal was already working by the time the team named a sponsor for it."
  ],
  checkins: [
    "A short check-in usually restores agreement on what the assignment was.",
    "Occasional guidance has kept the work aligned with whichever priorities were discussed most recently.",
    "The check-in generally confirms that work is proceeding and that another check-in would be prudent.",
    "A weekly reminder has been sufficient to keep the assignment in roughly the same department.",
    "The employee works well between checkpoints, especially when the checkpoints are far enough apart to permit work.",
    "Light supervision has prevented several differences of interpretation from becoming separate deliverables.",
    "Regular conversations have helped maintain alignment between the written request and the one management remembers making.",
    "The employee generally seeks clarification while there is still time for the manager to forward the question.",
    "A few brief updates have allowed everyone to track the assignment without any one person becoming familiar with it.",
    "The occasional steering correction has been useful, particularly after changes in destination.",
    "Project risks are raised early enough to be copied into the status report before anyone has to act on them.",
    "The work has benefited from periodic confirmation that “as soon as possible” still refers to this week."
  ],
  detailed: [
    "Detailed written instructions have measurably improved the quality of the written instructions.",
    "Clear direction produces dependable results once all reviewers agree on what the directions say.",
    "The employee follows the documented process closely enough to expose where the document quietly ends.",
    "The checklist was completed in full, including an item nobody could explain after its author left.",
    "Assignments proceed most smoothly when they include a worked example and the name of the person allowed to interpret it.",
    "The employee asked for acceptance criteria. The team has agreed to discuss whether this sets a precedent.",
    "Thorough execution made it possible to trace one misunderstanding all the way back to the template.",
    "Written guidance has worked well except where it was developed by asking what people normally do.",
    "Several instructions were returned for clarification in much better shape than they were issued.",
    "The need for specifics has helped management discover that “use your judgment” was doing a great deal of work in the procedure.",
    "The process is repeatable provided the same person remains available to explain step four.",
    "When directions conflict, the employee has shown admirable restraint in waiting for the authors to meet each other."
  ]
};

const openingLines = [
  "The committee reviewed the available evidence in the order in which it was forwarded.",
  "This appraisal reflects the entire review period, as represented by the last three emails management received.",
  "The record was assembled from supervisor feedback, calendar entries, and a spreadsheet no one was prepared to replace.",
  "The review opened with a discussion of last year’s objectives. A copy has been requested.",
  "The employee’s contribution is evaluated against the expectations in effect on the date this form was printed.",
  "Several reviewers supplied comments. One supplied them in the correct field.",
  "This appraisal covers the period between the last appraisal and the reminder that the next one was overdue.",
  "Management has reviewed the employee’s work in considerable detail where a summary was available.",
  "The personnel file contains a number of favorable observations and one link that now requires permission.",
  "The following assessment incorporates feedback from people who worked with the employee and people who were copied.",
  "At the outset, the committee agreed to evaluate results. It then spent most of the session discussing the scale.",
  "The department elected to assess observable behavior after it was unable to agree on the meaning of impact.",
  "A search of the records turned up three job titles. This assessment applies to the duties common to all of them.",
  "The discussion began with considerable optimism. There was a free text field."
];

const officeObservations = [
  "A separate salary recommendation exists in a spreadsheet with a circulation of one.",
  "The employee was nominated for a new mentoring initiative. The initiative is still looking for someone to organize it.",
  "The committee received several favorable remarks that qualify as hearsay under the current form.",
  "There is no question that the employee is visible to leadership. The desk is on the way to the conference room.",
  "A complete record of contributions is maintained by Finance, provided the contributions were expenses.",
  "Three departments claimed partial credit and all three requested a separate cost center.",
  "The employee was cited by name in a slide deck that had previously been circulated only by role.",
  "The position description lists an other duties clause, which now accounts for most of the description.",
  "One stakeholder described the employee as indispensable and immediately asked whether the role could be shared across teams.",
  "The department has budgeted for professional development, subject to finding a course that takes place at lunch.",
  "The employee’s contributions figure prominently in the handover notes for several vacant positions.",
  "The self-assessment was received, acknowledged, and subsequently attached to a request for the self-assessment.",
  "The engagement survey confirms that somebody in the department had a very good quarter.",
  "The office has taken steps to recognize this work, beginning with a request for a headshot."
];

const closingLines = [
  "Management recommends carrying forward the current objectives, especially the ones that have already been approved.",
  "A promotion will be considered once the department has a vacancy at the level where the employee is currently working.",
  "For the next period, management recommends an objective whose completion can be verified without contacting the original sponsor.",
  "The employee is encouraged to develop greater visibility while continuing to perform all duties previously described as behind the scenes.",
  "Further progress will be assessed once the department has agreed on a unit of measurement.",
  "The committee will consider an expanded remit when someone can locate the existing one.",
  "Compensation will be addressed in a separate conversation, currently reflected on the calendar as tentative.",
  "Overall performance is satisfactory, pending the annual recalibration of what counts as satisfactory.",
  "The next review should revisit these findings when they are old enough to qualify as a trend.",
  "A formal development plan is recommended if someone can be found to develop it.",
  "The committee endorses continued progress and would like a brief explanation of where it is going.",
  "The next review period should focus on sustainability, particularly the sustainability of the current head count.",
  "The rating was rounded to the nearest available budget.",
  "One copy will be retained in the employee’s file and another in the folder the department actually uses.",
  "The review is complete upon acknowledgment. Agreement may be recorded on a separate form.",
  "No immediate changes are recommended, which the organization recognizes as a decision."
];
