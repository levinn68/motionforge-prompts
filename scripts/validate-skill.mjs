#!/usr/bin/env node
/**
 * MOTIONFORGE PROMPTS repository validator.
 * Zero external dependencies. Run with: npm run validate
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const failures = [];
const warnings = [];
let checks = 0;

function pass(message) {
  checks += 1;
  console.log(`✓ ${message}`);
}
function fail(message) {
  checks += 1;
  failures.push(message);
  console.error(`✗ ${message}`);
}
function warn(message) {
  warnings.push(message);
  console.warn(`! ${message}`);
}
function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}
function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}
function walk(dir, output = []) {
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, output);
    else output.push(path.relative(ROOT, full).split(path.sep).join("/"));
  }
  return output;
}
function parseJson(relativePath) {
  try {
    return JSON.parse(read(relativePath));
  } catch (error) {
    fail(`${relativePath} is not valid JSON: ${error.message}`);
    return null;
  }
}

console.log("\nMOTIONFORGE PROMPTS · repository validation\n");

// Required files and skill metadata
for (const file of ["SKILL.md", "README.md", "LICENSE", "CONTRIBUTING.md", "evals/evals.json", "evals/trigger-evals.json", "evals/runtime-compatibility-matrix.md", "evals/blind-benchmark-protocol.md", "evals/runtime-result.schema.json", "golden/README.md", "golden/golden-cases.json", "scripts/evaluate-trigger-results.mjs", "scripts/validate-runtime-result.mjs", "tests/runtime-harness.test.mjs", "evals/runtime-harness.md", "evals/trigger-observation.schema.json", "evals/trigger-report.schema.json", "evals/runtime-result.example.json", "scripts/evaluate-golden-results.mjs", "evals/golden-observation.schema.json", "evals/golden-reviews.example.jsonl", "evals/golden-benchmark-protocol.md", "scripts/validate-release.mjs", "release/manifest.json", "release/checklist.md", "tests/golden-benchmark.test.mjs", "references/story-structure-and-visual-narrative.md", "references/shot-grammar-and-screen-direction.md", "references/lighting-and-material-response.md", "references/compositing-and-vfx-language.md", "references/prompt-production-workflow.md", "library/motion-brand-systems.md", "library/scientific-and-data-explainer.md", "library/character-performance.md", "library/environment-worldbuilding.md", "library/architecture-spatial.md", "library/particles-dynamics.md", "library/mechanical-industrial-motion.md", "library/automotive-vehicle-cinematography.md", "library/nature-wildlife-motion.md", "library/ui-interface-and-hud-motion.md", "library/handcrafted-stopmotion-motion.md", "examples/robotic-automation-cell.md", "examples/automotive-commercial-sequence.md", "examples/holographic-interface-sequence.md", "references/creative-decision-matrix.md", "library/storyboard-patterns.md", "templates/storyboard-and-shot-plan.md", "templates/motion-design-system-brief.md", "references/advanced-motion-systems.md", "references/kinetic-typography-systems.md", "references/motion-style-taxonomy.md", "references/prompt-pattern-system.md", "patterns/README.md", "patterns/catalog.json", "patterns/catalog.schema.json"]) {
  if (exists(file)) pass(`Required file exists: ${file}`);
  else fail(`Missing required file: ${file}`);
}

if (exists("SKILL.md")) {
  const skill = read("SKILL.md");
  const frontmatter = skill.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!frontmatter) {
    fail("SKILL.md has no valid YAML frontmatter block");
  } else {
    const fm = frontmatter[1];
    const name = fm.match(/^name:\s*["']?([^"'\n]+)["']?\s*$/m)?.[1]?.trim();
    const description = fm.match(/^description:\s*(?:"([\s\S]*?)"|'([\s\S]*?)'|(.+))$/m);
    const descriptionText = (description?.[1] ?? description?.[2] ?? description?.[3] ?? "").trim();
    if (name === "motionforge-prompts") pass("Skill name matches canonical identifier");
    else fail(`Unexpected skill name: ${name ?? "(missing)"}`);
    if (descriptionText.length > 0 && descriptionText.length <= 1024) pass(`Skill description length is valid (${descriptionText.length}/1024)`);
    else fail(`Skill description length is invalid (${descriptionText.length} characters)`);
    if (skill.split("\n").length < 500) pass("SKILL.md stays below the 500-line progressive-disclosure guideline");
    else warn("SKILL.md exceeds 500 lines; consider moving detail into references");
  }
}

// JSON behavior evaluations
const behavior = parseJson("evals/evals.json");
if (behavior) {
  if (behavior.skill_name === "motionforge-prompts") pass("Behavior eval suite targets motionforge-prompts");
  else fail("Behavior eval suite has the wrong skill_name");
  if (Array.isArray(behavior.evals) && behavior.evals.length >= 27) pass(`Behavior eval suite contains ${behavior.evals.length} cases`);
  else fail("Behavior eval suite must contain at least 27 cases");
  const ids = new Set();
  for (const [index, item] of (behavior.evals ?? []).entries()) {
    if (!item || typeof item.id !== "string" || !item.id.trim()) fail(`Behavior eval #${index + 1} has no string id`);
    else if (ids.has(item.id)) fail(`Duplicate behavior eval id: ${item.id}`);
    else ids.add(item.id);
    if (typeof item.prompt !== "string" || !item.prompt.trim()) fail(`Behavior eval #${index + 1} has no prompt`);
    if (typeof item.expected_output !== "string" || !item.expected_output.trim()) fail(`Behavior eval #${index + 1} has no expected_output`);
    if (!Array.isArray(item.files)) fail(`Behavior eval #${index + 1} files must be an array`);
    if (!Array.isArray(item.assertions) || item.assertions.length === 0) fail(`Behavior eval #${index + 1} needs at least one assertion`);
  }
  if (Array.isArray(behavior.evals) && behavior.evals.every(item => item?.id && item?.prompt && item?.expected_output && Array.isArray(item.files) && Array.isArray(item.assertions) && item.assertions.length)) {
    pass("All behavior eval cases have required fields and assertions");
  }
}

// Runtime result schema
const runtimeSchema = parseJson("evals/runtime-result.schema.json");
if (runtimeSchema) {
  if (runtimeSchema.$schema === "https://json-schema.org/draft/2020-12/schema") pass("Runtime result schema declares JSON Schema 2020-12");
  else fail("Runtime result schema has an unexpected or missing draft identifier");
  if (runtimeSchema.properties?.skill?.const === "motionforge-prompts") pass("Runtime result schema targets the canonical skill");
  else fail("Runtime result schema does not constrain the canonical skill name");
  if (Array.isArray(runtimeSchema.required) && ["skill", "repository", "commit", "host", "tested_at", "stages", "score", "overall_status"].every(key => runtimeSchema.required.includes(key))) pass("Runtime result schema requires core evidence fields");
  else fail("Runtime result schema is missing required evidence fields");
}

// Runtime harness artifacts and package commands
for (const file of ["scripts/evaluate-trigger-results.mjs", "scripts/validate-runtime-result.mjs", "tests/runtime-harness.test.mjs", "evals/runtime-harness.md", "evals/trigger-observation.schema.json", "evals/trigger-report.schema.json"]) {
  if (exists(file)) pass(`Runtime harness artifact exists: ${file}`);
  else fail(`Missing runtime harness artifact: ${file}`);
}
const packageJson = parseJson("package.json");
if (packageJson?.scripts?.test === "node --test tests/*.test.mjs" && packageJson?.scripts?.["evaluate:triggers"] && packageJson?.scripts?.["validate:runtime"] && packageJson?.scripts?.["evaluate:golden"] && packageJson?.scripts?.["release:manifest"]) pass("Package exposes runtime harness, tests, and validation commands");
else fail("package.json is missing one or more runtime harness commands");

// Trigger evaluation matrix
const triggers = parseJson("evals/trigger-evals.json");
if (triggers) {
  if (triggers.skill_name === "motionforge-prompts") pass("Trigger eval suite targets motionforge-prompts");
  else fail("Trigger eval suite has the wrong skill_name");
  const groups = ["positive_direct", "positive_implicit", "negative_adjacent"];
  const expected = { positive_direct: 8, positive_implicit: 6, negative_adjacent: 10 };
  const triggerIds = new Set();
  for (const group of groups) {
    const cases = triggers[group];
    if (!Array.isArray(cases) || cases.length !== expected[group]) {
      fail(`Trigger group ${group} must contain exactly ${expected[group]} cases`);
      continue;
    }
    const expectedValue = group !== "negative_adjacent";
    if (cases.every(item => { if (typeof item?.id !== "string" || !item.id.trim() || triggerIds.has(item.id)) return false; triggerIds.add(item.id); return item.should_trigger === expectedValue && typeof item.query === "string" && item.query.trim(); })) {
      pass(`Trigger group ${group}: ${cases.length} valid cases`);
    } else {
      fail(`Trigger group ${group} contains invalid ids, queries, or should_trigger values`);
    }
  }
}

// Golden output library: validate index integrity and substantive case structure.
const golden = parseJson("golden/golden-cases.json");
if (golden) {
  if (golden.skill_name === "motionforge-prompts" && Array.isArray(golden.cases) && golden.cases.length >= 3) {
    pass(`Golden library index contains ${golden.cases.length} cases`);
  } else {
    fail("Golden library index must target motionforge-prompts and contain at least three cases");
  }
  const goldenIds = new Set();
  for (const [index, item] of (golden.cases ?? []).entries()) {
    if (!item?.id || goldenIds.has(item.id)) fail(`Golden case #${index + 1} has a missing or duplicate id`);
    else goldenIds.add(item.id);
    if (!item?.revision || !item?.focus) fail(`Golden case ${item?.id ?? index + 1} is missing revision or focus metadata`);
    if (typeof item?.path !== "string" || !exists(item.path)) {
      fail(`Golden case ${item?.id ?? index + 1} points to a missing artifact`);
      continue;
    }
    const body = read(item.path);
    const requiredSections = ["User brief", "Copy-ready", "Acceptance assertions", "Human-review rubric", "Common weak responses", "Golden rationale"];
    const missingSections = requiredSections.filter(section => !body.toLowerCase().includes(section.toLowerCase()));
    if (missingSections.length) fail(`Golden case ${item.id} is missing sections: ${missingSections.join(", ")}`);
    else pass(`Golden case ${item.id} contains required review sections`);
    if (body.split("\n").length < 70) fail(`Golden case ${item.id} is too short to serve as a worked reference (minimum 70 lines)`);
  }
  if (Array.isArray(golden.cases) && golden.cases.length && golden.cases.every(item => item?.id && item?.revision && item?.focus && item?.path && exists(item.path))) {
    pass("Every golden index entry resolves to a local artifact");
  }
}

// Structured prompt pattern catalog: validate schema declaration and semantic completeness.
const patternSchema = parseJson("patterns/catalog.schema.json");
const patternCatalog = parseJson("patterns/catalog.json");
if (patternSchema) {
  if (patternSchema.$schema === "https://json-schema.org/draft/2020-12/schema" && patternSchema.properties?.skill_name?.const === "motionforge-prompts") pass("Prompt pattern schema declares JSON Schema 2020-12 and canonical skill");
  else fail("Prompt pattern schema is missing its draft or canonical skill constraint");
}
if (patternCatalog) {
  if (patternCatalog.skill_name === "motionforge-prompts" && Array.isArray(patternCatalog.patterns) && patternCatalog.patterns.length >= 26) pass(`Pattern catalog contains ${patternCatalog.patterns.length} reusable entries`);
  else fail("Pattern catalog must target motionforge-prompts and contain at least twenty-six patterns");
  const patternIds = new Set();
  const requiredPatternFields = ["id", "revision", "name", "intent", "use_when", "avoid_when", "inputs", "invariants", "sequence", "prompt_skeleton", "filled_example", "adaptation", "failure_modes", "review_checks", "fallback"];
  for (const [index, pattern] of (patternCatalog.patterns ?? []).entries()) {
    const missing = requiredPatternFields.filter(key => pattern?.[key] === undefined);
    if (missing.length) fail(`Pattern #${index + 1} is missing fields: ${missing.join(", ")}`);
    else pass(`Pattern ${pattern.id} has the complete pattern anatomy`);
    if (!pattern?.id || patternIds.has(pattern.id)) fail(`Pattern #${index + 1} has a missing or duplicate ID`);
    else patternIds.add(pattern.id);
    if (!Array.isArray(pattern?.sequence) || pattern.sequence.length < 3) fail(`Pattern ${pattern?.id ?? index + 1} needs at least three temporal phases`);
    if (typeof pattern?.prompt_skeleton !== "string" || pattern.prompt_skeleton.length < 80) fail(`Pattern ${pattern?.id ?? index + 1} has an underspecified prompt skeleton`);
    if (typeof pattern?.filled_example !== "string" || pattern.filled_example.length < 80) fail(`Pattern ${pattern?.id ?? index + 1} needs a substantive filled example`);
    if (!Array.isArray(pattern?.failure_modes) || pattern.failure_modes.length === 0 || pattern.failure_modes.some(item => !item?.symptom || !item?.cause || !item?.repair)) fail(`Pattern ${pattern?.id ?? index + 1} has incomplete failure diagnosis`);
  }
}
 
// Validate local Markdown links. External URLs and fragment-only links are intentionally skipped.
const markdownFiles = walk(ROOT).filter(file => file.endsWith(".md"));
const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
let brokenLinks = 0;
for (const sourceFile of markdownFiles) {
  const content = read(sourceFile);
  for (const match of content.matchAll(linkPattern)) {
    let target = match[1].trim();
    target = target.replace(/^<|>$/g, "").split(/\s+["']/)[0];
    if (!target || target.startsWith("#") || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("//")) continue;
    target = decodeURIComponent(target.split("#")[0].split("?")[0]);
    if (!target) continue;
    const resolved = path.normalize(path.join(ROOT, path.dirname(sourceFile), target));
    if (!resolved.startsWith(ROOT + path.sep) && resolved !== ROOT) {
      brokenLinks += 1;
      fail(`Link escapes repository in ${sourceFile}: ${match[1]}`);
    } else if (!fs.existsSync(resolved)) {
      brokenLinks += 1;
      fail(`Broken local link in ${sourceFile}: ${match[1]}`);
    }
  }
}
if (brokenLinks === 0) pass(`All local Markdown links resolve (${markdownFiles.length} Markdown files scanned)`);

// Check for empty or obvious placeholder-only documents.
const emptyFiles = walk(ROOT).filter(file => file.endsWith(".md") && fs.statSync(path.join(ROOT, file)).size === 0);
if (emptyFiles.length === 0) pass("No empty Markdown files");
else for (const file of emptyFiles) fail(`Empty Markdown file: ${file}`);

const placeholderPattern = /^\s*(?:TODO|TBD|PLACEHOLDER|INSERT CONTENT HERE)\s*$/im;
const placeholderFiles = markdownFiles.filter(file => placeholderPattern.test(read(file)));
if (placeholderFiles.length === 0) pass("No placeholder-only lines found in Markdown documents");
else for (const file of placeholderFiles) fail(`Placeholder-only line found in ${file}`);

// README's tree should not advertise paths that do not exist.
if (exists("README.md")) {
  const readme = read("README.md");
  const treeBlocks = [...readme.matchAll(/```text\s*\n([\s\S]*?)\n```/g)];
  const advertised = new Set();
  for (const block of treeBlocks) {
    for (const line of block[1].split("\n")) {
      const candidate = line.trim().replace(/^[├└│─\s]+/, "").replace(/\/$/, "");
      if (candidate && !candidate.startsWith(".") && /\.[a-z0-9]+$/i.test(candidate)) advertised.add(candidate);
    }
  }
  if (advertised.size === 0) fail("README repository tree is missing or contains no file entries");
  const repositoryFiles = new Set(walk(ROOT));
  const missing = [...advertised].filter(file => !repositoryFiles.has(file) && ![...repositoryFiles].some(actual => actual.endsWith(`/${file}`)));
  if (missing.length === 0) pass(`README repository tree has no missing advertised files (${advertised.size} file paths checked)`);
  else for (const file of missing) fail(`README advertises a missing file: ${file}`);
}

console.log("\n----------------------------------------");
console.log(`Checks: ${checks} · Failures: ${failures.length} · Warnings: ${warnings.length}`);
if (failures.length) {
  console.error("\nValidation failed. Fix the issues above before merging.\n");
  process.exitCode = 1;
} else {
  console.log("\nValidation passed. Repository structure and evaluation data are consistent.\n");
}
