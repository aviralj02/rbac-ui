import type { DocSection } from "@/lib/content/types";
import { bullets, paragraphs } from "@/lib/content/types";
import { code } from "@/lib/content/utils";

export const reactSections: DocSection[] = [
  {
    title: "@rbac-ui/react",
    blocks: [
      paragraphs(
        "This package provides React bindings on top of the RBAC core engine and lets you control:"
      ),
      bullets(
        "UI visibility",
        "Feature access",
        "Action execution",
        "Component-level permissions"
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
      paragraphs("`<AccessProvider />`"),
      paragraphs("Creates and provides the RBAC instance to your React app."),
      code`
        <AccessProvider roles={Array<string>}>{children}</AccessProvider>
      `(),
      bullets(
        "Props: `roles: Array<string>` (required).",
        "Props: `children: ReactNode` (required)."
      ),

      paragraphs("`useAccess()`"),
      paragraphs("Low-level hook that exposes the RBAC engine."),
      code`
        const { hasAccess } = useAccess();

        hasAccess(resource: string): boolean
      `(),

      paragraphs("`useHasAccess(resource)`"),
      paragraphs("Optimized helper that returns a boolean directly."),
      code`
        const allowed = useHasAccess("ui:dashboard");
      `(),

      paragraphs("`useAccessList(resources, mode)`"),
      paragraphs("Batch permission checker."),
      code`
        const allowed = useAccessList(["ui:dashboard", "ui:settings"], "all");
      `(),
      bullets(
        'Modes: `"any"` → at least one must pass.',
        'Modes: `"all"` → all must pass.'
      ),

      paragraphs("`<AccessGate />`"),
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

      paragraphs("`withAccess(Component, resource, config?)`"),
      paragraphs("Higher Order Component for access-protected components."),
      code`
        function Dashboard(props: {}) {
          return <div>Dashboard</div>;
        }

        export default withAccess(Dashboard, "ui:dashboard:view");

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

      paragraphs("`useGuard(resource(s), fn, config?)`"),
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
];
