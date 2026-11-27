const webSocket = require('ws');
const readLine = require('readline');

const socket = new webSocket('ws://localhost:3000');

// for reading user input from terminal
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

// runs when connection gets established 
socket.on('open', ()=> {
    console.log('Connected to broadcast server');
    console.log('Type a message and press Enter to send it');

    rl.on('line', (message) => {
        if (socket.readyState === webSocket.OPEN) {
            socket.send(message);
        }
    });
})

// runs during broadcasting
socket.on('message', (message) => {
    console.log('\nBroadcast received:', message.toString());
    console.log('\nType a message and press Enter to send it');
});

//runs when client closes connection
socket.on('close', () => {
    console.log('Disconnected from server');
    rl.close();
});


socket.on('error', (error) => {
    console.error('WebSocket error:', error.message);
})