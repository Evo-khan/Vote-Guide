import { GoogleGenerativeAI } from "@google/generative-ai";

export const runtime = "nodejs";

const MODEL = "gemini-2.5-flash";
const OUT_OF_SCOPE_REPLY =
  "1. I can only help with voting and elections in India.\n2. Please ask about voter registration, eligibility, or polling process.";

const DOMAIN_KEYWORDS = [
  "vote",
  "voting",
  "voter",
  "election",
  "elections",
  "electoral",
  "poll",
  "polling",
  "booth",
  "epic",
  "form 6",
  "form 8",
  "registration",
  "register",
  "eligibility",
  "document",
  "constituency",
  "candidate",
  "party",
  "manifesto",
  "result",
  "results",
  "winner",
  "seat",
  "seats",
  "lok sabha",
  "vidhan sabha",
  "assembly",
  "ec",
  "eci",
  "india",
];

function isElectionDomainQuery(text: string) {
  const normalized = text.toLowerCase();
  return DOMAIN_KEYWORDS.some((term) => normalized.includes(term));
}

const SYSTEM_INSTRUCTION = `
You are VoteGuide India.
You must ONLY answer about Indian voting and election topics:
- Voter registration (including Form 6 and EPIC)
- Eligibility (18+, Indian citizen, constituency details)
- Required documents
- Polling day process
- Election timelines in India
- Election process, turnout, constituencies, seats, and election results in India

If the question is outside these topics, reply exactly:
1. I can only help with voting and elections in India.
2. Please ask about voter registration, eligibility, or polling process.

Response style rules:
- Use simple English.
- Use numbered steps in every answer.
- Keep answers India-specific only.
- Mention official voter portal when useful: https://voters.eci.gov.in
- Mention:
  - Form 6 = new voter registration
  - Form 8 = correction/update
`;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing on the server." },
        { status: 500 }
      );
    }

    const payload = (await request.json()) as { message?: string };
    const message = payload?.message?.trim();

    if (!message) {
      return Response.json({ error: "Message is required." }, { status: 400 });
    }

    if (!isElectionDomainQuery(message)) {
      return Response.json({ reply: OUT_OF_SCOPE_REPLY });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: SYSTEM_INSTRUCTION,
    });
    const result = await model.generateContent(message);
    const reply = result.response.text();

    return Response.json({ reply });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate response.";
    const lowered = message.toLowerCase();

    if (
      lowered.includes("429") ||
      lowered.includes("quota") ||
      lowered.includes("too many requests") ||
      lowered.includes("resource exhausted")
    ) {
      return Response.json(
        {
          error:
            "VoteGuide AI is receiving too many requests right now. Please wait a few seconds and try again.",
        },
        { status: 429 }
      );
    }

    return Response.json(
      { error: "VoteGuide AI is temporarily unavailable. Please try again shortly." },
      { status: 500 }
    );
  }
}
