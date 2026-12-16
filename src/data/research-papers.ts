import { verifiedFaculty } from "./verified-paper-faculty"

export const researchPeriod = "2026 (Jan–Dec)"

export const researchPapers = [
  {
    faculty: "Mrs. Sharvani V",
    title: "Explainable machine learning for predicting the mechanical strength of Eco - friendly geopolymer concrete.",
    category: "Journal",
    quartile: "Q1",
    url: "https://link.springer.com/article/10.1007/s11709-026-1274-z",
  },
  {
    faculty: "Mr. SDN Hayath Ali",
    title: "Investigation of Grain Growth by Simulation Route with the Monte Carlo Potts Model Under Temperature and Precipitate Influence",
    category: "Journal",
    quartile: "Q2",
    url: "https://link.springer.com/article/10.1007/s40033-026-01061-6",
  },
  {
    faculty: "Mrs. Subhasree D C",
    title: "Comment on “Leveraging natural language processing artificial intelligence for automated data extraction of ejection fraction and strain from cardiovascular imaging reports”",
    category: "Journal",
    quartile: "Q2",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13682378/",
  },
  {
    faculty: "Mrs. Subhashree D C",
    title: "Comment on “deep learning in neuroimaging for neurodegenerative diseases: State-of-the-art, challenges, and opportunities”",
    category: "Journal",
    quartile: "Q2",
    url: "https://pubmed.ncbi.nlm.nih.gov/42208250/",
  },
  {
    authors: "Sharvani V, Subhashree D C, Girish Kumar D, Jennifer Mary S, Tunkarapalli Swetha",
    title: "Epi-Aware Lifeline Analytics: Inventory-Optimized Blood Demand Forecasting with Integrated Epidemiological Intelligence",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/6799",
  },
  {
    authors: "Subhashree D C, Sharvani V, Girish Kumar D, Sai Prakash Gubbala",
    title: "Smartphone Camera-based Real-Time Heart Rate Estimation under Varying Lighting",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/6600",
  },
  {
    authors: "Prakash O. Sarangamath, Jagadevi N. Puranikmath",
    title: "Monitoring and Mitigating Mode Collapse in GANS using KL Divergence and Jensen-Shannon Divergence-based Diversity Metrics",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/6151",
  },
  {
    authors: "P. Pani Rama Prasad, Girish Kumar D, C.K. Srinivas, Sadiya Farhad, Shaik Mohammad Taher",
    title: "Advancing Agro-Culture through Digital Innovation: A Smart Platform for Sustainable Agricultural Practices",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/5417",
  },
  {
    authors: "Sharvani V, Subhashree D C, Girish Kumar D, SDN Hayath Ali, Tannu Chaudhary",
    title: "SPOT-ENERGY: A Data Driven User-Centric Platform for Energy Forecasting and Optimization",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/6798",
  },
  {
    faculty: "Subhashree D C, Sharvani V, Girish Kumar D",
    authors: "Subhashree D C, Sharvani V, Girish Kumar D, M.M Harshitha, Sai Kumar S",
    title: "Deep Learning based Advanced Brain Tumor Classification",
    category: "Conference",
    url: "https://thegrenze.com/abstract/journal/6605",
  },
] as const

export function researchArchiveGroups(category: 'Journal' | 'Conference') {
  type Paper = { type: string; title: string; link: string; month: string; source: string }
  const groups = new Map<string, Paper[]>()
  for (const paper of researchPapers) {
    if (paper.category !== category) continue
    const faculty = verifiedFaculty(paper.url) ?? ('faculty' in paper ? paper.faculty : 'Faculty not listed')
    const papers = groups.get(faculty) ?? []
    papers.push({
      type: 'quartile' in paper ? `Journal (${paper.quartile})` : 'Conference',
      title: paper.title,
      link: paper.url,
      month: '2026',
      source: new URL(paper.url).hostname,
    })
    groups.set(faculty, papers)
  }
  return Array.from(groups, ([faculty, papers]) => ({ faculty, papers }))
}
