import fs from "node:fs";
// A narrow lane, wet leaves, and a slow walk home after dusk.

const entry =
  "Smoke alarm, 2026: a plastic disc mounted on the ceiling that gave a shrill warning for burnt toast and, as its battery faded, chirped once at intervals, usually first noticed at three in the morning.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
