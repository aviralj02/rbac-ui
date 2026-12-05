import { aboutSections } from "@/lib/content/about";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return (
    <DocPage
      heading="About"
      badge="About the Project"
      description="What rbac-ui is, who maintains it and what it does not do."
      sections={aboutSections}
      showInstall={false}
    />
  );
}
