const { spawnSync } = require('child_process');

// On Windows, executables like `tsc` and `jest` are `.cmd` batch files and cannot be
// spawned directly — they require shell: true to resolve. On Unix, shell: true is
// unnecessary.
function spawnSyncWithAutoShell(command, args, options) {
  const result = spawnSync(command, args, { ...options, shell: process.platform === 'win32' });
  if (result.error) {
    console.error(
      `Couldn't start \`${command}\` (${result.error.message}). The module's dependencies are probably not installed. ` +
        `Run your package manager's install command in the module directory, then run this script again.`
    );
  }
  return result;
}

const fs = require('fs');
const path = require('path');

// tsc only emits JS/TS — copy static assets (images, fonts) referenced by
// require() in src/ over to build/ so the compiled output is self-contained.
function copyAssets(srcDir, outDir) {
  const extensions = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ttf', '.otf']);
  if (!fs.existsSync(srcDir)) return;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    if (entry.isDirectory()) {
      copyAssets(srcPath, path.join(outDir, entry.name));
    } else if (extensions.has(path.extname(entry.name).toLowerCase())) {
      fs.mkdirSync(outDir, { recursive: true });
      fs.copyFileSync(srcPath, path.join(outDir, entry.name));
    }
  }
}

module.exports = { spawnSyncWithAutoShell, copyAssets };
