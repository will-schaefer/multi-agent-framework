const fs = require('fs');
const path = require('path');

const PODZILLA_DIR = path.join(process.cwd(), '.podzilla');
const MEMORY_FILE = path.join(PODZILLA_DIR, 'memory.json');

function init() {
    if (!fs.existsSync(PODZILLA_DIR)) {
        fs.mkdirSync(PODZILLA_DIR);
    }
    if (!fs.existsSync(MEMORY_FILE)) {
        fs.writeFileSync(MEMORY_FILE, JSON.stringify({}, null, 2));
    }
}

function set(key, value) {
    init();
    const memory = JSON.parse(fs.readFileSync(MEMORY_FILE));
    memory[key] = value;
    fs.writeFileSync(MEMORY_FILE, JSON.stringify(memory, null, 2));
    console.log(`Memory set: ${key} = ${value}`);
}

function get(key) {
    init();
    const memory = JSON.parse(fs.readFileSync(MEMORY_FILE));
    if (key in memory) {
        console.log(memory[key]);
    } else {
        console.log(`Error: Key "${key}" not found.`);
    }
}

function state() {
    init();
    const memory = JSON.parse(fs.readFileSync(MEMORY_FILE));
    console.log('--- Podzilla Global State ---');
    console.log(JSON.stringify(memory, null, 2));
}

module.exports = { set, get, state };
