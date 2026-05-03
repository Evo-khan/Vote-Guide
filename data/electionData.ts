export type ElectionState = {
  name: string;
  turnout: string;
  topIssue: string;
  issues: string[];
  voters: string;
};

export const electionData: { states: ElectionState[] } = {
  states: [
    { name: "Uttar Pradesh", turnout: "58.4%", topIssue: "Employment", issues: ["Employment", "Price rise", "Infrastructure"], voters: "15+ crore" },
    { name: "Maharashtra", turnout: "61.2%", topIssue: "Inflation", issues: ["Inflation", "Jobs", "Urban infra"], voters: "9+ crore" },
    { name: "Bihar", turnout: "57.3%", topIssue: "Education", issues: ["Education", "Employment", "Road connectivity"], voters: "7+ crore" },
    { name: "West Bengal", turnout: "76.9%", topIssue: "Women safety", issues: ["Women safety", "Price rise", "Jobs"], voters: "5+ crore" },
    { name: "Tamil Nadu", turnout: "72.1%", topIssue: "Cost of living", issues: ["Cost of living", "Healthcare", "Education"], voters: "6+ crore" },
    { name: "Karnataka", turnout: "69.3%", topIssue: "Employment", issues: ["Employment", "Urban mobility", "Water"], voters: "5+ crore" },
    { name: "Kerala", turnout: "73.6%", topIssue: "Healthcare", issues: ["Healthcare", "Education", "Price rise"], voters: "2.7+ crore" },
    { name: "Gujarat", turnout: "64.1%", topIssue: "Price rise", issues: ["Price rise", "Roads & infra", "Employment"], voters: "4+ crore" },
    { name: "Rajasthan", turnout: "67.2%", topIssue: "Water", issues: ["Water", "Farmer welfare", "Employment"], voters: "5+ crore" },
    { name: "Madhya Pradesh", turnout: "66.4%", topIssue: "Farmer welfare", issues: ["Farmer welfare", "Jobs", "Roads"], voters: "5.5+ crore" },
    { name: "Andhra Pradesh", turnout: "79.6%", topIssue: "Employment", issues: ["Employment", "Education", "Infrastructure"], voters: "4+ crore" },
    { name: "Telangana", turnout: "71.5%", topIssue: "Urban infra", issues: ["Urban infra", "Employment", "Water"], voters: "3+ crore" },
    { name: "Odisha", turnout: "74.2%", topIssue: "Livelihood", issues: ["Livelihood", "Healthcare", "Transport"], voters: "3+ crore" },
    { name: "Punjab", turnout: "65.8%", topIssue: "Agriculture", issues: ["Agriculture", "Employment", "Drug abuse"], voters: "2+ crore" },
    { name: "Assam", turnout: "80.3%", topIssue: "Flood resilience", issues: ["Flood resilience", "Employment", "Connectivity"], voters: "2.4+ crore" },
  ],
};

