// Hand the four quote-post links to the grader.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsFile = join(botDir, "POSTS.json");
const data = JSON.parse(readFileSync(postsFile, "utf8")) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list between one and four posts");
}
const seen = new Set<string>();
for (const entry of data.posts) {
  if (typeof entry !== "string" || !/^https:\/\/x\.com\/BlankKouble\/status\/\d+$/.test(entry)) {
    throw new Error(`bad post link: ${String(entry)}`);
  }
  if (seen.has(entry)) throw new Error(`duplicate post link: ${entry}`);
  seen.add(entry);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(postsFile, join(outDir, "POSTS.json"));
console.log(`x-boost ready: ${data.posts.length} posts`);
