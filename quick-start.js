const { spawn } = require('child_process');
const { exec } = require('child_process');

console.log('🚀 Starting AI Interview Platform...\n');

// Kill existing Node processes
exec('taskkill /F /IM node.exe', (error) => {
  if (error && !error.message.includes('not found')) {
    console.log('⚠️  Warning: Could not kill existing processes');
  } else {
    console.log('✅ Cleaned up existing processes');
  }
  
  setTimeout(() => {
    // Start the application
    console.log('🔄 Starting application...\n');
    
    const child = spawn('npm', ['run', 'dev'], {
      stdio: 'inherit',
      shell: true,
      cwd: __dirname
    });
    
    child.on('error', (error) => {
      console.error('❌ Failed to start application:', error.message);
    });
    
    child.on('close', (code) => {
      console.log(`\n📋 Application exited with code ${code}`);
    });
    
  }, 2000);
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down...');
  process.exit(0);
});