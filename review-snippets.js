"use strict";

const deliveryLines = {
  early: [
    "turned in the first draft before the kickoff. The kickoff went ahead as planned.",
    "routinely crosses the finish line while the department is still deciding what to call the race.",
    "regularly gives approvers an extra week to request the original version.",
    "cleared the backlog in time for the task force on backlog reduction to claim an early win.",
    "completes assignments ahead of schedule, a habit that has complicated the way management estimates effort.",
    "submitted the quarterly report while the previous quarter’s report was still being circulated for comment.",
    "finishes with time to spare even after management uses up the buffer it built into the schedule.",
    "showed that the expedited process works much like starting the work as soon as it comes in.",
    "delivered two days early. The dashboard marked the work “on time,” its highest rating.",
    "typically has an answer by the time the request gets a tracking number.",
    "has created enough room in the schedule for management to add a second launch.",
    "completed the work before the sponsor could secure an extension. The sponsor would appreciate more notice next time."
  ],
  mostly: [
    "delivers work within the window in which it can still be called a priority.",
    "has met enough deadlines to keep the quarterly chart the same color.",
    "wrapped up the project on the date eventually selected for the record.",
    "routinely submits work shortly before someone asks about it.",
    "typically delivers by close of business in at least one of the company’s time zones.",
    "kept the work on schedule through several changes to the schedule.",
    "met the deadline even after management started calling it a target. The distinction was important to several people.",
    "finished the quarter with a respectable balance of completed work and explanations.",
    "can be counted on to close a ticket shortly before it becomes the subject of a separate meeting.",
    "handled the regular workload so reliably that management started treating it as spare capacity.",
    "hands in most assignments while there is still time to thank everyone for their patience.",
    "kept the calendar accurate enough that, by the end of the quarter, the team needed just one version."
  ],
  late: [
    "recently closed an item that several coworkers recognized from their orientation.",
    "has helped the department distinguish between the published deadline and the date by which the team actually needs the work.",
    "has shown that a deliverable can remain overdue across two fiscal years and still count as a quick win.",
    "offered a revised estimate ahead of schedule. This is being tracked as a separate accomplishment.",
    "kept the project open long enough for a second sponsor to inherit the same problem.",
    "delivered after the reminder sequence ended, which the system recorded as unassisted completion.",
    "handed off the finished work at the same meeting in which the team introduced its replacement.",
    "gave the team time to prepare two contingency plans and a retrospective.",
    "has been asked to include the month when providing a target date.",
    "gave a detailed account of what remained to be done. The account itself was the week’s only on-time delivery.",
    "finished the assignment after a delay that the project plan now lists as a dependency.",
    "has moved several deadlines beyond the period shown on the dashboard. The dashboard now looks much better."
  ]
};

const meetingLines = {
  leads: [
    "Discussions generally conclude with a decision to involve someone who was never invited.",
    "The group has demonstrated that it can fill a 30-minute slot with as few as two agenda items.",
    "The standing meeting now has subcommittees. They share a standing meeting.",
    "Attendees receive clear assignments. Some first learn about them in the minutes.",
    "An instinct for drawing others into the discussion has broadened participation, sometimes through a follow-up sent to people who had already left.",
    "Questions are welcome and usually warrant their own meeting invitations.",
    "The agenda has survived three reorganizations and is expected to outlast its remaining items.",
    "The team has benefited from a firm hand in settling such thorny questions as who should create the shared document.",
    "Meetings now end with a recap of the decisions the group would have made if the right people had attended.",
    "Even brief disagreements are given enough time to become recurring meetings.",
    "The phrase “I’ll give everyone five minutes back” is consistently delivered with four minutes remaining.",
    "The meeting routinely produces a decision, an exception to the decision, and a person responsible for telling Finance."
  ],
  listens: [
    "Meeting notes are available to anyone seeking a written record of what remains undecided.",
    "Careful listening has preserved a record of who first suggested the meeting.",
    "The minutes distinguish between people who agreed and people who had another call.",
    "Colleagues rely on these notes when they remember agreeing to something different.",
    "The record is sufficiently thorough to identify the exact moment a routine update became a strategic concern.",
    "Several agenda items survive solely because they are accurately transcribed.",
    "People regularly praise the notes and promise to read them.",
    "The minutes were impartial enough that both sides of a disagreement forwarded the same email as evidence.",
    "One meeting took five minutes to adjourn. The summary took one minute to read and contained an actual decision.",
    "The record captures both the decisions and the brief intervals during which everyone believed a decision had been made.",
    "A talent for listening has made it possible to distinguish substantive objections from microphone trouble.",
    "The team can now search the minutes for unresolved work by year."
  ],
  vanishes: [
    "Participation is concentrated in the opening minutes, when most of the optimism is still available.",
    "Several meetings have continued in this employee’s absence, which the committee considers a sign of team resilience.",
    "The employee usually discovers a scheduling conflict just as the discussion turns to finding a volunteer.",
    "The employee has a documented record of leaving before anyone gets screen sharing to work.",
    "The team has come to regard a sudden hard stop as an informal vote on the agenda.",
    "The employee’s attendance record benefits from the company’s practice of counting anyone who joins as present for the entire meeting.",
    "By the time anyone proposes a follow-up date, the employee has usually left the meeting.",
    "With the camera off, the employee appears to be present until someone asks a direct question.",
    "The notes often record an early departure immediately before an item is assigned to the employee.",
    "Meeting exits have become a reliable early indicator that the group is about to discuss next steps.",
    "Leaving meetings early has freed up hours on the employee’s calendar, in blocks too short to do much with.",
    "The employee has a standing conflict with the part of the meeting after the status updates."
  ]
};

const initiativeLines = {
  independent: [
    "Minimal supervision has allowed management to learn of several initiatives only after their completion.",
    "Independent judgment is frequently exercised during the interval between a question and management’s reply.",
    "There is a demonstrated talent for solving problems before a steering committee can claim jurisdiction.",
    "The employee has been trusted to work without a checklist and, on several occasions, without a current org chart.",
    "The department appreciates the employee’s ability to find useful work while leadership is still deciding on a strategy.",
    "The employee made several improvements without raising the issues with management, leaving unusually little paperwork behind.",
    "Work has progressed steadily even though the last person to approve its scope has left the company.",
    "The employee has needed so little oversight that the first progress review took place after the work was finished.",
    "The employee tends to send questions along with proposed answers. Management still reviews both.",
    "The employee makes routine decisions promptly, leaving executives free to review them after the fact.",
    "The most effective handoff this quarter consisted of a folder, a description, and no further conversation.",
    "By the time the team named a sponsor for one proposal, the employee had already put it into practice."
  ],
  checkins: [
    "A short check-in usually gets everyone to agree again on what the assignment entails.",
    "Occasional guidance has kept the work aligned with whichever priorities were discussed most recently.",
    "The check-in generally confirms that work is proceeding and that another check-in would be prudent.",
    "A weekly reminder has been sufficient to keep the assignment in roughly the same department.",
    "The employee works well between checkpoints, especially when the checkpoints are far enough apart to permit work.",
    "Light supervision has kept several different interpretations of the assignment from turning into separate projects.",
    "Regular conversations have kept the work aligned with both the written request and the request management remembers making.",
    "The employee generally seeks clarification while there is still time for the manager to forward the question.",
    "A few brief updates have let everyone track the assignment without anyone having to learn the details.",
    "Occasional guidance has helped, especially when management changes its mind about the goal.",
    "Project risks are raised early enough to be copied into the status report before anyone has to act on them.",
    "The work has benefited from periodic confirmation that “as soon as possible” still refers to this week."
  ],
  detailed: [
    "Requests for more detailed instructions have measurably improved the quality of the instructions.",
    "Clear direction produces dependable results once all reviewers agree on what the directions say.",
    "The employee follows the instructions closely enough to find the exact point where the documentation stops.",
    "The checklist was completed in full, including an item nobody could explain after its author left.",
    "Assignments proceed most smoothly when they include a worked example and the name of the person allowed to interpret it.",
    "The employee asked for acceptance criteria. The team has agreed to discuss whether this sets a precedent.",
    "Thorough execution made it possible to trace one misunderstanding all the way back to the template.",
    "The written guidance has worked well except in sections based on what people said they usually do.",
    "Several instructions that the employee returned for clarification came back in much better shape.",
    "Requests for specifics helped management discover how much of the procedure rested on the words “use your judgment.”",
    "The process is repeatable provided the same person remains available to explain step four.",
    "When instructions conflict, the employee shows admirable restraint by waiting for the authors to speak to each other."
  ]
};

const openingLines = [
  "The committee reviewed the available evidence in the order in which it was forwarded.",
  "This appraisal reflects the entire review period, as represented by the last three emails management received.",
  "The record was assembled from supervisor feedback, calendar entries, and a spreadsheet no one was prepared to replace.",
  "The review opened with a discussion of last year’s objectives. The committee has since requested a copy of them.",
  "The employee’s contribution is evaluated against the expectations in effect on the date this form was printed.",
  "Several reviewers supplied comments. One supplied them in the correct field.",
  "This appraisal covers the period between the last appraisal and the reminder that the next one was overdue.",
  "Management reviewed the employee’s work in considerable detail wherever it could find a summary.",
  "The personnel file contains a number of favorable observations and one link to a document that now requires permission.",
  "The following assessment incorporates feedback from people who worked with the employee and people who were copied on the emails.",
  "At the outset, the committee agreed to evaluate results. It then spent most of the session discussing the scale.",
  "The department chose to assess observable behavior after it failed to agree on what “impact” meant.",
  "A search of the records turned up three job titles. This assessment applies to the duties common to all of them.",
  "The discussion began with considerable optimism. The form had a field for comments."
];

const officeObservations = [
  "A separate spreadsheet contains the salary recommendation. One person has access.",
  "The employee was nominated for a new mentoring initiative. The initiative is still looking for someone to organize it.",
  "The committee received several favorable remarks. The current form classifies them as hearsay.",
  "There is no question that the employee is visible to leadership. The desk is on the way to the conference room.",
  "A complete record of contributions is maintained by Finance, provided the contributions were expenses.",
  "Three departments claimed partial credit, and each requested its own cost center.",
  "A slide deck finally credited the employee by name. Earlier versions had listed only a job title.",
  "The job description includes an “other duties as assigned” clause that now covers most of the work.",
  "One stakeholder described the employee as indispensable and immediately asked whether the role could be shared across teams.",
  "The department has budgeted for professional development, provided the employee can find a course that fits into a lunch break.",
  "The employee’s contributions figure prominently in the handover notes for several vacant positions.",
  "The self-assessment was received, acknowledged, and subsequently attached to a request for the self-assessment.",
  "The engagement survey confirms that somebody in the department had a very good quarter.",
  "The office has taken steps to recognize this work, beginning with a request for a headshot."
];

const closingLines = [
  "Management recommends carrying forward the current objectives, especially the ones that have already been approved.",
  "Management will consider a promotion once it can advertise the job the employee already does.",
  "For the next period, management recommends an objective whose completion can be verified without contacting the original sponsor.",
  "The employee is encouraged to develop greater visibility while continuing to perform all duties previously described as behind the scenes.",
  "Further progress will be assessed once the department has agreed on a unit of measurement.",
  "The committee will consider an expanded remit when someone can locate the existing one.",
  "Compensation will be discussed at a separate meeting. The invitation is still marked tentative.",
  "Overall performance is satisfactory, pending the annual recalibration of what counts as satisfactory.",
  "The next review should revisit these findings when they are old enough to qualify as a trend.",
  "A formal development plan is recommended if someone can be found to develop it.",
  "The committee endorses continued progress and would like a brief explanation of where it is going.",
  "The next review period should focus on sustainability, particularly the sustainability of the current head count.",
  "The rating was rounded to the nearest available budget.",
  "One copy will go in the employee’s file and another in the folder the department actually uses.",
  "The review is complete upon acknowledgment. Agreement may be recorded on a separate form.",
  "No immediate changes are recommended, which the organization recognizes as a decision."
];
