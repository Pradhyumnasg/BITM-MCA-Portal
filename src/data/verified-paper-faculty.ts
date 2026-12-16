// Author lists checked against publisher pages and linked faculty profiles.
// Profile /prof-subhashree-d-c identifies the faculty card labelled Subhashree S.
const verifiedMatches: Record<string, string[]> = {
  "s11709-026-1274-z": ["Mrs. Sharvani"],
  "s40033-026-01061-6": ["Dr. Hayath Ali"],
  "PMC13682378": ["Mrs. Subhashree S"],
  "42208250": ["Mrs. Subhashree S", "Dr. Girish Kumar D"],
  "10.1016/j.jns.2026.126003": ["Mrs. Subhashree S", "Dr. Girish Kumar D"],
  "journal/6799": ["Mrs. Sharvani", "Mrs. Subhashree S", "Dr. Girish Kumar D", "Mrs. Jennifer Mary S"],
  "journal/6600": ["Mrs. Subhashree S", "Mrs. Sharvani", "Dr. Girish Kumar D"],
  "journal/6151": ["Mr. Prakash Sarangamath"],
  "journal/5417": ["Dr. Girish Kumar D"],
  "journal/6798": ["Mrs. Sharvani", "Mrs. Subhashree S", "Dr. Girish Kumar D", "Dr. Hayath Ali"],
  "journal/6605": ["Mrs. Subhashree S", "Mrs. Sharvani", "Dr. Girish Kumar D", "Ms. MM Harshitha"],
  "2026.I1.015": ["Mrs. Subhashree S"],
  "4866/2848": ["Dr. Hayath Ali"],
  // https://advancedengineeringscience.com/article/pdf/2024/304.pdf
  "2024/304.html": ["Mrs. Subhashree S", "Dr. Girish Kumar D"],
  // https://papers.lichess.org/ lists the proceedings authors.
  "11035271": ["Dr. Girish Kumar D", "Mrs. Subhashree S"],
  // BITM's publication record confirms these existing faculty attributions.
  "10690668": ["Dr. Girish Kumar D"],
  "10763003": ["Mrs. Subhashree S"],
  "10561056": ["Dr. Hayath Ali"],
  "10601813": ["Dr. Hayath Ali"],
  "itmconf_keis2025_01015": ["Dr. Girish Kumar D"],
};

export function verifiedFaculty(url: string): string | undefined {
  const match = Object.entries(verifiedMatches).find(([key]) => url.includes(key));
  return match?.[1].join(", ");
}

export function withVerifiedFaculty<T extends { link?: string }>(groups: { faculty: string; papers: T[] }[]) {
  const result = new Map<string, T[]>();
  for (const group of groups) {
    for (const paper of group.papers) {
      const faculty = verifiedFaculty(paper.link ?? "") ?? group.faculty;
      const papers = result.get(faculty) ?? [];
      papers.push(paper);
      result.set(faculty, papers);
    }
  }
  return Array.from(result, ([faculty, papers]) => ({ faculty, papers }));
}
