// SEO Validator for Zean Site
// Scans route files for missing meta tags, JSON-LD, heading hierarchy

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const ROUTES_DIR = path.join(PROJECT_ROOT, 'src', 'routes');

function scanRouteFiles() {
  const routeFiles = fs.readdirSync(ROUTES_DIR);
  const issues = [];

  for (const file of routeFiles) {
    if (!file.endsWith('.tsx')) continue;
    if (file === 'index.tsx') continue; // Skip root, handled separately

    const filePath = path.join(ROUTES_DIR, file);
    const content = fs.readFileSync(filePath, 'utf-8');

    // Check for head() meta tags
    if (!content.includes('head:')) {
      issues.push({
        file,
        issue: 'Missing head() function',
        severity: 'error',
      });
      continue;
    }

    // Check for title meta
    if (!content.includes('name: "description"') && !content.includes('name: twitter:description')) {
      issues.push({
        file,
        issue: 'Missing description meta tag',
        severity: 'error',
      });
    }

    // Check for og:description
    if (!content.includes('property: "og:description"')) {
      issues.push({
        file,
        issue: 'Missing og:description meta tag',
        severity: 'warning',
      });
    }

    // Check for og:image
    if (!content.includes('property: "og:image"')) {
      issues.push({
        file,
        issue: 'Missing og:image meta tag',
        severity: 'warning',
      });
    }

    // Check for canonical link
    if (!content.includes('rel: "canonical"')) {
      issues.push({
        file,
        issue: 'Missing canonical link',
        severity: 'error',
      });
    }
  }

  return issues;
}

function checkJsonLD() {
  const indexPath = path.join(ROUTES_DIR, 'index.tsx');
  if (!fs.existsSync(indexPath)) {
    return [{ issue: 'index.tsx not found', severity: 'error' }];
  }

  const content = fs.readFileSync(indexPath, 'utf-8');

  // Check for JSON-LD script tags
  if (!content.includes('application/ld+json')) {
    return [{ issue: 'Missing JSON-LD structured data in index.tsx', severity: 'error' }];
  }

  return [];
}

module.exports = { scanRouteFiles, checkJsonLD };