import { contactSections } from "@/lib/content/contact";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <DocPage
      heading="Contact"
      badge="Get in Touch"
      description="Report a bug, ask a question or contribute to rbac-ui."
      sections={contactSections}
      showInstall={false}
    />
  );
}
