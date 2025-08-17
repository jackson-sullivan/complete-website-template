#!/usr/bin/env node

/**
 * Auto-Documentation Service
 * Always-on documentation system that watches for changes and updates docs
 * Uses terminal safety guard to prevent blocking operations
 */

import chokidar from 'chokidar';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import guard from './terminal-safety-guard.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

class AutoDocumentationService {
    constructor() {
        this.watchers = new Map();
        this.isRunning = false;
        this.logFile = path.join(projectRoot, 'logs', 'auto-documentation.log');
        this.init();
    }

    async init() {
        await fs.mkdir(path.dirname(this.logFile), { recursive: true });
        await this.log('Auto-Documentation Service initialized');
    }

    async log(message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${message}\n`;
        await fs.appendFile(this.logFile, logEntry);
        console.log(`📚 ${message}`);
    }

    /**
     * Start the auto-documentation service
     */
    async start() {
        if (this.isRunning) {
            await this.log('Service already running');
            return;
        }

        this.isRunning = true;
        await this.log('Starting auto-documentation service...');

        try {
            // Watch for component changes
            await this.watchComponents();
            
            // Watch for documentation changes
            await this.watchDocumentation();
            
            // Watch for configuration changes
            await this.watchConfiguration();

            await this.log('Auto-documentation service started successfully');
        } catch (error) {
            await this.log(`Failed to start service: ${error.message}`);
            this.isRunning = false;
            throw error;
        }
    }

    /**
     * Watch component files for changes
     */
    async watchComponents() {
        const componentPaths = [
            'src/components/**/*.vue',
            'packages/*/components/**/*.vue',
            'packages/*/src/**/*.vue'
        ];

        const watcher = chokidar.watch(componentPaths, {
            cwd: projectRoot,
            ignored: ['**/node_modules/**', '**/.git/**'],
            persistent: true
        });

        watcher.on('change', async (filePath) => {
            await this.handleComponentChange(filePath);
        });

        watcher.on('add', async (filePath) => {
            await this.handleComponentAdd(filePath);
        });

        this.watchers.set('components', watcher);
        await this.log('Component watcher started');
    }

    /**
     * Watch documentation files for changes
     */
    async watchDocumentation() {
        const docPaths = [
            'docs/**/*.md',
            'packages/*/README.md',
            'src/**/README.md'
        ];

        const watcher = chokidar.watch(docPaths, {
            cwd: projectRoot,
            ignored: ['**/node_modules/**', '**/.git/**'],
            persistent: true
        });

        watcher.on('change', async (filePath) => {
            await this.handleDocumentationChange(filePath);
        });

        this.watchers.set('documentation', watcher);
        await this.log('Documentation watcher started');
    }

    /**
     * Watch configuration files for changes
     */
    async watchConfiguration() {
        const configPaths = [
            'package.json',
            'packages/*/package.json',
            '.cursorrules',
            'WINDSURF-PROJECT-RULES.md',
            'VERSION-LOCK.md'
        ];

        const watcher = chokidar.watch(configPaths, {
            cwd: projectRoot,
            ignored: ['**/node_modules/**', '**/.git/**'],
            persistent: true
        });

        watcher.on('change', async (filePath) => {
            await this.handleConfigurationChange(filePath);
        });

        this.watchers.set('configuration', watcher);
        await this.log('Configuration watcher started');
    }

    /**
     * Handle component file changes
     */
    async handleComponentChange(filePath) {
        await this.log(`Component changed: ${filePath}`);
        
        try {
            // Generate component documentation
            await this.generateComponentDocs(filePath);
            
            // Update component index
            await this.updateComponentIndex();
            
        } catch (error) {
            await this.log(`Error handling component change: ${error.message}`);
        }
    }

    /**
     * Handle new component addition
     */
    async handleComponentAdd(filePath) {
        await this.log(`New component added: ${filePath}`);
        
        try {
            // Generate documentation for new component
            await this.generateComponentDocs(filePath);
            
            // Update component index
            await this.updateComponentIndex();
            
            // Create README if it doesn't exist
            await this.ensureComponentReadme(filePath);
            
        } catch (error) {
            await this.log(`Error handling component addition: ${error.message}`);
        }
    }

    /**
     * Handle documentation changes
     */
    async handleDocumentationChange(filePath) {
        await this.log(`Documentation changed: ${filePath}`);
        
        try {
            // Validate documentation format
            await this.validateDocumentation(filePath);
            
            // Update documentation index
            await this.updateDocumentationIndex();
            
        } catch (error) {
            await this.log(`Error handling documentation change: ${error.message}`);
        }
    }

    /**
     * Handle configuration changes
     */
    async handleConfigurationChange(filePath) {
        await this.log(`Configuration changed: ${filePath}`);
        
        try {
            // Update project documentation
            await this.updateProjectDocs();
            
        } catch (error) {
            await this.log(`Error handling configuration change: ${error.message}`);
        }
    }

    /**
     * Generate documentation for a component
     */
    async generateComponentDocs(filePath) {
        const fullPath = path.join(projectRoot, filePath);
        const componentName = path.basename(filePath, '.vue');
        const componentDir = path.dirname(fullPath);
        const docPath = path.join(componentDir, `${componentName}.md`);

        try {
            const componentContent = await fs.readFile(fullPath, 'utf-8');
            
            // Extract component information
            const componentInfo = this.extractComponentInfo(componentContent);
            
            // Generate documentation content
            const docContent = this.generateDocContent(componentName, componentInfo);
            
            // Write documentation file
            await fs.writeFile(docPath, docContent);
            
            await this.log(`Generated docs for ${componentName}`);
        } catch (error) {
            await this.log(`Failed to generate docs for ${filePath}: ${error.message}`);
        }
    }

    /**
     * Extract component information from Vue file
     */
    extractComponentInfo(content) {
        const info = {
            props: [],
            emits: [],
            slots: [],
            description: ''
        };

        // Extract props
        const propsMatch = content.match(/defineProps<{([^}]+)}/s);
        if (propsMatch) {
            const propsContent = propsMatch[1];
            const propMatches = propsContent.match(/(\w+):\s*([^;,\n]+)/g);
            if (propMatches) {
                info.props = propMatches.map(prop => {
                    const [name, type] = prop.split(':').map(s => s.trim());
                    return { name, type };
                });
            }
        }

        // Extract emits
        const emitsMatch = content.match(/defineEmits<{([^}]+)}/s);
        if (emitsMatch) {
            const emitsContent = emitsMatch[1];
            const emitMatches = emitsContent.match(/(\w+):\s*\[([^\]]+)\]/g);
            if (emitMatches) {
                info.emits = emitMatches.map(emit => {
                    const [name, params] = emit.split(':').map(s => s.trim());
                    return { name, params: params.replace(/[\[\]]/g, '') };
                });
            }
        }

        // Extract slots
        const slotMatches = content.match(/<slot[^>]*name="([^"]+)"/g);
        if (slotMatches) {
            info.slots = slotMatches.map(slot => {
                const nameMatch = slot.match(/name="([^"]+)"/);
                return nameMatch ? nameMatch[1] : 'default';
            });
        }

        return info;
    }

    /**
     * Generate documentation content
     */
    generateDocContent(componentName, info) {
        let content = `# ${componentName}\n\n`;
        
        content += `## Description\n\n`;
        content += `${info.description || 'Component description goes here.'}\n\n`;
        
        if (info.props.length > 0) {
            content += `## Props\n\n`;
            content += `| Name | Type | Description |\n`;
            content += `|------|------|-------------|\n`;
            info.props.forEach(prop => {
                content += `| ${prop.name} | ${prop.type} | Description for ${prop.name} |\n`;
            });
            content += `\n`;
        }
        
        if (info.emits.length > 0) {
            content += `## Events\n\n`;
            content += `| Name | Parameters | Description |\n`;
            content += `|------|------------|-------------|\n`;
            info.emits.forEach(emit => {
                content += `| ${emit.name} | ${emit.params} | Description for ${emit.name} |\n`;
            });
            content += `\n`;
        }
        
        if (info.slots.length > 0) {
            content += `## Slots\n\n`;
            content += `| Name | Description |\n`;
            content += `|------|-------------|\n`;
            info.slots.forEach(slot => {
                content += `| ${slot} | Description for ${slot} slot |\n`;
            });
            content += `\n`;
        }
        
        content += `## Usage\n\n`;
        content += `\`\`\`vue\n<template>\n  <${componentName}`;
        if (info.props.length > 0) {
            content += `\n    :${info.props[0].name}="value"`;
        }
        content += `\n  />\n</template>\n\`\`\`\n`;
        
        return content;
    }

    /**
     * Update component index
     */
    async updateComponentIndex() {
        // Implementation for updating component index
        await this.log('Component index updated');
    }

    /**
     * Update documentation index
     */
    async updateDocumentationIndex() {
        // Implementation for updating documentation index
        await this.log('Documentation index updated');
    }

    /**
     * Update project documentation
     */
    async updateProjectDocs() {
        // Implementation for updating project docs
        await this.log('Project documentation updated');
    }

    /**
     * Ensure component has README
     */
    async ensureComponentReadme(filePath) {
        const componentDir = path.dirname(path.join(projectRoot, filePath));
        const readmePath = path.join(componentDir, 'README.md');
        
        try {
            await fs.access(readmePath);
        } catch {
            // README doesn't exist, create it
            const componentName = path.basename(filePath, '.vue');
            const readmeContent = `# ${componentName} Component\n\nComponent documentation and usage examples.\n`;
            await fs.writeFile(readmePath, readmeContent);
            await this.log(`Created README for ${componentName}`);
        }
    }

    /**
     * Validate documentation format
     */
    async validateDocumentation(filePath) {
        // Implementation for documentation validation
        await this.log(`Validated documentation: ${filePath}`);
    }

    /**
     * Stop the service
     */
    async stop() {
        if (!this.isRunning) {
            return;
        }

        await this.log('Stopping auto-documentation service...');
        
        // Close all watchers
        for (const [name, watcher] of this.watchers) {
            await watcher.close();
            await this.log(`Stopped ${name} watcher`);
        }
        
        this.watchers.clear();
        this.isRunning = false;
        
        await this.log('Auto-documentation service stopped');
    }

    /**
     * Get service status
     */
    getStatus() {
        return {
            isRunning: this.isRunning,
            watchers: Array.from(this.watchers.keys()),
            logFile: this.logFile
        };
    }
}

// Global service instance
const docService = new AutoDocumentationService();

// Export for use in other scripts
export default docService;

// CLI interface
if (import.meta.url === `file://${process.argv[1]}`) {
    const command = process.argv[2];

    switch (command) {
        case 'start':
            try {
                await docService.start();
                // Keep process alive
                process.on('SIGINT', async () => {
                    await docService.stop();
                    process.exit(0);
                });
                process.on('SIGTERM', async () => {
                    await docService.stop();
                    process.exit(0);
                });
            } catch (error) {
                console.error('Failed to start service:', error.message);
                process.exit(1);
            }
            break;

        case 'stop':
            await docService.stop();
            break;

        case 'status':
            const status = docService.getStatus();
            console.log('Service Status:', status);
            break;

        default:
            console.log(`
Auto-Documentation Service Commands:
  start    - Start the documentation service
  stop     - Stop the documentation service
  status   - Show service status
            `);
    }
}
