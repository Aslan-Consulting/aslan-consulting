export function getMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.testingexplained.com";
  try {
    return new URL(raw);
  } catch {
    return new URL("https://www.testingexplained.com");
  }
}

export const ogCopy = {
  title: "Testing Explained | A testing system your team can own",
  description:
    "Testing Explained builds the Playwright test architecture your team can own, so you ship faster with fewer flakes.",
} as const;
