#!/usr/bin/env node

/**
 * Development Tools Script for Phase 2
 * Provides lint, format, type-check, and quality assurance commands
 */

import { spawn } from 'child_process'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const projectRoot = resolve(__dirname, '..')

const commands = {
  lint: {
    cmd: 'pnpm',
    args: ['exec', 'eslint', '.', '--fix'],
    description: 'Run ESLint with auto-fix'
  },
  'lint:check': {
    cmd: 'pnpm',
    args: ['exec', 'eslint', '.'],
    description: 'Run ESLint without auto-fix'
  },
  format: {
    cmd: 'pnpm',
    args: ['exec', 'prettier', '--write', '.'],
    description: 'Format code with Prettier'
  },
  'format:check': {
    cmd: 'pnpm',
    args: ['exec', 'prettier', '--check', '.'],
    description: 'Check code formatting'
  },
  'type-check': {
    cmd: 'pnpm',
    args: ['exec', 'tsc', '--noEmit'],
    description: 'Run TypeScript type checking'
  },
  'quality:full': {
    cmd: 'node',
    args: [__filename, 'lint', 'format', 'type-check'],
    description: 'Run full quality check (lint + format + type-check)'
  }
}

function runCommand(name, args = []) {
  return new Promise((resolve, reject) => {
    const command = commands[name]
    if (!command) {
      console.error(`❌ Unknown command: ${name}`)
      reject(new Error(`Unknown command: ${name}`))
      return
    }

    console.log(`🔄 Running: ${command.description}`)

    const child = spawn(command.cmd, [...command.args, ...args], {
      cwd: projectRoot,
      stdio: 'inherit',
      shell: true
    })

    child.on('close', code => {
      if (code === 0) {
        console.log(`✅ ${command.description} completed successfully`)
        resolve()
      } else {
        console.error(`❌ ${command.description} failed with code ${code}`)
        reject(new Error(`Command failed with code ${code}`))
      }
    })

    child.on('error', error => {
      console.error(`❌ Error running ${command.description}:`, error)
      reject(error)
    })
  })
}

async function main() {
  const args = process.argv.slice(2)

  if (args.length === 0) {
    console.log('📋 Available commands:')
    Object.entries(commands).forEach(([name, command]) => {
      console.log(`  ${name.padEnd(15)} - ${command.description}`)
    })
    return
  }

  if (args[0] === 'quality:full') {
    try {
      await runCommand('lint:check')
      await runCommand('format:check')
      await runCommand('type-check')
      console.log('🎉 All quality checks passed!')
    } catch (error) {
      console.error('💥 Quality checks failed')
      process.exit(1)
    }
    return
  }

  try {
    for (const commandName of args) {
      await runCommand(commandName)
    }
    console.log('🎉 All commands completed successfully!')
  } catch (error) {
    console.error('💥 Command execution failed')
    process.exit(1)
  }
}

main().catch(error => {
  console.error('💥 Unexpected error:', error)
  process.exit(1)
})
