import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import TootsyCaseStudy from "../../../../components/case-study/TootsyCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

const sections = [
  { id: "tootsy-overview", label: "OVERVIEW" },
  { id: "tootsy-discovery", label: "DISCOVERY" },
  { id: "tootsy-products", label: "PRODUCT EXPERIENCE" },
  { id: "tootsy-themes", label: "LIGHT & DARK" },
  { id: "tootsy-identity", label: "VISUAL LANGUAGE" },
  { id: "tootsy-summary", label: "PROJECT SUMMARY" },
] as const;

export default function TootsyCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="tootsy case study sections" offsetHeader>
      <TootsyCaseStudy />
      <CaseStudyOutro category="uiux" currentId="project-03" />
    </CaseStudyFrame>
  );
}
