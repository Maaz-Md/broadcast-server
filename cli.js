#!/usr/bin/env node

const command = process.argv[2];

switch (command) {
    case 'start':
        require('./src/server');
        break;
    
    case 'connect':
        require('./src/client');
        break;

    default:
        console.log('Usage:');
        console.log('  broadcast-server start');
        console.log('  broadcast-server connect');
        break;
}