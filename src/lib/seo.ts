export function getMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.testingexplained.com";
  try {
    return new URL(raw);
  } catch {
    return new URL("https://www.testingexplained.com");
  }
}

export const ogCopy = {
  title: "Testing Explained | Ship without hiring a QA team",
  description:
    "We install an AI testing system in your codebase. It writes, runs, and maintains your Playwright tests — reviewed by a lead SDET, so the tests actually catch bugs.",
} as const;
