#!/bin/bash
# packages/app/scripts/quality-check.sh

echo "🔍 Running comprehensive quality checks..."

# Run linting
echo "📝 Running ESLint..."
pnpm run lint
if [ $? -ne 0 ]; then
    echo "❌ ESLint failed"
    exit 1
fi

# Run type checking
echo "🔧 Running TypeScript check..."
pnpm run type-check
if [ $? -ne 0 ]; then
    echo "❌ TypeScript check failed"
    exit 1
fi

# Run unit tests
echo "🧪 Running unit tests..."
pnpm run test:coverage
if [ $? -ne 0 ]; then
    echo "❌ Unit tests failed"
    exit 1
fi

# Check coverage thresholds
echo "📊 Checking coverage thresholds..."
COVERAGE=$(pnpm run test:coverage -- --reporter=text | grep -o "All files.*%" | grep -o "[0-9]*\.[0-9]*")
if (( $(echo "$COVERAGE < 95" | bc -l) )); then
    echo "❌ Coverage below 95%: $COVERAGE%"
    exit 1
fi

# Run E2E tests (if in CI)
if [ "$CI" = "true" ]; then
    echo "🌐 Running E2E tests..."
    pnpm run test:e2e
    if [ $? -ne 0 ]; then
        echo "❌ E2E tests failed"
        exit 1
    fi
fi

echo "✅ All quality checks passed!"
