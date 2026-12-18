import CaseStudyFrame from "../../../../components/case-study/CaseStudyFrame";
import FastGoTravelCaseStudy from "../../../../components/case-study/FastGoTravelCaseStudy";
import CaseStudyOutro from "../../../../components/case-study/CaseStudyOutro";

import { pageMetadata } from "../../../../lib/metadata";

export const metadata = pageMetadata("/case-study/graphics/fastgo-travel");

const sections = [{"id": "fastgo-travel-overview", "label": "OVERVIEW"}, {"id": "fastgo-travel-visual-direction", "label": "VISUAL DIRECTION"}, {"id": "fastgo-travel-wordmark-typography", "label": "WORDMARK & TYPOGRAPHY"}, {"id": "fastgo-travel-color-direction", "label": "COLOR DIRECTION"}, {"id": "fastgo-travel-showcase-03", "label": "FINAL SHOWCASE"}] as const;

export default function FastGoTravelCaseStudyPage() {
  return (
    <CaseStudyFrame sections={sections} label="FastGo Travel case study sections">
      <FastGoTravelCaseStudy />
      <CaseStudyOutro category="graphics" currentId="fastgo-travel" />
    </CaseStudyFrame>
  );
}
