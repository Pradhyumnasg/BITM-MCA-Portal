import PageHeader from "@/review/components/common/PageHeader";
import { ResearchPaperList } from "@/components/ResearchPaperList";

export default function ResearchContributionPage() {
  return <div>
    <PageHeader number="08" title="Research Contribution" description="Journal and conference papers published from January to December 2026." />
    <div className="container px-4 pb-12 md:px-8">
      <ResearchPaperList showCharts />
    </div>
  </div>;
}
