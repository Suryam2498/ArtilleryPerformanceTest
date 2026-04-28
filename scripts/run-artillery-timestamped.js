const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const reportsDir = path.join(rootDir, 'reports');
const scenarioFile = path.join(rootDir, 'artillery_registration_loadtest.yml');
const artilleryCmd = process.env.ARTILLERY_CMD || 'D:\\npm-global\\artillery.cmd';

fs.mkdirSync(reportsDir, { recursive: true });

const now = new Date();
const pad = (n) => String(n).padStart(2, '0');
const timestamp = [
  now.getFullYear(),
  pad(now.getMonth() + 1),
  pad(now.getDate()),
].join('') + '-' + [pad(now.getHours()), pad(now.getMinutes()), pad(now.getSeconds())].join('');

const jsonPath = path.join(reportsDir, `artillery-${timestamp}.json`);
const htmlPath = path.join(reportsDir, `artillery-${timestamp}.html`);

function runStep(args, stepName) {
  const result = spawnSync(artilleryCmd, args, {
    stdio: 'inherit',
    shell: true,
  });

  if (result.status !== 0) {
    console.error(`Step failed: ${stepName}`);
    process.exit(result.status || 1);
  }
}

runStep(['run', scenarioFile, '--output', jsonPath], 'artillery run');
runStep(['report', jsonPath, '--output', htmlPath], 'artillery report');

console.log('Timestamped reports generated:');
console.log(`JSON: ${jsonPath}`);
console.log(`HTML: ${htmlPath}`);
