import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const errors = [];

// 1. Disallow tracked .env files (except .env.example)
const trackedFiles = execSync("git ls-files", { encoding: "utf8" })
  .split(/\r?\n/)
  .filter(Boolean);

for (const file of trackedFiles) {
  const base = path.basename(file);
  if (base.startsWith(".env") && base !== ".env.example") {
    errors.push(`Forbidden env file tracked in git: ${file}`);
  }
}

// 2. Enforce kebab-case filenames, no CSS modules, no hardcoded internal routes/org name,
//    and strict client -> server domain boundaries in src/
const KEBAB_SEGMENT =
  /^(\([a-z0-9-]+\)|\[(\.\.\.)?[a-z0-9-]+\]|[a-z0-9]+(-[a-z0-9]+)*)(\.[a-z0-9]+)*$/;
const SERVER_ONLY_IMPORT =
  /from\s+["']@\/(lib\/(db|exco|albums|graph-api|projects|blog|contact)|db\/schema)["']/;
const HARDCODED_ORG_NAME = /old anandians?'?\s+engineers'?\s+guild/i;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = path.relative(process.cwd(), full).replace(/\\/g, "/");

    if (!KEBAB_SEGMENT.test(entry.name)) {
      errors.push(`Non-kebab-case path in src/: ${rel}`);
    }

    if (entry.isDirectory()) {
      walk(full);
      continue;
    }

    if (/\.module\.(css|scss)$/.test(entry.name)) {
      errors.push(`CSS Module not allowed (use Tailwind CSS): ${rel}`);
      continue;
    }

    if (!/\.(ts|tsx)$/.test(entry.name)) continue;

    const content = fs.readFileSync(full, "utf8");
    const isClientFile = /^\s*["']use client["']/.test(content);
    const lines = content.split(/\r?\n/);

    lines.forEach((line, idx) => {
      const loc = `${rel}:${idx + 1}`;

      if (rel.startsWith("src/app/") || rel.startsWith("src/components/")) {
        if (
          /\bhref=["']\/[^"']*["']/.test(line) ||
          /router\.push\(\s*["']\/[^"']*["']/.test(line)
        ) {
          errors.push(
            `Hardcoded internal route in ${loc} — import from routesMap in src/lib/routes.ts`,
          );
        }

        if (entry.name.endsWith(".tsx") && HARDCODED_ORG_NAME.test(line)) {
          errors.push(
            `Hardcoded organization name in ${loc} — import organization from src/lib/constants.ts`,
          );
        }
      }

      if (
        isClientFile &&
        !/^\s*import\s+type\b/.test(line) &&
        SERVER_ONLY_IMPORT.test(line)
      ) {
        errors.push(
          `Client component imports server-only module in ${loc} — keep data fetching in Server Components or Server Actions`,
        );
      }
    });
  }
}

walk(path.join(process.cwd(), "src"));

if (errors.length > 0) {
  console.error(
    "Convention check failed:\n" + errors.map((e) => `  - ${e}`).join("\n"),
  );
  process.exit(1);
}

console.log("All repository convention checks passed.");
