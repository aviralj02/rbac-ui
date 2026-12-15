import type { SVGProps } from "react";

/**
 * The rbac-ui mark: a lowercase "r" drawn as a permission path. The stem
 * (sky-600) bends toward the granted node (sky-400); the faint dot is the
 * denied branch. Source artwork lives in /assets/brand.
 */
export function RbacUiMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <g transform="translate(-3 0)">
        <circle cx="21" cy="15" r="3.5" fill="#0084D1" fillOpacity=".3" />
        <path
          d="M21 54V36c0-8 5.5-12.5 13-13.5"
          stroke="#0084D1"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle cx="44" cy="22" r="9" fill="#00BCFF" />
      </g>
    </svg>
  );
}
