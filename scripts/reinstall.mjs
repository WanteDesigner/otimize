import { execSync } from 'child_process';

console.log('Running npm install to regenerate package-lock.json...');
execSync('cd /vercel/share/v0-project && npm install --legacy-peer-deps', { stdio: 'inherit' });
console.log('Done! package-lock.json has been regenerated.');
