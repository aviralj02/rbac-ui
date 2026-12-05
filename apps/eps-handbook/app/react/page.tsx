import { reactSections } from "@/lib/content/react";
import { DocPage } from "@/app/components/doc-page";

export default async function ReactPage() {
  return (
    <DocPage
      heading="React"
      badge="React Integration Guide"
      description="Learn how to integrate rbac-ui with your React applications."
      sections={reactSections}
    />
  );
}
