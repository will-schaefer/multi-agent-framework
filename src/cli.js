#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const memory = require('./memory');
const orchestrator = require('./orchestrator');

const [command, ...args] = process.argv.slice(2);

const MAO_VERSION = '0.1.0-alpha';
const MAO_DIR = path.join(process.cwd(), '.mao');
const TASKS_DIR = path.join(MAO_DIR, 'tasks');

// Initialize .mao directory if it doesn't exist
if (!fs.existsSync(MAO_DIR)) {
    fs.mkdirSync(MAO_DIR);
    fs.writeFileSync(path.join(MAO_DIR, 'config.json'), JSON.stringify({ version: MAO_VERSION }, null, 2));
}

// Initialize .mao/tasks directory if it doesn't exist
if (!fs.existsSync(TASKS_DIR)) {
    fs.mkdirSync(TASKS_DIR);
}

function status() {
    console.log('--- Meta-Agent Orchestrator (MAO) Status ---');
    console.log(`Version: ${MAO_VERSION}`);
    console.log('State: Phase 1 (Foundation)');
    console.log('Memory Store: Pending');
    console.log('Worker Agents: None');
}

function version() {
    console.log(`MAO Version: ${MAO_VERSION}`);
}

function createTask(intent) {
    if (!intent) {
        console.log('Error: No intent provided. Usage: node src/cli.js task "<intent>"');
        return;
    }
    const taskId = `task-${Date.now()}`;
    const task = {
        id: taskId,
        intent: intent,
        status: 'pending',
        created_at: new Date().toISOString(),
        subtasks: []
    };
    const taskPath = path.join(TASKS_DIR, `${taskId}.json`);
    fs.writeFileSync(taskPath, JSON.stringify(task, null, 2));
    console.log(`Task created successfully: ${taskId}`);
    console.log(`Path: ${taskPath}`);
}

function listTasks() {
    const files = fs.readdirSync(TASKS_DIR);
    if (files.length === 0) {
        console.log('No tasks found.');
        return;
    }
    console.log('--- MAO Task List ---');
    files.forEach(file => {
        const task = JSON.parse(fs.readFileSync(path.join(TASKS_DIR, file)));
        console.log(`[${task.status}] ${task.id}: ${task.intent}`);
    });
}

function help() {
    console.log('--- MAO Help ---');
    console.log('/mao:status         - Display MAO status');
    console.log('/mao:version        - Display MAO version');
    console.log('/mao:task           - Initialize a new task with intent');
    console.log('/mao:list           - List all tasks');
    console.log('/mao:run <task_id>  - Run the orchestrator for a specific task');
    console.log('/mao:set <key> <val> - Set a memory key-value pair');
    console.log('/mao:get <key>      - Get a memory value by key');
    console.log('/mao:state          - Display global state');
    console.log('/mao:help           - Show this help menu');
}
    console.log('--- MAO Task List ---');
    files.forEach(file => {
        const task = JSON.parse(fs.readFileSync(path.join(TASKS_DIR, file)));
        console.log(`[${task.status}] ${task.id}: ${task.intent}`);
    });
}

switch (command) {
    case 'status':
        status();
        break;
    case 'version':
        version();
        break;
    case 'task':
        createTask(args.join(' '));
        break;
    case 'list':
        listTasks();
        break;
    case 'run':
        orchestrator.run(args[0]);
        break;
    case 'set':
        memory.set(args[0], args.slice(1).join(' '));
        break;
    case 'get':
        memory.get(args[0]);
        break;
    case 'state':
        memory.state();
        break;
    case 'help':
        help();
        break;
    default:
        console.log('Unknown command. Use status, version, task, list, run, set, get, state, or help.');
}
