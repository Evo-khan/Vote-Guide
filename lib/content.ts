import {
  BadgeCheck,
  CalendarClock,
  ClipboardList,
  FileCheck2,
  Fingerprint,
  Landmark,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
  Vote,
} from "lucide-react";

export const features = [
  {
    icon: ClipboardList,
    title: "Registration clarity",
    description:
      "Understand eligibility, Form 6, address changes, and voter list checks without decoding government jargon.",
  },
  {
    icon: FileCheck2,
    title: "Document readiness",
    description:
      "Know which identity, age, and residence documents are commonly used before you start an application.",
  },
  {
    icon: CalendarClock,
    title: "Timeline intelligence",
    description:
      "Follow every phase from registration windows to counting day with plain-language explanations.",
  },
  {
    icon: Vote,
    title: "Polling day confidence",
    description:
      "Walk into the polling station knowing verification, queue, ballot unit, and VVPAT basics.",
  },
  {
    icon: ShieldCheck,
    title: "Neutral civic guidance",
    description:
      "The assistant explains process and rights. It does not campaign, rank parties, or tell people how to vote.",
  },
  {
    icon: Sparkles,
    title: "Simple AI answers",
    description:
      "Ask follow-up questions naturally and get step-by-step answers tuned for Indian citizens.",
  },
];

export const suggestedPrompts = [
  "How do I register to vote in India?",
  "What documents are usually required for voter registration?",
  "Explain polling day steps for a first-time voter.",
  "How can I transfer my constituency after moving?",
  "How do I check if my name is on the voter list?",
  "What should I do if details on my voter ID are wrong?",
];

export const faqs = [
  {
    question: "Can VoteGuide AI tell me who to vote for?",
    answer:
      "No. VoteGuide AI stays politically neutral. It explains election process, voter rights, official steps, and common terms so citizens can make their own informed decisions.",
  },
  {
    question: "Is this a replacement for official election websites?",
    answer:
      "No. It is a guidance layer. For final status, deadlines, forms, and constituency details, users should verify with the Election Commission of India or their state election office.",
  },
  {
    question: "Can first-time voters use it?",
    answer:
      "Yes. The product is designed around first-time voters and citizens who want clear, simple explanations of eligibility, documents, registration, and polling day flow.",
  },
  {
    question: "Does the assistant support Hindi and English?",
    answer:
      "The interface includes a Hindi / English preference toggle. The chat prompt also asks the AI to respond clearly and can handle language requests from the user.",
  },
];

export const testimonials = [
  {
    quote:
      "The strongest part is that it turns a complicated process into a checklist a first-time voter can actually follow.",
    name: "Aarav Mehta",
    role: "Campus civic volunteer",
  },
  {
    quote:
      "This would reduce repetitive help-desk questions during registration drives and make voters more confident.",
    name: "Nisha Rao",
    role: "Community organizer",
  },
  {
    quote:
      "Neutral, practical, and easy to scan. Exactly the tone public-service tools need.",
    name: "Kabir Sen",
    role: "Hackathon mentor",
  },
];

export const guideSections = [
  {
    icon: UserRoundCheck,
    title: "Register to Vote",
    summary: "A practical path for eligible Indian citizens applying for the first time.",
    details: [
      "Check that you are an Indian citizen and will be 18 years or older on the qualifying date announced for the roll.",
      "Use the official voter service portal or app to submit Form 6 for new registration.",
      "Keep proof of age and proof of ordinary residence ready before starting.",
      "Track your application and verify your name in the electoral roll after processing.",
    ],
  },
  {
    icon: FileCheck2,
    title: "Required Documents",
    summary: "Know the common document categories before applying or correcting details.",
    details: [
      "Age proof may include birth certificate, school certificate, PAN card, passport, or other accepted documents.",
      "Residence proof may include electricity bill, bank passbook, passport, rental agreement, or other accepted address documents.",
      "A passport-size photograph is usually required for registration.",
      "Accepted documents can vary by use case, so verify the latest official checklist before submission.",
    ],
  },
  {
    icon: Fingerprint,
    title: "Polling Day Guide",
    summary: "What to expect from arrival at the booth to casting your vote.",
    details: [
      "Confirm your polling station and voter list entry before leaving home.",
      "Carry an accepted photo identity document and any voter slip if available.",
      "At the booth, officials verify your identity, mark your finger, and direct you to the voting compartment.",
      "After pressing the button on the EVM, check the VVPAT slip window briefly to confirm the recorded choice.",
    ],
  },
  {
    icon: MapPin,
    title: "Transfer Constituency",
    summary: "For citizens who moved and need their voter record updated to a new address.",
    details: [
      "If you moved within the same constituency or to a different one, use the relevant official voter update form.",
      "Prepare current residence proof for the new address.",
      "Submit the application through the voter service portal or through local election office channels.",
      "After approval, verify that the old record is not duplicated and the new roll entry is correct.",
    ],
  },
  {
    icon: BadgeCheck,
    title: "First Time Voter Guide",
    summary: "A simple confidence checklist for a first election experience.",
    details: [
      "Register early and do not wait until election announcements create heavy demand.",
      "Save your EPIC number and polling station details once available.",
      "Read candidate affidavits and official notices from trusted sources.",
      "Plan travel, carry ID, keep your phone silent near the voting area, and follow polling staff instructions.",
    ],
  },
];

export const timelineSteps = [
  {
    icon: UserRoundCheck,
    title: "Registration",
    period: "Before roll closure",
    description:
      "Citizens apply, update details, or verify their names in the electoral roll. This is the phase where eligibility and documents matter most.",
  },
  {
    icon: Landmark,
    title: "Candidate nomination",
    period: "After election notification",
    description:
      "Candidates submit nomination papers, disclosures, and deposits. Election officials scrutinize nominations and publish valid candidates.",
  },
  {
    icon: Megaphone,
    title: "Campaigning",
    period: "Until silence period begins",
    description:
      "Parties and candidates communicate their plans under the Model Code of Conduct and campaign rules.",
  },
  {
    icon: Vote,
    title: "Voting day",
    period: "Polling schedule",
    description:
      "Voters visit assigned polling stations, verify identity, cast votes on EVMs, and confirm through VVPAT where applicable.",
  },
  {
    icon: ClipboardList,
    title: "Counting",
    period: "Declared counting date",
    description:
      "Votes are counted under official supervision. Counting trends may emerge during the day before final declarations.",
  },
  {
    icon: BadgeCheck,
    title: "Results",
    period: "After counting completes",
    description:
      "Returning officers declare winners, and official results are published through election authority channels.",
  },
];
