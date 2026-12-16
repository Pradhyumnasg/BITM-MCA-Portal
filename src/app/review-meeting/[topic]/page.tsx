import { notFound, redirect } from "next/navigation";
import { ResearchPaperList } from "@/components/ResearchPaperList";
import PageHeader from "@/review/components/common/PageHeader";
import { reviewSections } from "@/review/data/review-sections";

const previousTopics = new Set([
  "2nd-sem-result", "3rd-sem-result", "department", "events", "faculty",
  "faculty-feedback", "proctoring", "publications", "research", "syllabus",
]);

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const index = reviewSections.findIndex(section => section.path === `/review-meeting/${topic}`);
  if (index === -1) {
    if (previousTopics.has(topic)) redirect("/review-meeting/agenda");
    notFound();
  }

  const isResearch = topic === "research-contribution";
  return <>
    <PageHeader number={String(index + 2).padStart(2, "0")} title={reviewSections[index].name}
      description={isResearch ? "Journal and conference papers published from January to December 2026." : "Meeting data will be added here."} />
    {isResearch && <div className="container px-4 pb-12 md:px-8"><ResearchPaperList showCharts /></div>}
  </>;
}
