#!/bin/bash
# packages/app/scripts/dev-setup.sh

echo "🚀 Setting up development environment..."

# Check prerequisites
echo "📋 Checking prerequisites..."
./scripts/check-prerequisites.sh

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install

# Setup git hooks
echo "🔧 Setting up git hooks..."
npx husky install

# Run initial quality check
echo "✅ Running initial quality check..."
npm run quality-check

echo "🎉 Development environment setup complete!"
