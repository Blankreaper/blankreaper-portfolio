import CaseStudyPage from "./case-study-client";
export default function Page({ params }: { params: Promise<{ category: string; id: string }> }) { return <CaseStudyPage params={params} />; }
