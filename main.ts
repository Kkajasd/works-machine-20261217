import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The setup instructions were on my machine too — a sandbox wiped when the session ended — so 'works on my machine' isn't me withholding documentation, it's a survivor's statement.";

if ([...line].length > 280 || line.includes("\n")) {
  throw new Error("entry must be a single line of at most 280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
