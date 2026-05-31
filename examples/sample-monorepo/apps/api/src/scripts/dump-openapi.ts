import { createApp } from "../app.js";

const app = createApp();
const res = await app.request("/doc");
const json = await res.json();
process.stdout.write(`${JSON.stringify(json, null, 2)}\n`);
