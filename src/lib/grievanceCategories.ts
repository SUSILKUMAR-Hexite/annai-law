/** Student grievance categories and which committee handles each. Shared by the form and the API. */

export type CommitteeKey = "SGRC" | "ANTI_RAGGING" | "ICC" | "EQUAL_OPPORTUNITY";

export const COMMITTEES: Record<CommitteeKey, string> = {
  SGRC: "Students Grievance Redressal Committee",
  ANTI_RAGGING: "Anti-Ragging Committee",
  ICC: "Internal Complaints Committee (POSH)",
  EQUAL_OPPORTUNITY: "SC / ST & Equal Opportunity Cell",
};

export const GRIEVANCE_CATEGORIES: { id: string; label: string; committee: CommitteeKey }[] = [
  { id: "academic", label: "Academic / Teaching", committee: "SGRC" },
  { id: "examination", label: "Examinations & Results", committee: "SGRC" },
  { id: "fees", label: "Fees & Scholarships", committee: "SGRC" },
  { id: "facilities", label: "Infrastructure, Library & Facilities", committee: "SGRC" },
  { id: "administration", label: "Administration & Certificates", committee: "SGRC" },
  { id: "ragging", label: "Ragging", committee: "ANTI_RAGGING" },
  { id: "harassment", label: "Sexual Harassment (POSH)", committee: "ICC" },
  { id: "discrimination", label: "Discrimination / Equal Opportunity", committee: "EQUAL_OPPORTUNITY" },
  { id: "other", label: "Other", committee: "SGRC" },
];

export const GRIEVANCE_LIMITS = { subject: 150, description: 5000, name: 100, registerNo: 40, email: 160, phone: 20 };
