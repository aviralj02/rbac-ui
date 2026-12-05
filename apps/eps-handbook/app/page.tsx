import { philosophySections } from "@/lib/content/philosophy";
import { DocPage } from "@/app/components/doc-page";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata("/");

export default async function Home() {
  return (
    <DocPage
      heading={site.name}
      badge={site.tagline}
      description={
        <>
          A lightweight, tree-based RBAC framework for predictable, explicit,
          and
          <br />
          flexible access control in frontend applications.
        </>
      }
      sections={philosophySections}
    />
  );
}
