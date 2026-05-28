#!/usr/bin/env node

const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const platform = os.platform();
const arch = os.arch();

const packageName = `@dx-matrix/code-sage-${platform}-${arch}`;

let binaryPath;
try {
  // Resolve the package dynamically
  const pkgPath = require.resolve(`${packageName}/package.json`);
  const pkgDir = path.dirname(pkgPath);
  
  // The binary in the platform package will be named `code-sage` (or `code-sage.exe` on Windows)
  const binName = platform === 'win32' ? 'code-sage.exe' : 'code-sage';
  binaryPath = path.join(pkgDir, binName);
} catch (err) {
  console.error(`Error: Could not find the code-sage binary for your platform (${platform}-${arch}).`);
  console.error(`Make sure that the optional dependency ${packageName} installed successfully.`);
  process.exit(1);
}

// Spawn the binary, passing all arguments from the original process
const args = process.argv.slice(2);
const result = spawnSync(binaryPath, args, { stdio: 'inherit' });

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

process.exit(result.status);
