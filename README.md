# GD Select — Component Playground

Interactive implementation playground for the **Select** component from the [GoodData Component Library](https://www.figma.com/design/ChStH8yslUtWnN57hdv3wk/GD-Component-Library?node-id=7829-41797).

Built with **React + TypeScript + Vite + Tailwind CSS + Storybook**, deployable to GitHub Pages, Vercel, or Netlify.

---

## Live URLs

| Environment | URL |
|---|---|
| Playground (main app) | `https://<your-org>.github.io/gd-select-playground/` |
| Storybook | `https://<your-org>.github.io/gd-select-playground/storybook/` |

---

## Figma source

[GD Component Library → Select](https://www.figma.com/design/ChStH8yslUtWnN57hdv3wk/GD-Component-Library?node-id=7829-41797)

---

## Installation

```bash
git clone https://github.com/<your-org>/gd-select-playground.git
cd gd-select-playground
npm install
```

---

## Local development

```bash
# Start Vite dev server (playground app)
npm run dev
# → http://localhost:5173/gd-select-playground/

# Start Storybook
npm run storybook
# → http://localhost:6006/
```

---

## Storybook

```bash
# Dev server
npm run storybook

# Production build (outputs to ./storybook-static/)
npm run build-storybook
```

**Stories included:**
- `Default` — interactive kitchen-sink story
- `State / Enabled | Hover | Active | Disabled`
- `Placeholder / Enabled | Hover | Disabled`
- `Status / Error | Error+Placeholder | Warning | Warning+Placeholder`
- `Label / Top | Left | None | With tooltip`
- `Size / Large | Medium`
- `Width / Fixed | Hug`
- `Content / Leading icon | Helper text | Preview text`
- `📋 Matrix / All states | Label positions | Sizes | Placeholder vs Value`

---

## Build

```bash
# Build playground (outputs to ./dist/)
npm run build

# Build playground + storybook together (as the CI does)
npm run build && npm run build-storybook && cp -r storybook-static dist/storybook
```

---

## Deployment

### GitHub Pages (automated)

Push to `main` — the GitHub Actions workflow in `.github/workflows/deploy.yml` will:
1. Build the Vite app to `dist/`
2. Build Storybook to `storybook-static/`
3. Copy Storybook into `dist/storybook/`
4. Deploy everything to GitHub Pages

**One-time setup:**
- Go to *Settings → Pages → Source* → select **GitHub Actions**
- Make sure the workflow has `pages: write` and `id-token: write` permissions (already set in the YAML)

### Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (Vercel auto-detects Vite)
vercel
```

Set the **Build Command** to `npm run build` and the **Output Directory** to `dist`.
For Storybook, add a second project or use a separate `vercel.json` to serve `storybook-static/`.

> **Note:** Vercel deployments use `base: '/'` by default. If you keep the `/gd-select-playground/` base, update `vite.config.ts → base` and `main.tsx → basename` accordingly.

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --build
```

Add a `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Component API

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `'Large' \| 'Medium'` | `'Large'` | Field height — 32px or 27px |
| `labelPosition` | `'Top' \| 'Left' \| 'None'` | `'Left'` | Label placement |
| `status` | `'Default' \| 'Error' \| 'Warning'` | `'Default'` | Validation status |
| `forceState` | `'Enabled' \| 'Hover' \| 'Active' \| 'Disabled'` | — | Override interaction state |
| `width` | `'Fixed' \| 'Hug'` | `'Fixed'` | Fixed=240px, Hug=content |
| `isPlaceholder` | `boolean` | `false` | Show placeholder instead of value |
| `placeholder` | `string` | `'Select…'` | Placeholder text |
| `value` | `string` | — | Controlled selected value |
| `options` | `SelectOption[]` | sample list | Dropdown options |
| `label` | `string` | `'Label'` | Label text |
| `hasTooltip` | `boolean` | `false` | Tooltip icon on label |
| `hasLeadingIcon` | `boolean` | `false` | Leading icon slot |
| `leadingIcon` | `ReactNode` | — | Custom leading icon |
| `helperText` | `string` | — | Helper text (Default status only) |
| `errorText` | `string` | — | Error message (Error status) |
| `warningText` | `string` | — | Warning message (Warning status) |
| `previewText` | `string` | — | Right-aligned preview text |
| `disabled` | `boolean` | `false` | Disable the field |
| `onChange` | `(value: string) => void` | — | Selection change handler |

---

## Project structure

```
gd-select-playground/
├── .github/workflows/deploy.yml   # CI/CD → GitHub Pages
├── .storybook/
│   ├── main.ts
│   └── preview.ts
├── src/
│   ├── components/
│   │   └── Select/
│   │       ├── Select.tsx         # Main component
│   │       └── index.ts
│   ├── pages/
│   │   ├── PlaygroundPage.tsx     # Interactive controls
│   │   ├── MatrixPage.tsx         # Full variant matrix
│   │   └── TokensPage.tsx         # Design token reference
│   ├── stories/
│   │   └── Select.stories.tsx     # Storybook stories
│   ├── tokens/
│   │   ├── tokens.css             # CSS custom properties
│   │   └── tokens.ts              # JS token mirror
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## Design tokens

Extracted from the GD Component Library Figma file:

| Token | Value |
|---|---|
| `--gd-palette-complementary-0` | `#fcfcfd` (field background) |
| `--gd-palette-complementary-4` | `#ccd8e2` (border default) |
| `--gd-palette-complementary-5` | `#b0beca` (border hover) |
| `--gd-palette-complementary-6` | `#94a1ad` (border active) |
| `--gd-palette-complementary-7` | `#6d7680` (label / placeholder text) |
| `--gd-palette-complementary-8` | `#464e56` (value text) |
| `--gd-palette-error-base` | `#e54d42` |
| `--gd-palette-warning-base` | `#f0820f` |
| Shadow | `0px 1px 1px 0px rgba(48,52,66,0.05)` |
| Border radius | `3px` |
