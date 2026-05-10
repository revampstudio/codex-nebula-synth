import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

const requiredFiles = ["index.html", "README.md", "package.json"];

async function exists(file) {
  try {
    const info = await stat(path.join(root, file));
    return info.isFile();
  } catch {
    return false;
  }
}

function pass(message) {
  console.log(`ok - ${message}`);
}

function fail(message) {
  failures.push(message);
  console.error(`not ok - ${message}`);
}

function expect(condition, message) {
  if (condition) {
    pass(message);
  } else {
    fail(message);
  }
}

for (const file of requiredFiles) {
  expect(await exists(file), `${file} exists`);
}

let packageJson = {};
try {
  packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  pass("package.json is valid JSON");
} catch (error) {
  fail(`package.json is valid JSON (${error.message})`);
}

expect(packageJson.private === true, "package is marked private");
expect(packageJson.scripts?.start?.includes("http.server"), "npm start uses Python http.server");
expect(packageJson.scripts?.start?.includes("python3") && packageJson.scripts?.start?.includes("python"), "npm start includes a Python fallback");
expect(packageJson.scripts?.smoke === "node scripts/smoke-test.mjs", "npm smoke script runs the smoke test");
expect(!packageJson.dependencies, "package has no runtime dependencies");
expect(!packageJson.devDependencies, "package has no dev dependencies");

let html = "";
try {
  html = await readFile(path.join(root, "index.html"), "utf8");
  pass("index.html is readable");
} catch (error) {
  fail(`index.html is readable (${error.message})`);
}

if (html) {
  expect(/Nebula Synth/i.test(html), "index.html includes the app name");
  expect(/<canvas[\s>]/i.test(html), "index.html includes a canvas");
  expect(/Start Audio/i.test(html), "index.html includes an explicit audio start button");
  expect(/AudioContext|webkitAudioContext/.test(html), "index.html references the Web Audio API");
  expect(/pointer|touch|mouse/i.test(html), "index.html includes pointer or touch interaction code");
  expect(/keydown/i.test(html) && /Palette/i.test(html) && /Pause/i.test(html), "index.html includes keyboard and control UI hooks");
}

if (failures.length > 0) {
  console.error(`\nSmoke test failed with ${failures.length} issue(s).`);
  process.exit(1);
}

console.log("\nSmoke test passed.");
