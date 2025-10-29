const { spawn } = require('child_process');

console.log('⚡ Fast Start - Skipping MongoDB checks...');

// Kill processes quickly
require('child_process').exec('taskkill /F /IM node.exe', () => {
  setTimeout(() => {
    // Start with minimal checks
    const env = { ...process.env, SKIP_DB_CONNECT: 'true' };
    const child = spawn('npm', ['run', 'dev'], { stdio: 'inherit', shell: true, env });
    
    console.log('🚀 Starting in fast mode (30-45 seconds)...');
  }, 1000);
});