#!/bin/bash

# 🛡️ Terminal Safety System for Complete Website Template
# Prevents terminal hangs, server startup issues, and common development blockers

echo "🛡️ Terminal Safety System - Preventing Hangs & Blockers..."

# ═══════════════════════════════════════════════════════════════════════════════
# 🚨 PORT MANAGEMENT - Prevent Port Conflicts
# ═══════════════════════════════════════════════════════════════════════════════

# Kill processes on common development ports
function cleanup_ports() {
    local ports=(3000 5173 5174 8080 4000 9000)
    
    echo "🧹 Cleaning up common development ports..."
    
    for port in "${ports[@]}"; do
        local pid=$(lsof -ti tcp:$port)
        if [ ! -z "$pid" ]; then
            echo "⚠️  Killing process on port $port (PID: $pid)"
            kill -9 $pid 2>/dev/null || true
            sleep 1
        fi
    done
    
    echo "✅ Port cleanup complete"
}

# Find next available port starting from a base
function find_available_port() {
    local base_port=$1
    local port=$base_port
    
    while lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; do
        ((port++))
    done
    
    echo $port
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🚀 SERVER STARTUP SAFETY - Prevent Server Hangs
# ═══════════════════════════════════════════════════════════════════════════════

# Safe server startup with timeout and validation
function safe_server_start() {
    local command=$1
    local expected_port=$2
    local timeout=${3:-30}
    local description=${4:-"Server"}
    
    echo "🚀 Starting $description safely..."
    echo "📋 Command: $command"
    echo "🔌 Expected port: $expected_port"
    echo "⏱️  Timeout: ${timeout}s"
    
    # Start server in background
    eval "$command" &
    local server_pid=$!
    
    echo "🔄 Server PID: $server_pid"
    
    # Wait for server to start with timeout
    local counter=0
    while [ $counter -lt $timeout ]; do
        if curl -s "http://localhost:$expected_port" >/dev/null 2>&1; then
            echo "✅ $description started successfully on port $expected_port"
            echo "🌐 URL: http://localhost:$expected_port"
            return 0
        fi
        
        # Check if process is still running
        if ! kill -0 $server_pid 2>/dev/null; then
            echo "❌ $description process died unexpectedly"
            return 1
        fi
        
        sleep 1
        ((counter++))
        
        # Show progress every 5 seconds
        if [ $((counter % 5)) -eq 0 ]; then
            echo "⏳ Still waiting for $description... (${counter}s/${timeout}s)"
        fi
    done
    
    # Timeout reached
    echo "⏰ Timeout reached for $description startup"
    echo "🔪 Killing server process $server_pid"
    kill -9 $server_pid 2>/dev/null || true
    return 1
}

# ═══════════════════════════════════════════════════════════════════════════════
# 📦 PACKAGE MANAGER SAFETY - Prevent Installation Hangs
# ═══════════════════════════════════════════════════════════════════════════════

# Safe pnpm operations with timeout
function safe_pnpm_install() {
    local package=$1
    local timeout=${2:-300}  # 5 minutes default
    
    echo "📦 Safe pnpm install: $package"
    echo "⏱️  Timeout: ${timeout}s"
    
    # Run pnpm install with timeout
    timeout $timeout pnpm add $package
    local exit_code=$?
    
    if [ $exit_code -eq 124 ]; then
        echo "⏰ pnpm install timed out after ${timeout}s"
        echo "🔄 Cleaning pnpm cache and retrying..."
        pnpm store prune
        return 1
    elif [ $exit_code -ne 0 ]; then
        echo "❌ pnpm install failed with exit code $exit_code"
        return 1
    fi
    
    echo "✅ Package installed successfully"
    return 0
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🔄 PROCESS MONITORING - Detect and Handle Hangs
# ═══════════════════════════════════════════════════════════════════════════════

# Monitor process and kill if hanging
function monitor_process() {
    local pid=$1
    local description=$2
    local max_idle_time=${3:-60}  # 60 seconds default
    
    echo "👁️  Monitoring $description (PID: $pid) for hangs..."
    
    local last_activity=$(date +%s)
    
    while kill -0 $pid 2>/dev/null; do
        # Check if process is using CPU (active)
        local cpu_usage=$(ps -p $pid -o %cpu= | tr -d ' ')
        
        if [ "${cpu_usage%.*}" -gt 0 ]; then
            # Process is active, update last activity time
            last_activity=$(date +%s)
        else
            # Process is idle, check if it's been too long
            local current_time=$(date +%s)
            local idle_time=$((current_time - last_activity))
            
            if [ $idle_time -gt $max_idle_time ]; then
                echo "⚠️  $description appears to be hanging (idle for ${idle_time}s)"
                echo "🔪 Killing hanging process..."
                kill -9 $pid
                return 1
            fi
        fi
        
        sleep 5
    done
    
    echo "✅ $description completed normally"
    return 0
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🌐 NETWORK SAFETY - Handle Network Issues
# ═══════════════════════════════════════════════════════════════════════════════

# Check network connectivity before operations
function check_network() {
    echo "🌐 Checking network connectivity..."
    
    if ! ping -c 1 google.com >/dev/null 2>&1; then
        echo "❌ No internet connection detected"
        echo "⚠️  Some operations may fail or hang"
        return 1
    fi
    
    echo "✅ Network connectivity confirmed"
    return 0
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🚀 VITEPRESS SPECIFIC SAFETY
# ═══════════════════════════════════════════════════════════════════════════════

# Safe VitePress startup
function safe_vitepress_start() {
    local directory=${1:-"packages/docs"}
    local base_port=${2:-5173}
    
    echo "📚 Starting VitePress safely in $directory..."
    
    # Navigate to directory
    if [ ! -d "$directory" ]; then
        echo "❌ Directory $directory does not exist"
        return 1
    fi
    
    cd "$directory"
    
    # Check if package.json exists
    if [ ! -f "package.json" ]; then
        echo "❌ No package.json found in $directory"
        return 1
    fi
    
    # Find available port
    local available_port=$(find_available_port $base_port)
    echo "🔌 Using port: $available_port"
    
    # Start VitePress with port specification
    safe_server_start "pnpm dev --port $available_port" "$available_port" 30 "VitePress"
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🎯 MAIN SAFETY COMMANDS
# ═══════════════════════════════════════════════════════════════════════════════

# Main safety check
function run_safety_check() {
    echo "🔍 Running comprehensive safety check..."
    
    check_network
    cleanup_ports
    
    echo "✅ Safety check complete"
}

# Emergency cleanup
function emergency_cleanup() {
    echo "🚨 Emergency cleanup initiated..."
    
    # Kill common development processes
    pkill -f "vitepress" || true
    pkill -f "nuxt" || true
    pkill -f "vue" || true
    pkill -f "node.*dev" || true
    
    # Clean ports
    cleanup_ports
    
    # Clear any hanging package manager processes
    pkill -f "pnpm" || true
    pkill -f "npm" || true
    
    echo "✅ Emergency cleanup complete"
}

# ═══════════════════════════════════════════════════════════════════════════════
# 🚀 CLI INTERFACE
# ═══════════════════════════════════════════════════════════════════════════════

case "$1" in
    "check")
        run_safety_check
        ;;
    "cleanup")
        emergency_cleanup
        ;;
    "vitepress")
        safe_vitepress_start "$2" "$3"
        ;;
    "install")
        safe_pnpm_install "$2" "$3"
        ;;
    "ports")
        cleanup_ports
        ;;
    *)
        echo "🛡️ Terminal Safety System"
        echo ""
        echo "Usage: $0 {check|cleanup|vitepress|install|ports}"
        echo ""
        echo "Commands:"
        echo "  check               - Run comprehensive safety check"
        echo "  cleanup             - Emergency cleanup of all processes"
        echo "  vitepress [dir] [port] - Safely start VitePress"
        echo "  install [package] [timeout] - Safely install package"
        echo "  ports               - Clean up port conflicts"
        echo ""
        echo "Examples:"
        echo "  $0 check"
        echo "  $0 vitepress packages/docs 5173"
        echo "  $0 install 'vitepress@1.6.4' 300"
        echo "  $0 cleanup"
        ;;
esac
