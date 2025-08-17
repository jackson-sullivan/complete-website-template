#!/bin/bash
# packages/app/scripts/quality-check.sh

echo "🔍 Running quality checks..."

# Lint code
echo "📝 Linting code..."
npm run lint

# Type check
echo "🔧 Type checking..."
npm run type-check

# Run tests
echo "🧪 Running tests..."
npm run test

# Check formatting
echo "🎨 Checking formatting..."
npm run format:check

echo "✅ Quality checks complete!"
