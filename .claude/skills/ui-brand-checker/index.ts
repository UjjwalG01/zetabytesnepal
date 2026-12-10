// UI Brand Checker for Zean Site
// Audits components for generic AI design tropes and validates color palette adherence

const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const COMPONENTS_DIR = path.join(PROJECT_ROOT, "src", "components");

function scanComponents() {
  const walkDir = (dir) => {
    const results = [];
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);

      if (entry.isDirectory()) {
        results.push(...walkDir(fullPath));
      } else if (entry.name.endsWith(".tsx")) {
        const content = fs.readFileSync(fullPath, "utf-8");
        results.push({ file: fullPath, content });
      }
    }

    return results;
  };

  const issues = [];
  const allFiles = walkDir(COMPONENTS_DIR);

  for (const { file, content } of allFiles) {
    // Check for default Inter/font-family usage
    if (content.includes("\\'Inter\\'") || content.includes("\\\"Inter\\\"")) {
      issues.push({
        file,
        issue: "Using default Inter font - use Bricolage Grotesque or Plus Jakarta Sans instead",
        severity: "warning",
      });
    }

    // Check for generic purple/indigo gradients
    if (content.includes("bg-gradient-to") || content.includes("from-indigo-500")) {
      issues.push({
        file,
        issue: "Using generic AI design trope: purple/indigo gradient",
        severity: "warning",
      });
    }

    // Check for arbitrary color classes
    if (content.includes("bg-[#") || content.includes("bg-gradient(")) {
      issues.push({
        file,
        issue: "Using arbitrary colors instead of design tokens from src/styles.css",
        severity: "info",
      });
    }

    // Check for gradient-to-indigo or similar default gradients
    if (/from-(purple|indigo)-500/.test(content) || /to-(purple|indigo)-500/.test(content)) {
      issues.push({
        file,
        issue: "Using default purple/indigo gradient - use brand blue #3b82f6 instead",
        severity: "warning",
      });
    }
  }

  return issues;
}

module.exports = { scanComponents };
