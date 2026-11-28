import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const dbPath = path.join(process.cwd(), "data", "portfolio.sqlite");
const outPath = path.join(process.cwd(), "src", "lib", "staticFallback.ts");

if (fs.existsSync(dbPath)) {
  const db = new DatabaseSync(dbPath);
  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get();
  const skills = db.prepare("SELECT * FROM skills ORDER BY id ASC").all();
  const projects = db.prepare("SELECT * FROM projects ORDER BY id ASC").all();
  const experiences = db.prepare("SELECT * FROM experiences ORDER BY id ASC").all();

  const bundle = { profile, skills, projects, experiences };
  const fileContent = `import type { ProfileData, SkillItem, ProjectItem, ExperienceItem } from "@/lib/db";

export const FALLBACK_PORTFOLIO_DATA: {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
} = ${JSON.stringify(bundle, null, 2)};
`;

  fs.writeFileSync(outPath, fileContent, "utf8");
  console.log("Synced SQLite database into src/lib/staticFallback.ts for GitHub Pages!");
} else {
  console.log("No local SQLite DB found, keeping existing staticFallback.ts");
}
