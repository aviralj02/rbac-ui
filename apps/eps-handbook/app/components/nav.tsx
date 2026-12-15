"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactIcon } from "@/app/components/ui/icons/react";
import { NextjsIcon } from "@/app/components/ui/icons/nextjs";
import { RbacUiMark } from "@/app/components/ui/icons/rbac-ui";

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="flex items-center gap-4 h-14">
          <Link
            href="/"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              pathname === "/"
                ? "text-sky-600"
                : "text-foreground hover:text-sky-600"
            }`}
          >
            <RbacUiMark className="size-5" />
            Home
          </Link>
          <span className="text-sm text-muted-foreground">/</span>
          <Link
            href="/react"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              pathname === "/react"
                ? "text-sky-600"
                : "text-foreground hover:text-sky-600"
            }`}
          >
            <ReactIcon className="size-4" />
            React
          </Link>
          <span className="text-sm text-muted-foreground">/</span>
          <Link
            href="/nextjs"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
              pathname === "/nextjs"
                ? "text-sky-600"
                : "text-foreground hover:text-sky-600"
            }`}
          >
            <NextjsIcon className="size-4" />
            Next.js
          </Link>
        </div>
      </div>
    </nav>
  );
}
