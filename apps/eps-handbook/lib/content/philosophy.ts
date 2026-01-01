import type { DocSection } from "@/lib/content/types";
import { bullets, paragraphs, heading } from "@/lib/content/types";
import { code } from "@/lib/content/utils";

export const philosophySections: DocSection[] = [
  {
    title: "rbac-ui",
    blocks: [
      paragraphs(
        "Resource-Based Access Control for modern frontend apps.",
        "A lightweight, tree-based, zero-dependency RBAC framework for frontend applications: predictable, explicit, and flexible access control."
      ),
      bullets(
        "Fast tree-based permission evaluation.",
        "Intuitive permission grammar like `ui:dashboard:checklist`.",
        "Nested hierarchical permissions.",
        "Negation rules like `!ui:settings`.",
        "Backend-agnostic design.",
        "Framework-agnostic core with optional framework bindings."
      ),
    ],
  },
  {
    title: "The Problem We're Solving",
    blocks: [
      paragraphs(
        "Frontend applications need to control what users can see and do, but traditional approaches have limitations:"
      ),
      bullets(
        "Role-based checks scattered throughout code become hard to maintain.",
        "String comparisons and role lists don't scale as features grow.",
        "No clear way to represent hierarchical permissions (e.g., 'dashboard' but not 'dashboard:checklist').",
        "Difficult to let non-developers manage access without code changes.",
        "No standard way to express 'deny this specific thing' while allowing the parent."
      ),
      paragraphs(
        "This framework solves UI role access by providing a tree-based permission system that's fast, explicit, and manageable."
      ),
    ],
  },
  {
    title: "Installation",
    blocks: [
      code`
        npm install @rbac-ui/react
        # or
        yarn add @rbac-ui/react
        # or
        pnpm add @rbac-ui/react
      `(),
    ],
  },
  {
    title: "Quick Start",
    blocks: [
      paragraphs("1) Wrap your app with `<AccessProvider />`:"),
      code`
        import { AccessProvider } from "@rbac-ui/react";

        const roles = ["ui:dashboard", "!ui:dashboard:checklist", "ui:settings"];

        export function App() {
          return (
            <AccessProvider roles={roles}>
              <YourApp />
            </AccessProvider>
          );
        }
      `(),
      paragraphs("2) Use permissions anywhere:"),
      code`
        import { useAccess } from "@rbac-ui/react";

        const Dashboard = () => {
          const { hasAccess } = useAccess();

          return (
            <>
              {hasAccess("ui:dashboard") && <DashboardUI />}
              {hasAccess("ui:dashboard:checklist") && <Checklist />}
            </>
          );
        };
      `(),
    ],
  },
  {
    title: "API Reference",
    blocks: [
      heading("`<AccessProvider />`"),
      paragraphs("Creates and provides the RBAC instance to your React app."),
      code`
        <AccessProvider roles={Array<string>}>{children}</AccessProvider>
      `(),
      bullets(
        "Props: `roles: Array<string>` (required).",
        "Props: `children: ReactNode` (required)."
      ),
      heading("`useAccess()`"),
      paragraphs("Low-level hook that exposes the RBAC engine."),
      code`
        const { hasAccess } = useAccess();

        hasAccess(resource: string): boolean
      `(),
      heading("`useHasAccess(resource)`"),
      paragraphs("Optimized helper that returns a boolean directly."),
      code`const allowed = useHasAccess("ui:dashboard");`(),
      heading("`useAccessList(resources, mode)`"),
      paragraphs("Batch permission checker."),
      code`const allowed = useAccessList(["ui:dashboard", "ui:settings"], "all");`(),
      bullets(
        'Modes: `"any"` → at least one must pass.',
        'Modes: `"all"` → all must pass.'
      ),
      heading("`<AccessGate />`"),
      paragraphs("Declarative UI gating component."),
      code`
        <AccessGate resource="ui:dashboard" fallback={<NoAccess />}>
          <Dashboard />
        </AccessGate>

        <AccessGate resource={["post:edit", "post:delete"]} mode="any">
          <ActionButtons />
        </AccessGate>
      `(),
      bullets(
        "Props: `resource: string | Array<string>`.",
        'Props: `mode: "any" | "all"` (required when `resource` is an array).',
        "Props: `fallback: ReactNode` (optional).",
        "Props: `children: ReactNode`."
      ),
      heading("`withAccess(Component, resource, config?)`"),
      paragraphs("Higher Order Component for access-protected components."),
      code`
        function Dashboard(props: {}) {
          return <div>Dashboard</div>;
        }

        export default withAccess(Dashboard, "ui:dashboard:view");

        // With custom fallback
        export const ProtectedDashboard = withAccess(Dashboard, "ui:dashboard:view", {
          fallback: <p>You do not have access to the dashboard.</p>,
        });

        function AdminPanel() {
          return <div>Admin Panel</div>;
        }

        export default withAccess(AdminPanel, ["ui:admin:view", "ui:admin:edit"], {
          mode: "all",
          fallback: <p>Admins only.</p>,
        });
      `(),
      heading("`useGuard(resource(s), fn, config?)`"),
      paragraphs("Protects functions and handlers, not just UI."),
      code`
        const guard = useGuard();

        const deleteUser = guard("user:delete", async (id) => api.deleteUser(id), {
          onAllow: () => console.log("Allowed"),
          onDeny: () => toast.error("Not allowed"),
        });
      `(),
      bullets(
        "Parameters: `resource: string | Array<string>` (permissions required).",
        "Parameters: `fn: (...args: any[]) => any` (function to protect).",
        "Parameters: `config?: GuardConfig` (optional behavior configuration).",
        'GuardConfig: `mode: "any" | "all"` (default: `"any"`).',
        "GuardConfig: `onAllow?: () => void` (runs before fn).",
        "GuardConfig: `onDeny?: () => void` (runs when denied)."
      ),
    ],
  },
  {
    title: "Best Practices",
    blocks: [
      bullets("Always validate permissions on the backend too."),
      paragraphs("Use enums/constants in your frontend:"),
      code`
        export const PERMS = {
          DASHBOARD: "ui:dashboard",
          CHECKLIST: "ui:dashboard:checklist",
        };
      `(),
      paragraphs(
        "Store roles however you want (DB, JWT, API). The framework only needs an `Array<string>`."
      ),
    ],
  },
  {
    title: "Introduction",
    blocks: [
      bullets(
        "Treat the server as the source of truth for authorization and the client as a guide for visibility.",
        "Prefer capability permissions over role names in every interface decision.",
        "Use a single readable token language for both UI visibility and API enforcement.",
        "Adopt a compact signed Effective Permission Set (EPS) per user and context.",
        "Keep the vocabulary human-readable, documented, and guessable.",
        "Favor small primitives composed well over complex policy tools."
      ),
    ],
  },
  {
    title: "Framework Use Cases",
    level: 1,
    blocks: [],
  },
  {
    title: "Product Managers Managing Access via Dashboard",
    level: 2,
    blocks: [
      paragraphs(
        "This is one of the most valuable real-world use cases: PMs/Ops/Support manage access in a dashboard while devs implement the permission model once and reuse it forever."
      ),
      paragraphs("Why this is powerful:"),
      bullets(
        "PMs/Ops/Support can grant access instantly, revoke features without deployments, and run experiments (feature flags via RBAC).",
        "Developers don't get interrupted for every access change and only implement the system once."
      ),
      paragraphs(
        "Your RBAC grammar maps directly to checkboxes and toggles in an admin UI:"
      ),
      code`
        ui:dashboard
        ui:billing
        !ui:billing:refund
      `("Example tokens"),
      bullets("Dashboard: on", "Billing: on", "Refund: off"),
      paragraphs(
        "This evolves naturally into RBAC as a feature management system: feature gating, audience control, gradual rollouts, permissions, and admin overrides."
      ),
    ],
  },
  {
    title: "Feature Flags & Experimentation",
    level: 2,
    blocks: [
      paragraphs(
        "RBAC tokens can double as feature flags, enabling product teams to control feature visibility and access without code deployments."
      ),
      bullets(
        "Use permission tokens to gate new features during development and testing.",
        "Gradually roll out features to specific user segments using permission assignments.",
        "Run A/B tests by granting different permission sets to different user groups.",
        "Quickly disable features by revoking permissions without code changes."
      ),
    ],
  },
  {
    title: "Framework Features",
    level: 1,
    blocks: [],
  },
  {
    title: "Smart Permission Grammar",
    level: 2,
    blocks: [
      bullets(
        "`ui:dashboard` grants access.",
        "`ui:dashboard:reports` grants nested access.",
        "`!ui:dashboard:checklist` denies a child path.",
        "`*` can represent wildcard top-level access (if you enable it)."
      ),
    ],
  },
  {
    title: "Tree-Based Permission Engine",
    level: 2,
    blocks: [
      bullets(
        "Permissions compile into a static permission tree.",
        "No repeated looping over role strings.",
        "Ultra-fast access checks with complexity proportional to depth (`O(depth)`)."
      ),
    ],
  },
  {
    title: "Deny Semantics",
    level: 2,
    blocks: [
      bullets(
        "Treat deny as removal of a node and its descendants unless a more specific allow exists.",
        "Reserve deep wildcards and broad denies for administrative bundles and audits."
      ),
    ],
  },
  {
    title: "Framework Usage",
    level: 1,
    blocks: [],
  },
  {
    title: "Permission Language",
    level: 2,
    blocks: [
      paragraphs(
        "Use permission tokens as the contract between product intent (what a user can see and do) and implementation (what the UI shows)."
      ),
      code`
        namespace:resource[:segment...][#action]

        ui:dashboard
        ui:billing:refunds
        api:invoice#export
        data:customer:ssn#read
      `("Token grammar"),
      bullets(
        "Use the `ui` namespace for UI visibility and feature access.",
        "Use hierarchy with intent; keep depth reasonable for clarity.",
        "Granting a parent permission (e.g., `ui:dashboard`) gives access to all child paths (e.g., `ui:dashboard:reports`, `ui:dashboard:analytics`) until a specific child is denied.",
        "Use negation for surgical pruning: deny specific children while keeping parent access (e.g., `ui:dashboard` with `!ui:dashboard:checklist` grants all dashboard features except the checklist).",
        "Use wildcards carefully: single-level `*`."
      ),
    ],
  },
  {
    title: "Naming Guidance",
    level: 2,
    blocks: [
      bullets(
        "Prefer intent-based names such as `ui:invoice:toolbar:export` over implementation labels.",
        "Keep segments lowercase and use kebab-case where needed.",
        "Limit token depth to a practical range that matches the product shape."
      ),
    ],
  },
  {
    title: "Deterministic Matching",
    blocks: [
      bullets(
        "Build separate allow and deny sets and evaluate deterministically.",
        "Choose the best match using: exact match → single wildcard → deep wildcard (if enabled).",
        "Let specificity outrank generic matches for predictable outcomes.",
        "Let deny override allow for safety under conflict.",
        "Provide boolean helpers such as `allOf` `anyOf` and `not` for clarity."
      ),
    ],
  },
  {
    title: "Effective Permission Set (EPS)",
    blocks: [
      paragraphs(
        "EPS is the signed, compact snapshot of permissions a subject has right now in a given context (tenant, environment, etc). The client can use it for visibility; the server must still enforce on every request."
      ),
      code`
        {
          "subject": "user_123",
          "tenant": "acme",
          "perm_version": 12,
          "allows": ["ui:dashboard", "api:invoice#export"],
          "denies": ["ui:billing:refunds"],
          "issued_at": 1730000000,
          "ttl": 900,
          "sig": "..."
        }
      `("Example EPS shape"),
      bullets(
        "Transport EPS via signed session claims or a dedicated endpoint like `/me/permissions`.",
        "Revalidate freshness using `perm_version`, ETags, and short TTL values.",
        "Keep EPS small to avoid unnecessary payload weight."
      ),
    ],
  },
  {
    title: "Central Registry & Rendering Contract",
    blocks: [
      paragraphs(
        "The core developer experience goal: define permissions and documentation once in a central registry, and make every consumer (UI visibility, API guards, admin dashboards, docs, and generators) derive from it.",
        "In this repo, the one-pager itself is registry-driven so you can add/edit/reorder content without touching UI components."
      ),
      bullets(
        "Keep the registry as data (strings/arrays), not JSX, so editing stays fast and low-friction.",
        "Treat the registry as the canonical catalog for tokens and descriptions.",
        "Map registry entries directly to UI sections (no hand-wiring new sections)."
      ),
    ],
  },
  {
    title: "Admin / PM Dashboard Workflow",
    level: 2,
    blocks: [
      paragraphs(
        "At runtime the system can stay simple: permissions are just strings stored in a DB, managed by a dashboard, and issued to clients as a signed EPS."
      ),
      code`
        ui:dashboard
        ui:billing
        !ui:billing:refund
        api:invoice#export
      `("How it looks in storage"),
      bullets(
        "Represent tokens as a catalog-driven tree (so the UI is generated, not hardcoded).",
        "Persist changes as token lists (or diffs) in the database.",
        "Mint a fresh EPS at login (and on tenant switch) and ship it to the client.",
        "Always validate permissions on the server; UI gates are for visibility, not security."
      ),
    ],
  },
  {
    title: "Developer Experience (Enums / Typed Tokens)",
    level: 2,
    blocks: [
      paragraphs(
        "From a developer-experience standpoint, raw strings are risky: typos become silent access bugs. Enums/typed tokens give autocomplete, refactor safety, and eliminate a whole class of mistakes."
      ),
      code`
        hasAccess("ui:dashbord"); // typo -> silent bug

        export enum UIResources {
          Dashboard = "ui:dashboard",
          DashboardChecklist = "ui:dashboard:checklist",
          Settings = "ui:settings",
        }

        hasAccess(UIResources.DashboardChecklist);
      `("Enums instead of raw strings"),
      bullets(
        "Typed tokens are best for application code and internal tools.",
        "Runtime payloads (DB/EPS) can remain strings; types are a build-time safety layer."
      ),
    ],
  },
  {
    title: "Support BOTH (Runtime Strings + Typed Tokens)",
    level: 2,
    blocks: [
      paragraphs(
        "The same RBAC engine can support both admin-managed strings and developer-friendly types, because at runtime everything is still a `string[]`."
      ),
      bullets(
        "For admins/PMs: store and edit plain strings in a DB; ship strings in EPS.",
        "For developers: use generated enums/constants for autocomplete and safe refactors.",
        "Both feed the same matcher because the runtime engine operates on tokens (strings)."
      ),
    ],
  },
  {
    title: "Enum Generation",
    blocks: [
      paragraphs(
        "To prevent duplication and drift, auto-generate enums/constants from the canonical catalog. This can be sourced from your registry or from the dashboard-managed catalog."
      ),
      code`
        ui:dashboard
        ui:dashboard:checklist
        ui:billing

        export enum Resources {
          Dashboard = "ui:dashboard",
          DashboardChecklist = "ui:dashboard:checklist",
          Billing = "ui:billing",
        }
      `("Auto-generate enums from a catalog"),
      bullets(
        "Generate as part of CI so token changes are reviewed like code.",
        "Fail builds on unknown namespaces, malformed tokens, or catalog mismatches."
      ),
    ],
  },
  {
    title: "Strategic Takeaway",
    blocks: [
      paragraphs(
        "This is not just a frontend RBAC library. It becomes an engine layer for access control, feature flags, permission management, no-code access configuration, and product experimentation."
      ),
      bullets(
        "Tree-based matching, wildcards, and negation make the language expressive.",
        "Hooks and guards make it ergonomic in React apps.",
        "Admin dashboard management makes access self-serve without deployments.",
        "Enum DX makes it safe and scalable for large teams."
      ),
    ],
  },
  {
    title: "UI Rendering",
    blocks: [
      bullets(
        "Build menus from `ui:*` tokens and prune with denies for coherence.",
        'Gate routes with `ui:*` tokens and show a gentle "not available" state for deep links.',
        "Buttons, tabs, and rows should each have a clear token.",
        "Keep checks close to the elements they guard (buttons, tabs, rows).",
        "Do not fetch privileged data for hidden sections; require matching `api:*`/`data:*` tokens for access.",
        "Prefer explainable states and brief reasons when elements are hidden or disabled."
      ),
    ],
  },
  {
    title: "API Enforcement",
    blocks: [
      bullets(
        "Always enforce `api:*` permissions on the server; UI gates are not security.",
        "Mirror UI and API tokens where it aids mental mapping (e.g. `ui:invoice:toolbar:export` with `api:invoice#export`).",
        "Avoid leaking restricted information via counts, previews, filenames, and metadata.",
        "Return clear, consistent errors for denied server actions."
      ),
    ],
  },
  {
    title: "Multi-Tenant Context",
    blocks: [
      bullets(
        "Include tenant context in EPS for multi-tenant products.",
        "Switching tenants refetches EPS; avoid stale grants.",
        "Roles may differ per tenant; prefer per-tenant assignments."
      ),
    ],
  },
  {
    title: "Deny Semantics",
    blocks: [
      bullets(
        "Treat deny as removal of a node and its descendants unless a more specific allow exists.",
        "Reserve deep wildcards and broad denies for administrative bundles and audits."
      ),
    ],
  },
  {
    title: "Catalog, Linting & Conventions",
    level: 2,
    blocks: [
      bullets(
        "Maintain a permission catalog in both markdown and JSON for teams and tools.",
        "Describe each token with one sentence stating what it unlocks and where.",
        "Generate diffs for role changes and review them like code changes.",
        "Enforce naming lint rules in CI to prevent mistakes.",
        "Disallow deep wildcard by default; allow only when explicitly configured.",
        "Resolve aliases to canonical tokens at build time for consistency.",
        "Fail builds on unknown namespaces, malformed tokens, and invalid catalog entries."
      ),
    ],
  },
  {
    title: "Strategic Takeaway",
    blocks: [
      paragraphs(
        "Keep the package's public surface small and stable. In consumer apps, isolate token definitions and EPS wiring in one place so the UI only consumes `hasAccess(token)`-style checks."
      ),
      code`
        .
        ├─ app/
        │  ├─ layout.tsx
        │  ├─ page.tsx
        │  ├─ (admin)/permissions/page.tsx
        │  └─ (app)/billing/page.tsx
        ├─ lib/
        │  ├─ permissions/
        │  │  ├─ tokens.ts            # optional typed tokens/enums
        │  │  └─ catalog.ts           # your canonical token catalog
        │  ├─ eps/
        │  │  ├─ get-eps.ts           # fetch/mint EPS (client/server)
        │  │  └─ has-access.ts        # matcher helpers
        │  └─ rbac/
        │     ├─ provider.tsx         # React provider for EPS
        │     └─ guards.tsx           # UI guard components (optional)
        └─ server/
           ├─ auth/
           └─ permissions/
              ├─ mint-eps.ts          # mint/sign EPS
              └─ enforce-api.ts       # server-side enforcement
      `("Consumer integration"),
      code`
        .
        ├─ src/
        │  ├─ index.ts
        │  ├─ catalog/
        │  │  ├─ types.ts              # token + catalog types
        │  │  ├─ validate.ts           # lint/validation for tokens
        │  │  └─ generate.ts           # enum/constants generator
        │  ├─ eps/
        │  │  ├─ types.ts              # EPS types
        │  │  ├─ sign.ts               # signing helpers
        │  │  └─ verify.ts              # verification helpers
        │  ├─ match/
        │  │  ├─ matcher.ts            # deterministic allow/deny matcher
        │  │  └─ trie.ts               # optional trie index
        │  ├─ react/
        │  │  ├─ provider.tsx          # EPS provider
        │  │  ├─ hooks.ts              # useHasAccess(), etc.
        │  │  └─ components.tsx        # <Can/>, <Gate/>, etc.
        │  └─ admin/
        │     ├─ tree.ts               # token tree builder for dashboards
        │     └─ diff.ts               # diffs for audits/reviews
        └─ README.md
      `("Package layout"),
    ],
  },
];
