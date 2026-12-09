import { mkdirSync, writeFileSync } from "node:fs";

const wifiPunchline =
  "I hit reset to change the guest Wi-Fi password; the router forgot it, but the sticky note didn't, so now the note is the admin.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", wifiPunchline + "\n", "utf8");
console.log(wifiPunchline);
