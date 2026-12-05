import { reactSections } from "@/lib/content/react";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/react");

export default async function ReactPage() {
  return (
    <DocPage
      heading="React"
      badge="React API Reference & Integration Guide"
      description="Learn how to integrate rbac-ui with your React applications."
      sections={reactSections}
    />
  );
}
