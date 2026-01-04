# Build & Publish Guide

This document describes how to **build and publish `@rbac-ui/<framework-package>`** when changes are made to either the **core RBAC engine** or the **Framework bindings**.

> ⚠️ Important  
> `@rbac-ui/core` is **private and never published**.  
> It is bundled into `@rbac-ui/<framework>` at build time.

---

## 🧠 Key Rules

- Only **`@rbac-ui/<framework>`** is published to npm
- Any change in `core` **requires rebuilding `<framework>`** package
- Rollup bundles `core` into `react`
- React and React DOM are peer dependencies

---

## 🔧 Prerequisites

- Node.js ≥ 18
- npm / yarn / pnpm
- npm account with access to the `@rbac-ui` scope

---

## 🚀 Build & Publish Steps

### 1️⃣ Install Dependencies

From the repository root:

```bash
npm install
# or
yarn install
# or
pnpm install
```

---

### 2️⃣ Make Changes

You may modify code in:

- `packages/core/src/**` → RBAC engine logic
- `packages/<framework>/src/**` → hooks (react), components, HOCs, guards

Regardless of where changes are made, **`@rbac-ui/<framework>` must be rebuilt**.

---

### 3️⃣ Build the Core Package

```bash
cd packages/core
yarn clean
yarn build
```

### 4️⃣ Build the React Package

```bash
cd packages/react
yarn build
```

This step:

- Bundles `@rbac-ui/core` into the framework package
- Produces the final distributable files

If this step fails, **do not publish**.

---

### 5️⃣ Bump the Version

From `packages/react`:

```bash
npm version patch
# or
npm version minor
# or
npm version major
```

---

### 6️⃣ Publish to npm

```bash
npm publish --access public
```

---

### 7️⃣ Verify Installation

In a separate test project:

```bash
npm install @rbac-ui/react
```

Confirm:
- Hooks and components work
- TypeScript types are available

---

## 🧹 Git Hygiene

Ensure the following are ignored:

```gitignore
node_modules
dist
dist-temp
.rollup.cache
```

---

## ❗ Common Mistakes

- Forgetting to rebuild after core changes
- Publishing without checking `dist/`
- Leaving `@rbac-ui/core` as a runtime dependency
- Publishing without bumping version

---

Happy shipping 🚀
