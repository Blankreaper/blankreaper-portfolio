import Home from "./home";
import { graphicsAssets, uiuxAssets } from "../lib/project-assets";
import { pageMetadata, siteUrl, title } from "../lib/metadata";

export const metadata = pageMetadata("/");

const personId = siteUrl + "#person";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Nazmul Shihab Shishir",
      alternateName: "Blankreaper",
      url: siteUrl,
      jobTitle: "UI/UX & Graphics Designer",
      knowsAbout: ["User interface design", "User experience design", "Interactive prototyping", "Visual identity", "Branding"],
      sameAs: [
        "https://github.com/Blankreaper",
        "https://www.linkedin.com/in/blankreaper",
        "https://www.behance.net/blankreaper",
        "https://dribbble.com/blankreaper",
      ],
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      name: title,
      url: siteUrl,
      inLanguage: "en",
      author: { "@id": personId },
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Home assets={{ ...graphicsAssets(), ...uiuxAssets() }} />
    </>
  );
}
