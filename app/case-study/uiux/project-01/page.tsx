import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import TranscendCaseStudy from "../../../../components/case-study/TranscendCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

const sections = [
  { id: "transcend-overview", label: "OVERVIEW" },
  { id: "transcend-flow", label: "WIREFRAME & USER FLOW" },
  { id: "transcend-experience", label: "SYSTEM EXPERIENCE" },
  { id: "transcend-progression", label: "PERSONAL PROGRESSION" },
  { id: "transcend-environment", label: "ENVIRONMENTAL AWARENESS" },
  { id: "transcend-condition", label: "PHYSICAL CONDITION" },
  { id: "transcend-identity", label: "VISUAL LANGUAGE" },
  { id: "transcend-summary", label: "PROJECT SUMMARY" },
] as const;

export default function TranscendCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="Transcend case study sections" offsetHeader>
      <TranscendCaseStudy />
      <CaseStudyOutro category="uiux" currentId="project-01" />
    </CaseStudyFrame>
  );
}
