const fs = require("fs");
const path = require("path");

const isNetlify = !!process.env.NETLIFY;
const dataDir = path.join(__dirname, "..", "data");

// On Netlify, use in-memory store initialized from bundled JSON (via bundle.js)
let memoryStore = null;
if (isNetlify) {
  const bundledData = require("../data/bundle");
  memoryStore = {};
  for (const [key, val] of Object.entries(bundledData)) {
    memoryStore[key] = JSON.parse(JSON.stringify(val));
  }
}

function readData(file) {
  if (isNetlify) {
    return memoryStore[file] || [];
  }
  try {
    const data = fs.readFileSync(path.join(dataDir, `${file}.json`));
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function writeData(file, data) {
  if (isNetlify) {
    memoryStore[file] = data;
    return;
  }
  fs.writeFileSync(path.join(dataDir, `${file}.json`), JSON.stringify(data, null, 2));
}

function readConfig() {
  if (isNetlify) {
    return memoryStore.config || { levels: ["UG", "PG"], years: [], departments: [] };
  }
  try {
    return JSON.parse(fs.readFileSync(path.join(dataDir, "config.json")));
  } catch (e) {
    return { levels: ["UG", "PG"], years: [], departments: [] };
  }
}

function writeConfig(data) {
  if (isNetlify) {
    memoryStore.config = data;
    return;
  }
  fs.writeFileSync(path.join(dataDir, "config.json"), JSON.stringify(data, null, 2));
}

module.exports = { readData, writeData, readConfig, writeConfig };
