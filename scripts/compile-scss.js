const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const globalsCssPath = path.join(projectRoot, "app", "globals.css");
const scssDir = path.join(projectRoot, "scss");

function buildCss() {
  try {
    execSync("npx sass scss/globals.scss app/globals.css --no-source-map", {
      cwd: projectRoot,
      stdio: "pipe",
    });
    if (fs.existsSync(globalsCssPath)) {
      let content = fs.readFileSync(globalsCssPath, "utf8");
      content = content
        .replace(/@charset "UTF-8";?/g, "")
        .replace(/@import url\("tailwindcss"\);?/g, "")
        .trim();
      fs.writeFileSync(globalsCssPath, `@import "tailwindcss";\n${content}\n`);
    }
  } catch (err) {
    console.error("SCSS compilation failed:", err.message || err);
  }
}

const isWatch = process.argv.includes("--watch");

buildCss();

if (isWatch) {
  console.log("Watching scss/ directory for changes...");
  let debounceTimeout = null;
  fs.watch(scssDir, { recursive: true }, (eventType, filename) => {
    if (filename && filename.endsWith(".scss")) {
      if (debounceTimeout) clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(() => {
        console.log(`[SCSS] Recompiling due to change in ${filename}...`);
        buildCss();
      }, 100);
    }
  });
}
