#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const currentYear = String(new Date().getUTCFullYear());
const errors = [];

const requiredFiles = [
  "LICENSE",
  "README.md",
  "SECURITY.md",
  "CODE_OF_CONDUCT.md",
  "_config.yml",
  "_layouts/default.html",
  "index.html",
  "index.en.md",
  "index.pt.md",
  "index.zh.md",
  "legal/terms-of-service.en.md",
  "legal/terms-of-service.pt.md",
  "legal/terms-of-service.zh.md",
  "legal/privacy-policy.en.md",
  "legal/privacy-policy.pt.md",
  "legal/privacy-policy.zh.md",
  "legal/licenses-and-data.en.md",
  "legal/licenses-and-data.pt.md",
  "legal/licenses-and-data.zh.md",
  "help/help-center.en.md",
  "help/help-center.pt.md",
  "help/help-center.zh.md",
  ".github/CODEOWNERS",
  ".github/workflows/legal-ci.yml",
  ".github/workflows/block-local-review-export.yml",
  ".github/scripts/pr-safety-guard.mjs",
  ".github/scripts/verify-legal.mjs",
];

for (const relativePath of requiredFiles) {
  const absolutePath = path.join(ROOT, relativePath);
  if (!fs.existsSync(absolutePath) || fs.statSync(absolutePath).size === 0) {
    errors.push(`required publication file is missing or empty: ${relativePath}`);
  }
}

const tracked = execFileSync("git", ["ls-files", "-z"], {
  cwd: ROOT,
  encoding: "utf8",
  maxBuffer: 8 * 1024 * 1024,
})
  .split("\0")
  .filter(Boolean);
const trackedSet = new Set(tracked);
const forbiddenExport = "review/all-policies-plain.md";
if (trackedSet.has(forbiddenExport) || fs.existsSync(path.join(ROOT, forbiddenExport))) {
  errors.push(`${forbiddenExport} is a local-only export and must not enter the repository`);
}

const markdownFiles = tracked.filter((relativePath) => relativePath.endsWith(".md"));
let checkedLinks = 0;
const externalScheme = /^[a-z][a-z0-9+.-]*:/i;

for (const relativePath of markdownFiles) {
  const absolutePath = path.join(ROOT, relativePath);
  const content = fs.readFileSync(absolutePath, "utf8");
  if (content.trim().length === 0) {
    errors.push(`empty Markdown document: ${relativePath}`);
    continue;
  }

  const searchable = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`\n]*`/g, "");
  const linkPattern = /!?\[[^\]]*\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
  for (const match of searchable.matchAll(linkPattern)) {
    let target = match[1].replace(/^<|>$/g, "");
    if (!target || target.startsWith("#") || externalScheme.test(target)) continue;
    target = target.split("#", 1)[0].split("?", 1)[0];
    if (!target) continue;
    try {
      target = decodeURIComponent(target);
    } catch {
      errors.push(`invalid percent-encoding in ${relativePath}: ${match[1]}`);
      continue;
    }
    const candidate = target.startsWith("/")
      ? path.join(ROOT, target.slice(1))
      : path.resolve(path.dirname(absolutePath), target);
    checkedLinks += 1;
    if (!fs.existsSync(candidate)) {
      errors.push(`broken relative link in ${relativePath}: ${match[1]}`);
    }
  }
}

let copyrightNotices = 0;
for (const relativePath of tracked) {
  if (!/\.(?:md|html|yml|yaml|txt)$|(?:^|\/)LICENSE$/.test(relativePath)) continue;
  const absolutePath = path.join(ROOT, relativePath);
  const content = fs.readFileSync(absolutePath, "utf8");
  for (const match of content.matchAll(/Copyright\s+(\d{4})\s+OneDirect/g)) {
    copyrightNotices += 1;
    if (match[1] !== currentYear) {
      errors.push(`stale copyright year ${match[1]} in ${relativePath}; expected ${currentYear}`);
    }
  }
}

const languageVariants = ["en", "pt", "zh"];
for (const base of ["index", "legal/terms-of-service", "legal/privacy-policy", "legal/licenses-and-data", "help/help-center"]) {
  const present = languageVariants.filter((language) => trackedSet.has(`${base}.${language}.md`));
  if (present.length !== languageVariants.length) {
    errors.push(`incomplete language set for ${base}: ${present.join(", ") || "none"}`);
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(`::error::${error}`);
  console.error(`Legal publication verification failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log(
  `Legal publication verification passed: ${markdownFiles.length} Markdown files, ` +
    `${checkedLinks} relative links, ${copyrightNotices} copyright notices (${currentYear}).`,
);
