export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionData = {
  total: number;
  days: ContributionDay[];
};

let cached: Promise<ContributionData | null> | undefined;

// Runs at build time. EN, FR and the OG image share one request.
export function getContributions(): Promise<ContributionData | null> {
  cached ??= (async () => {
    try {
      const res = await fetch(
        "https://github-contributions-api.jogruber.de/v4/mibienpanjoe?y=last",
      );
      if (!res.ok) return null;
      const data = await res.json();
      return { total: data.total.lastYear, days: data.contributions };
    } catch {
      return null;
    }
  })();
  return cached;
}
