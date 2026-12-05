import { philosophySections } from "@/lib/content/philosophy";
import { DocPage } from "@/app/components/doc-page";
import { site } from "@/lib/site";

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
