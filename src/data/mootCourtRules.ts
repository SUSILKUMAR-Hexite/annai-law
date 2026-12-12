/** Moot Court Association Rules and Regulations (Annai College of Law). */

export type RuleItem = string | { text: string; sub: string[] };
export type RuleSection = { title: string; items: RuleItem[] };

export const MOOT_RULES_OBJECTIVES =
  "The Moot Court Association (hereinafter “MCA”) of Annai College of Law has framed the following Rules and Regulations for the selection of student teams for moot court competitions, with the objective of promoting excellence in advocacy, legal research, drafting and courtroom skills among students, and to ensure fairness, transparency, uniformity and professionalism. These Rules shall govern the registration, conduct, evaluation, selection and participation of students in competitions conducted by the MCA of the College. All participants shall be deemed to have accepted and agreed to abide by these Rules upon registration.";

export const MOOT_RULES: RuleSection[] = [
  {
    title: "Eligibility",
    items: [
      "Only students who are currently enrolled in a regular course of study at Annai College of Law shall be eligible to participate.",
      "Students who have completed their course of study or have ceased to be students of the College shall not be eligible to participate.",
      "A student who is under academic suspension, disciplinary proceedings, disciplinary probation, or has otherwise been debarred from participation by the College shall be ineligible to participate during the period of such restriction.",
      "Eligibility shall be subject to the requirements prescribed by the organisers of the respective external moot court competition.",
    ],
  },
  {
    title: "External Moot Court Participation and Representation",
    items: [
      "No student or team shall represent Annai College of Law in an external moot court competition unless the team has been duly selected, recognised or authorised by the MCA.",
      "Participation in an external moot court competition on behalf of the College shall ordinarily be subject to qualification prescribed by the MCA.",
      "Where the rules of an external competition permit direct participation or provide for direct qualification, the same shall be subject to prior approval of the MCA.",
    ],
  },
  {
    title: "Registration",
    items: [
      "Students desirous of participating in Moot Court shall register within the period prescribed in the official notification issued by the MCA.",
      "Registration shall be completed in the prescribed format and through the mode notified by the MCA.",
      "Every participant shall provide accurate and complete information at the time of registration.",
      "Registration shall be deemed complete only upon submission of all required details/documents within the prescribed deadline.",
      "The registration deadline shall be strictly adhered to unless an extension is specifically notified by the MCA.",
      "The MCA shall have the authority to reject incomplete, defective or late registrations, subject to the provisions relating to late registration under these Rules.",
    ],
  },
  {
    title: "Late Registration and Insufficient Participation",
    items: [
      "No registration submitted after the prescribed deadline shall ordinarily be entertained.",
      {
        text: "Where the number of registered teams is insufficient for the effective conduct of the Moot Court, the MCA may, at its discretion:",
        sub: ["extend the registration deadline; or", "issue a fresh notification inviting additional registrations."],
      },
      "Any extended deadline shall be communicated officially to all concerned students.",
      "No registration shall be entertained after the extended deadline except under exceptional circumstances and with the approval of the MCA.",
    ],
  },
  {
    title: "Team Composition and Substitution",
    items: [
      "The composition of each team shall be in accordance with the requirements prescribed for the concerned external moot court competition.",
      "A team may seek substitution or alteration of its members by submitting a written request to the MCA within the prescribed period.",
      "Any substitution shall be subject to approval by the MCA and strictly in compliance with the rules of the concerned external competition.",
      "Complete substitution of all members of the original team shall ordinarily not be permitted.",
      "At least one member of the originally registered team shall continue to remain part of the reconstituted team, unless otherwise permitted by the MCA for valid and exceptional reasons.",
      "A student shall not represent more than one team.",
      "A team should not participate in more than three moot court competitions, except in exceptional circumstances, with the prior approval of the MCA.",
      "Once the final team list has been published, no alteration shall be permitted except with the prior approval of the MCA.",
    ],
  },
  {
    title: "Memorials and Written Submissions",
    items: [
      "Where the MCA requires the submission of memorials, written submissions or any other document, the same shall be prepared and submitted in accordance with the prescribed format.",
      "All submissions shall be made within the deadline notified by the MCA.",
      {
        text: "Participants shall ensure that their submissions comply with the prescribed requirements relating to:",
        sub: ["formatting;", "citation;", "page limits;", "font and spacing;", "any other requirements prescribed for the competition."],
      },
      "Late submission of memorials or written submissions may result in rejection or disqualification, depending upon the nature and extent of the violation.",
      "Any instance of plagiarism, fabrication of authorities, fraudulent submission, or deliberate misrepresentation may result in disqualification and referral to the MCA for further action.",
    ],
  },
  {
    title: "Duration and Structure of the Internal Challenger",
    items: [
      "The duration of each oral round per team shall be as specified in the competition notification.",
      {
        text: "The Moot Court Coordinator, in consultation with the judges, may modify the duration depending upon:",
        sub: ["the number of participating teams;", "the nature of the competition;", "the number of rounds; and", "other administrative requirements."],
      },
      {
        text: "The format of the Internal Challenger may include:",
        sub: ["Memorial/Research Qualification Round;", "Preliminary Oral Rounds;", "Final Round, as may be determined by the MCA."],
      },
    ],
  },
  {
    title: "Role and Responsibilities of the Moot Court Coordinator",
    items: [
      "The Moot Court Coordinator shall act as a neutral facilitator for the smooth and fair conduct of moot courts.",
      {
        text: "The Coordinator shall be responsible for:",
        sub: [
          "receiving and verifying registrations;",
          "selection of moot teams;",
          "communicating relevant instructions to the teams;",
          "conducting training sessions for drafting;",
          "guidance to conduct research;",
          "conducting mock moots;",
          "organising moot court competitions;",
          "ensuring compliance with the competition rules;",
          "collaborating with faculty and legal experts;",
          "participating in external moot competitions; and",
          "maintaining official records and score sheets.",
        ],
      },
    ],
  },
  {
    title: "Binding Nature of Decisions",
    items: [
      "The decision of the judge or panel of judges with respect to academic evaluation and scoring shall be final, subject only to the grievance mechanism specifically provided under these Rules.",
      "Administrative decisions relating to the conduct and management of the Moot Court shall be taken by the MCA.",
    ],
  },
  {
    title: "Selection Regulations",
    items: [
      "Where a selected team is subsequently unable to participate in the concerned external competition, the MCA may consider the next highest-scoring eligible team for representation, subject to the rules of the external competition.",
      "The official score sheet/result of the Moot Court shall be maintained by the MCA.",
      "The results shall be communicated to the participating teams after completion of the competition.",
      "The selection process shall be conducted in a manner consistent with fairness, transparency and equal opportunity.",
    ],
  },
  {
    title: "Reporting of External Competitions",
    items: [
      "Every team representing Annai College of Law in an external moot court, trial advocacy, client counselling, ADR or allied competition shall report the result of the competition to the MCA.",
      "The above report shall be made to the Moot Coordinators or such other person designated by the College.",
      {
        text: "The report shall, wherever applicable, include:",
        sub: [
          "name of the competition;",
          "name of the organising institution;",
          "rounds participated in;",
          "rounds qualified;",
          "overall result;",
          "awards/ranks received; and",
          "other relevant achievements.",
        ],
      },
      "Failure to comply with the reporting requirement may result in appropriate administrative action by the MCA.",
    ],
  },
  {
    title: "Grievance Redressal Mechanism",
    items: [
      "Any participant who has a genuine objection, complaint or grievance relating to the conduct of a Moot Court shall raise the same to the Grievance Redressal Committee (GRC) in the prescribed manner.",
      "Grievances shall ordinarily be submitted in writing within the time specified in the competition notification.",
      {
        text: "The grievance shall clearly state:",
        sub: ["the issue complained of;", "the relevant facts;", "the rule/procedure allegedly violated; and", "the relief or clarification sought."],
      },
      "The decision of the GRC shall be communicated to the concerned participant/team within a reasonable period.",
      "Where an appeal mechanism is provided, the aggrieved participant may prefer an appeal before the designated Faculty Coordinator within the prescribed period.",
    ],
  },
  {
    title: "Interpretation and Amendment of Rules",
    items: [
      "The MCA may amend, modify or supplement these Rules where necessary to ensure the effective and fair conduct of moot courts.",
      "Any matter not expressly provided for in these Rules shall be decided by the MCA in consultation with the Faculty Coordinator.",
      "Where the rules of an external competition conflict with any procedural provision of these Rules, the requirements of the external competition shall prevail to the extent necessary for participation in that competition.",
      "Any amendment shall be duly communicated to the students before it is applied, wherever practicable.",
    ],
  },
  {
    title: "General Code of Conduct",
    items: [
      "All participants shall comply with the dress code, attendance requirements, reporting time and other instructions issued by the MCA.",
      {
        text: "Participants shall maintain decorum and respect towards:",
        sub: ["judges;", "faculty members;", "Moot Court Association members;", "fellow participants; and", "administrative and support staff."],
      },
      "Any form of intimidation, misconduct, harassment, cheating, impersonation, deliberate misrepresentation or attempt to improperly influence the outcome of the competition shall constitute a violation of these Rules.",
      "Serious violations may be referred to the appropriate disciplinary authority of the College in addition to any action taken under these Rules.",
    ],
  },
];
