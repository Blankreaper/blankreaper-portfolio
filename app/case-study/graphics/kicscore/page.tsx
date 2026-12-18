import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import KicscoreCaseStudy from "../../../../components/case-study/KicscoreCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

import { pageMetadata } from "../../../../lib/metadata";

export const metadata = pageMetadata("/case-study/graphics/kicscore");

const sections = [
  { id: "overview", label: "OVERVIEW" },
  { id: "brand-rework", label: "BRAND REWORK" },
  { id: "visual-identity", label: "VISUAL IDENTITY" },
  { id: "thumbnail-design", label: "THUMBNAIL DESIGN" },
  { id: "project-summary", label: "PROJECT SUMMARY" },
] as const;

export default function KicscoreGraphicsCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="KICScore case study sections">
      <KicscoreCaseStudy />
      <CaseStudyOutro category="graphics" currentId="kicscore" />
    </CaseStudyFrame>
  );
}
