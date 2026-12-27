// Stops a production build while content is missing or unconfirmed.
import { readdirSync, readFileSync } from "node:fs";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const problems = [];
for (const file of readdirSync("src/content")) {
  if (file === "placeholders.ts") continue;
  readFileSync(`src/content/${file}`, "utf8").split("\n").forEach((line, i) => {
    const at = `src/content/${file}:${i + 1}`;
    for (const [, label] of line.matchAll(/\btodo\(["`](.+?)["`]\)/g)) problems.push(`${at}  missing  ${label}`);
    if (/\bdraft: true\b/.test(line)) problems.push(`${at}  draft    needs a founder's confirmation`);
  });
}
for (const name of ["NEXT_PUBLIC_SITE_URL", "RESEND_API_KEY", "CONTACT_TO", "CONTACT_FROM"])
  if (!process.env[name]) problems.push(`environment  missing  ${name}`);

if (problems.length === 0) console.log("Content check: ready to publish.");
else {
  console.log(problems.join("\n"));
  console.log(`\nContent check: ${problems.length} items to resolve before publishing.`);
  console.log("To build a private preview anyway: npm run build:preview");
  process.exitCode = 1;
}
