const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting AI Interview Platform...\n');

// Kill any existing node processes
const killProcess = spawn('taskkill', ['/F', '/IM', 'node.exe'], { stdio: 'ignore' });
killProcess.on('close', () => {
  setTimeout(() => {
    // Start backend
    const backend = spawn('npm', ['run', 'dev'], {
      cwd: path.join(__dirname, 'server'),
      stdio: 'inherit',
      shell: true
    });

    // Start frontend after 3 seconds
    setTimeout(() => {
      const frontend = spawn('npm', ['start'], {
        cwd: path.join(__dirname, 'client'),
        stdio: 'inherit',
        shell: true
      });

      frontend.on('error', (err) => {
        console.error('Frontend error:', err);
      });
    }, 3000);

    backend.on('error', (err) => {
      console.error('Backend error:', err);
    });
  }, 1000);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down servers...');
  spawn('taskkill', ['/F', '/IM', 'node.exe'], { stdio: 'ignore' });
  process.exit(0);
});