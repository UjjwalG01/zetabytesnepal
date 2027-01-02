const fs = require("fs");
const path = require("path");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const ROUTES_DIR = path.join(PROJECT_ROOT, "src", "routes");

function scanRoutes() {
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

  const allFiles = walkDir(ROUTES_DIR);
  const issues = [];

  for (const { file, content } of allFiles) {
    // Check for NPR currency formatting
    const hasNPR = content.includes("Rs.") || content.includes("NPR");
    if (!hasNPR && content.includes("price")) {
      issues.push({
        file,
        issue:
          "Price mentioned but no NPR (Rs.) formatting found - ensure Nepali currency formatting",
        severity: "info",
      });
    }

    // Check for date format (BS/AD reference)
    const hasDateFormat = content.includes("BS") || content.includes("AD");
    if (!hasDateFormat && content.includes("date")) {
      issues.push({
        file,
        issue: "Date mentioned but no BS/AD format toggle - add Nepali date format consistency",
        severity: "info",
      });
    }

    // Check for Nepali context terms
    const nepaliTerms = ["Kathmandu", "Nepal", "eSewa", "Khalti", "IRD"];
    const foundTerms = nepaliTerms.filter((term) => content.includes(term));
    if (foundTerms.length < 2) {
      issues.push({
        file,
        issue: `Limited Nepali business context - expected terms like Kathmandu, Nepal, eSewa, Khalti, or IRD. Found: ${foundTerms.join(", ")}`,
        severity: "info",
      });
    }
  }

  return issues;
}

module.exports = { scanRoutes };
