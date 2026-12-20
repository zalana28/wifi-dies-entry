// Backup plan: interrogate the houseplants with the router manual.
// Revised: confession ending lands harder than a plain boredom shrug.
import * as fs from "node:fs";

const line: string = "When the Wi-Fi dies, I will finally read the router manual out loud to the houseplants until one of them confesses to unplugging it.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", "utf8");
