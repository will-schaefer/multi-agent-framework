const fs = require('fs');
const path = require('path');
const memory = require('./memory');

const MAO_DIR = path.join(process.cwd(), '.mao');
const TASKS_DIR = path.join(MAO_DIR, 'tasks');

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
    // For now, we'll do a simple hardcoded plan for demonstration
    // In a real scenario, this would call an LLM (e.g. via the gemini tool)
    const subtasks = [
        { id: `${taskId}-sub1`, agent: 'researcher', goal: `Research requirements for: ${task.intent}` },
        { id: `${taskId}-sub2`, agent: 'builder', goal: `Implement core logic for: ${task.intent}` },
        { id: `${taskId}-sub3`, agent: 'security-auditor', goal: `Verify security for: ${task.intent}` }
    ];
    task.subtasks = subtasks;
    task.status = 'in-progress';
    fs.writeFileSync(taskPath, JSON.stringify(task, null, 2));

    subtasks.forEach(sub => {
        console.log(`[${sub.agent}] ${sub.id}: ${sub.goal}`);
        // EXECUTION PHASE (Pending)
    });
    console.log('Note: Automated execution of subtasks via gemini tool is pending implementation.');
}

module.exports = { run };
