import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import KirkCaseStudy from "../../../../components/case-study/KirkCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

const sections = [
  { id: "kirk-overview", label: "OVERVIEW" },
  { id: "kirk-navigation", label: "NAVIGATION & ACCESS" },
  { id: "kirk-content", label: "CONTENT EXPERIENCE" },
  { id: "kirk-social", label: "SOCIAL CONNECTIONS" },
  { id: "kirk-identity", label: "VISUAL LANGUAGE" },
  { id: "kirk-summary", label: "PROJECT SUMMARY" },
] as const;

export default function KirkCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="Kirk case study sections" offsetHeader>
      <KirkCaseStudy />
      <CaseStudyOutro category="uiux" currentId="project-02" />
    </CaseStudyFrame>
  );
}
