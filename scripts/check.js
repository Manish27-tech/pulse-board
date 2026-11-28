import {readFileSync} from "node:fs";
const html=readFileSync("index.html","utf8");
if(!html.includes("scripts/app.js")){console.error("missing app");process.exit(1)}
console.log("PulseBoard check passed");
