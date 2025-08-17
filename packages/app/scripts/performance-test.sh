#!/bin/bash
# packages/app/scripts/performance-test.sh

echo "⚡ Running performance tests..."

# Bundle analysis
echo "📊 Analyzing bundle size..."
npm run analyze

# Lighthouse testing
echo "🔍 Running Lighthouse audit..."
npm run lighthouse

# Performance monitoring
echo "📈 Checking performance metrics..."
npm run performance:check

echo "✨ Performance tests complete!"
