// Lint rules: the sets that Next.js publishes for its own framework
// (`core-web-vitals`, which includes the Rules of Hooks) and for TypeScript,
// which carries the recommended set of typescript-eslint. Type checking itself
// is the compiler's job (`strict` in tsconfig.json). The sources are listed in
// docs/STANDARDS.md.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: dirname(fileURLToPath(import.meta.url)) });

const config = [
  { ignores: [".next/**", "node_modules/**", "out/**", "build/**", "next-env.d.ts", "demo/**"] },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  { rules: { "react/no-unescaped-entities": "off" } },
];

export default config;
