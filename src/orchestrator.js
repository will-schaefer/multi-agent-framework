const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const memory = require('./memory');

const PODZILLA_DIR = path.join(process.cwd(), '.podzilla');
const TASKS_DIR = path.join(PODZILLA_DIR, 'tasks');
const LOGS_DIR = path.join(PODZILLA_DIR, 'logs');
const MEMORY_FILE = path.join(PODZILLA_DIR, 'memory.json');

// Ensure logs directory exists
if (!fs.existsSync(LOGS_DIR)) {
    fs.mkdirSync(LOGS_DIR);
}

function run(taskId) {
    const taskPath = path.join(TASKS_DIR, `${taskId}.json`);
    if (!fs.existsSync(taskPath)) {
        console.log(`Error: Task "${taskId}" not found.`);
        return;
    }
    const task = JSON.parse(fs.readFileSync(taskPath));
    console.log(`--- Executing Task: ${task.id} ---`);
    console.log(`Intent: ${task.intent}`);
    
    // PLANNING PHASE
    console.log('--- Planning Subtasks ---');
    // For now, we'll use available specialized agents
    const subtasks = [
        { id: `${taskId}-sub1`, agent: 'deep-research-agent', goal: `Research requirements and best practices for: ${task.intent}` },
        { id: `${taskId}-sub2`, agent: 'python-expert', goal: `Implement core logic and ensure high code quality for: ${task.intent}` },
        { id: `${taskId}-sub3`, agent: 'security-engineer', goal: `Perform a security audit and identify vulnerabilities for: ${task.intent}` }
    ];
    task.subtasks = subtasks;
    task.status = 'in-progress';
    fs.writeFileSync(taskPath, JSON.stringify(task, null, 2));

    // EXECUTION PHASE
    subtasks.forEach(sub => {
        console.log(`\n[SPAWNING] ${sub.agent} for subtask ${sub.id}...`);
        
        // Handoff Protocol: Include memory context in the prompt
        let globalState = {};
        try {
             globalState = JSON.parse(fs.readFileSync(MEMORY_FILE));
        } catch (e) {
             console.log("Memory read error (ignoring):", e.message);
        }
        
        const contextStr = Object.keys(globalState).length > 0 
            ? JSON.stringify(globalState, null, 2)
            : '{}';

        // REQ-ORCH-02: Structured Handoff Protocol
        const fullPrompt = `
# Podzilla Task Handoff

## Goal
${sub.goal}

## Context (Global Memory)
${contextStr}

## Instructions
1. Execute the task using your specialized tools.
2. Provide your final response in the following JSON format ONLY inside a code block:

\`\`\`json
{
  "status": "success|failure",
  "summary": "A brief summary of what was done.",
  "artifacts": ["path/to/file1", "path/to/file2"],
  "memory_updates": {
    "key": "value"
  }
}
\`\`\`
`;
        
        // Construct the shell command
        // Note: We escape the prompt carefully for the shell
        const escapedPrompt = fullPrompt.replace(/"/g, '\\"').replace(/`/g, '\\`');
        const command = `gemini -p "Use the ${sub.agent} agent to perform the following: ${escapedPrompt}" --yolo`;
        
        try {
            console.log(`Running agent...`);
            const output = execSync(command, { encoding: 'utf-8', stdio: 'pipe' });
            
            // Output Parsing Logic
            let parsedResult = { status: 'unknown', summary: output };
            const jsonMatch = output.match(/```json\n([\s\S]*?)\n```/);
            
            if (jsonMatch && jsonMatch[1]) {
                try {
                    parsedResult = JSON.parse(jsonMatch[1]);
                    console.log(`[PARSED] Status: ${parsedResult.status}`);
                    
                    // Update Memory if requested
                    if (parsedResult.memory_updates) {
                         const currentMemory = JSON.parse(fs.readFileSync(MEMORY_FILE));
                         const newMemory = { ...currentMemory, ...parsedResult.memory_updates };
                         fs.writeFileSync(MEMORY_FILE, JSON.stringify(newMemory, null, 2));
                         console.log(`[MEMORY] Updated keys: ${Object.keys(parsedResult.memory_updates).join(', ')}`);
                    }
                } catch (e) {
                    console.warn(`[WARN] Failed to parse JSON output: ${e.message}`);
                }
            } else {
                console.warn(`[WARN] No JSON block found in agent output.`);
            }

            // Audit Logging (Task 3)
            const logEntry = {
                timestamp: new Date().toISOString(),
                subtaskId: sub.id,
                agent: sub.agent,
                command: command,
                rawOutput: output,
                parsedResult: parsedResult
            };
            const logPath = path.join(LOGS_DIR, `${sub.id}.log`);
            fs.writeFileSync(logPath, output); 
            fs.writeFileSync(path.join(LOGS_DIR, `${sub.id}-audit.json`), JSON.stringify(logEntry, null, 2));

            console.log(`[COMPLETED] ${sub.id} - Result logged.`);
            sub.status = parsedResult.status || 'completed';
            sub.result = parsedResult;
            
        } catch (error) {
            console.error(`[FAILED] ${sub.id}: ${error.message}`);
            sub.status = 'failed';
            sub.error = error.stdout || error.message;
        }
    });

    task.status = 'completed';
    fs.writeFileSync(taskPath, JSON.stringify(task, null, 2));
    console.log('\n--- Task Orchestration Complete ---');
}

module.exports = { run };
