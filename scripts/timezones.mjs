import { execFileSync } from "node:child_process"
for (const TZ of ["America/New_York", "Asia/Seoul"]) {
  execFileSync(
    process.execPath,
    ["node_modules/vitest/vitest.mjs", "run", "src/lib/dates.test.ts", "src/lib/streak.test.ts"],
    { env: { ...process.env, TZ }, stdio: "inherit" },
  )
}
