export default {
  // Vue files
  '*.vue': ['eslint --fix', 'prettier --write'],

  // TypeScript files
  '*.{ts,tsx}': ['eslint --fix', 'prettier --write'],

  // JavaScript files
  '*.{js,jsx}': ['eslint --fix', 'prettier --write'],

  // JSON files
  '*.json': ['prettier --write'],

  // CSS/SCSS files
  '*.{css,scss,sass}': ['prettier --write'],

  // Markdown files
  '*.md': ['prettier --write'],

  // HTML files
  '*.html': ['prettier --write']
}
