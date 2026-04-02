const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Placement Tracker Application...\n');

// Function to execute commands
function runCommand(command, description) {
  return new Promise((resolve, reject) => {
    console.log(`📦 ${description}...`);
    exec(command, { cwd: process.cwd() }, (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Error: ${error.message}`);
        reject(error);
      } else {
        console.log(`✅ ${description} completed`);
        resolve(stdout);
      }
    });
  });
}

async function setup() {
  try {
    // Install root dependencies
    await runCommand('npm install', 'Installing root dependencies');
    
    // Install client dependencies
    await runCommand('cd client && npm install', 'Installing client dependencies');
    
    console.log('\n🎉 Setup completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Make sure MongoDB is running on localhost:27017');
    console.log('2. Start the application with: npm run dev');
    console.log('3. Open http://localhost:3000 in your browser');
    console.log('\n🔧 Available commands:');
    console.log('- npm run dev     (Start both frontend and backend)');
    console.log('- npm run server  (Start backend only)');
    console.log('- npm run client  (Start frontend only)');
    console.log('- npm test        (Test API endpoints)');
    
  } catch (error) {
    console.error('\n❌ Setup failed. Please check the error messages above.');
    console.log('💡 Manual setup:');
    console.log('1. npm install');
    console.log('2. cd client && npm install');
    console.log('3. cd ..');
  }
}

setup();
