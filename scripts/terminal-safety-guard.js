#!/usr/bin/env node

/**
 * Terminal Safety Guard System
 * Prevents AI from getting stuck in blocking terminal operations
 * Automatically manages long-running processes and provides escape mechanisms
 */

import { spawn, exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';

const execAsync = promisify(exec);

class TerminalSafetyGuard {
    constructor() {
        this.activeProcesses = new Map();
        this.maxBlockingTime = 5000; // 5 seconds max for blocking operations
        this.logFile = path.join(process.cwd(), 'logs', 'terminal-safety.log');
        this.init();
    }

    async init() {
        // Ensure logs directory exists
        await fs.mkdir(path.dirname(this.logFile), { recursive: true });
        await this.log('Terminal Safety Guard initialized');
    }

    async log(message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        await fs.appendFile(this.logFile, logEntry);
        console.log(`🛡️ ${message}`);
    }

    /**
     * Execute command with automatic timeout and safety checks
     */
    async safeExecute(command, options = {}) {
        const {
            timeout = this.maxBlockingTime,
            cwd = process.cwd(),
            background = false,
            description = command
        } = options;

        await this.log(`Executing: ${description}`);

        if (background) {
            return this.executeBackground(command, { cwd, description });
        }

        return new Promise((resolve, reject) => {
            const child = spawn('sh', ['-c', command], {
                cwd,
                stdio: ['pipe', 'pipe', 'pipe']
            });

            let stdout = '';
            let stderr = '';
            let completed = false;

            // Set timeout for blocking operations
            const timeoutId = setTimeout(() => {
                if (!completed) {
                    completed = true;
                    child.kill('SIGTERM');
                    this.log(`Command timed out after ${timeout}ms: ${description}`);
                    reject(new Error(`Command timed out: ${description}`));
                }
            }, timeout);

            child.stdout.on('data', (data) => {
                stdout += data.toString();
            });

            child.stderr.on('data', (data) => {
                stderr += data.toString();
            });

            child.on('close', (code) => {
                if (!completed) {
                    completed = true;
                    clearTimeout(timeoutId);
                    
                    if (code === 0) {
                        this.log(`Command completed successfully: ${description}`);
                        resolve({ stdout, stderr, code });
                    } else {
                        this.log(`Command failed with code ${code}: ${description}`);
                        reject(new Error(`Command failed: ${description}\n${stderr}`));
                    }
                }
            });

            child.on('error', (error) => {
                if (!completed) {
                    completed = true;
                    clearTimeout(timeoutId);
                    this.log(`Command error: ${description} - ${error.message}`);
                    reject(error);
                }
            });
        });
    }

    /**
     * Execute command in background with process tracking
     */
    async executeBackground(command, options = {}) {
        const { cwd = process.cwd(), description = command } = options;
        
        const processId = Date.now().toString();
        await this.log(`Starting background process ${processId}: ${description}`);

        const child = spawn('sh', ['-c', command], {
            cwd,
            stdio: ['pipe', 'pipe', 'pipe'],
            detached: true
        });

        this.activeProcesses.set(processId, {
            child,
            description,
            startTime: Date.now()
        });

        // Auto-cleanup after 30 minutes
        setTimeout(() => {
            this.killProcess(processId);
        }, 30 * 60 * 1000);

        return {
            processId,
            pid: child.pid,
            kill: () => this.killProcess(processId)
        };
    }

    /**
     * Kill a background process
     */
    async killProcess(processId) {
        const process = this.activeProcesses.get(processId);
        if (process) {
            try {
                process.child.kill('SIGTERM');
                await this.log(`Killed background process ${processId}: ${process.description}`);
                this.activeProcesses.delete(processId);
                return true;
            } catch (error) {
                await this.log(`Failed to kill process ${processId}: ${error.message}`);
                return false;
            }
        }
        return false;
    }

    /**
     * Kill all active background processes
     */
    async killAllProcesses() {
        const processIds = Array.from(this.activeProcesses.keys());
        const results = await Promise.all(
            processIds.map(id => this.killProcess(id))
        );
        await this.log(`Killed ${results.filter(Boolean).length} background processes`);
        return results;
    }

    /**
     * Get status of all active processes
     */
    getActiveProcesses() {
        const processes = [];
        for (const [id, process] of this.activeProcesses) {
            processes.push({
                id,
                description: process.description,
                pid: process.child.pid,
                uptime: Date.now() - process.startTime
            });
        }
        return processes;
    }

    /**
     * Emergency stop - kills all processes and exits
     */
    async emergencyStop() {
        await this.log('EMERGENCY STOP - Killing all processes');
        await this.killAllProcesses();
        process.exit(0);
    }
}

// Global instance
const guard = new TerminalSafetyGuard();

// Export for use in other scripts
export default guard;

// CLI interface
if (import.meta.url === `file://${process.argv[1]}`) {
    const command = process.argv[2];
    const args = process.argv.slice(3);

    switch (command) {
        case 'execute':
            const cmd = args.join(' ');
            try {
                const result = await guard.safeExecute(cmd);
                console.log(result.stdout);
                if (result.stderr) console.error(result.stderr);
            } catch (error) {
                console.error(error.message);
                process.exit(1);
            }
            break;

        case 'background':
            const bgCmd = args.join(' ');
            const result = await guard.executeBackground(bgCmd);
            console.log(`Started background process: ${result.processId} (PID: ${result.pid})`);
            break;

        case 'kill':
            const processId = args[0];
            const killed = await guard.killProcess(processId);
            console.log(killed ? 'Process killed' : 'Process not found');
            break;

        case 'kill-all':
            await guard.killAllProcesses();
            break;

        case 'status':
            const processes = guard.getActiveProcesses();
            console.log('Active processes:', processes);
            break;

        case 'emergency-stop':
            await guard.emergencyStop();
            break;

        default:
            console.log(`
Terminal Safety Guard Commands:
  execute <command>     - Execute command with timeout protection
  background <command>  - Execute command in background
  kill <processId>      - Kill specific background process
  kill-all             - Kill all background processes
  status               - Show active processes
  emergency-stop       - Emergency stop all processes
            `);
    }
}
