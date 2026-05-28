const fs = require('fs');
const path = require('path');

const version = '0.1.0';
const platforms = [
  { os: 'darwin', cpu: 'arm64' },
  { os: 'darwin', cpu: 'x64' },
  { os: 'linux', cpu: 'x64' },
  { os: 'win32', cpu: 'x64' }
];

platforms.forEach(({ os, cpu }) => {
  const pkg = {
    name: `@dx-matrix/code-sage-${os}-${cpu}`,
    version,
    description: `code-sage binary for ${os} ${cpu}`,
    os: [os],
    cpu: [cpu],
    author: "",
    license: "MIT"
  };
  
  const dir = path.join(__dirname, '..', 'npm', `${os}-${cpu}`);
  fs.writeFileSync(
    path.join(dir, 'package.json'), 
    JSON.stringify(pkg, null, 2)
  );
  console.log(`Created ${dir}/package.json`);
});
