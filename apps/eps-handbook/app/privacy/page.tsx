import { privacySections } from "@/lib/content/privacy";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <DocPage
      heading="Privacy"
      badge="Privacy Policy"
      description="What the rbac-ui website and library collect, and what they don't."
      sections={privacySections}
      showInstall={false}
    />
  );
}
