# shadcn

A Vite + React + TypeScript project with [shadcn/ui](https://ui.shadcn.com), running inside [DDEV](https://ddev.com).

## Stack

- **React 19** with TypeScript
- **Vite 7** (dev server exposed on port 5173 via DDEV)
- **Tailwind CSS 4** (`@tailwindcss/vite` plugin)
- **shadcn/ui** (New York style, Lucide icons)
- **DDEV** (PHP project type, MariaDB 10.11, Node 22)

## Getting Started

```bash
# Start the DDEV environment
ddev start

# Install dependencies
ddev exec npm install

# Start the Vite dev server
ddev exec npm run dev
```

Open **https://shadcn.ddev.site:5173** in your browser.

## Adding Components

```bash
ddev exec npx shadcn@latest add button
ddev exec npx shadcn@latest add card
ddev exec npx shadcn@latest add dialog
```

Browse all available components at https://ui.shadcn.com/docs/components.

## Build

```bash
ddev exec npm run build
ddev exec npm run preview
```

## Project Structure

```
.
├── .ddev/               # DDEV configuration
├── src/
│   ├── components/ui/   # shadcn/ui components
│   ├── lib/utils.ts     # cn() utility
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Tailwind + shadcn theme
├── components.json      # shadcn/ui config
├── vite.config.ts       # Vite config (DDEV-aware)
└── tsconfig.json
```

## Path Aliases

`@/*` maps to `./src/*`:

```tsx
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```
