import { nextjsSections } from "@/lib/content/nextjs";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/nextjs");

export default async function NextjsPage() {
  return (
    <DocPage
      heading="Next.js"
      badge="Next.js Integration Guide"
      description="Learn how to integrate rbac-ui with your Next.js applications."
      sections={nextjsSections}
    />
  );
}
