import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import LandGuruCaseStudy from "../../../../components/case-study/LandGuruCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

import { pageMetadata } from "../../../../lib/metadata";

export const metadata = pageMetadata("/case-study/graphics/landguru");

const sections = [{"id": "landguru-overview", "label": "OVERVIEW"}, {"id": "landguru-visual-direction", "label": "VISUAL DIRECTION"}, {"id": "landguru-dashboard", "label": "DASHBOARD"}, {"id": "landguru-color-typography", "label": "COLOR & TYPOGRAPHY"}, {"id": "landguru-smart-listings", "label": "SMART LISTINGS"}, {"id": "landguru-secure-payment", "label": "SECURE PAYMENT"}] as const;

export default function LandGuruCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="LandGuru case study sections">
      <LandGuruCaseStudy />
      <CaseStudyOutro category="graphics" currentId="landguru" />
    </CaseStudyFrame>
  );
}
