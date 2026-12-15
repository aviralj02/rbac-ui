import type { ReactNode } from "react";
import type { DocSection } from "@/lib/content/types";
import { OnePagerRenderer } from "@/app/components/one-pager-renderer";
import { InstallPill } from "@/app/components/install-pill";
import { Nav } from "@/app/components/nav";
import { RbacUiMark } from "@/app/components/ui/icons/rbac-ui";
import { site } from "@/lib/site";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/llms.txt", label: "llms.txt" },
];

/** Shared layout for every handbook page: hero, document card and footer. */
export function DocPage({
  heading,
  badge,
  description,
  sections,
  showInstall = true,
}: {
  heading: string;
  badge: string;
  description: ReactNode;
  sections: DocSection[];
  showInstall?: boolean;
}) {
  return (
    <main className="relative flex flex-col min-h-screen mx-auto max-w-4xl px-6 pt-28 bg-background text-foreground">
      <Nav />
      <div className="fixed inset-0 z-0 pointer-events-none opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
                linear-gradient(to right, var(--color-border) 1px, transparent 1px),
                linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)
              `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="fixed top-14 left-0 right-0 z-10 px-6 pt-6 md:pt-8">
        <div className="mx-auto max-w-4xl md:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex flex-col items-center px-4 md:px-6 py-3 border border-dashed border-sky-300/60 bg-sky-400/10">
              <h1 className="flex items-center gap-2 md:gap-3 text-5xl md:text-7xl leading-none font-bold tracking-tight">
                {heading === site.name ? (
                  <RbacUiMark className="size-[1em] shrink-0" />
                ) : null}
                <span className="text-sky-600">{heading}</span>
              </h1>
              <p className="mt-3 inline-flex items-center rounded-sm border border-sky-200/60 bg-white/70 px-2 py-1 text-xs md:text-sm font-medium tracking-tight text-sky-700/90">
                {badge}
              </p>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
              {description}
            </p>
            {showInstall ? (
              <div className="mt-4">
                <InstallPill command={site.installCommand} />
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="relative z-20 mt-64 md:mt-80">
        <div className="relative mx-auto max-w-4xl border border-zinc-100 bg-white shadow-xl py-6 px-4 md:p-8">
          <div className="one-pager">
            <OnePagerRenderer sections={sections} />
          </div>

          <div className="mt-16 py-8 border-t border-border">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={site.githubUrl}
                className="inline-flex items-center gap-1.5 text-sm leading-7 text-muted-foreground underline hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="inline"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <span className="text-sm text-muted-foreground">/</span>
              <a
                href={site.npmUrl}
                className="group inline-flex items-center gap-1.5 text-sm leading-7 text-muted-foreground underline hover:text-[#CB3837] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  viewBox="0 0 2500 2500"
                  width="14"
                  height="14"
                  className="inline"
                >
                  <path fill="#c00" d="M0 0h2500v2500H0z" />
                  <path
                    fill="#fff"
                    d="M1241.5 268.5h-973v1962.9h972.9V763.5h495v1467.9h495V268.5z"
                  />
                </svg>
                View on npm
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="inline"
                >
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
            </div>
            <nav
              aria-label="Project"
              className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm leading-7 text-muted-foreground underline hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="verticalFade"
        data-side="bottom"
        style={{
          position: "fixed",
          bottom: 0,
          height: "100px",
          width: "100%",
          left: 0,
          zIndex: 100,
          pointerEvents: "none",
          userSelect: "none",
          backdropFilter: "blur(1px)",
          willChange: "transform",
          background: "linear-gradient(to bottom, transparent, var(--gray1))",
          maskImage: "linear-gradient(to top, var(--gray1) 25%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to top, var(--gray1) 25%, transparent)",
        }}
      />
    </main>
  );
}
