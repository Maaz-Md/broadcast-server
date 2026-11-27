const http = require('http');
const app = require('./app');
const websocket = require('ws');

// Create HTTP server
const server = http.createServer(app);

// Attach WebSocket server to the same HTTP server
const wss = new websocket.Server({ server });

// set used to store clients
const clients = new Set();


wss.on( 'connection', (ws) => {
    console.log("new client connected");

    clients.add(ws);

    console.log('Connected clients:', clients.size);


    // handle when a message is sent from client 
    ws.on('message', (message) => {
        console.log('Received:', message.toString());

        for (const client of clients) {
            if (client.readyState === websocket.OPEN) {
                client.send(message.toString());
            }
        }
    });


    // handle when client closes a conneciton 
    ws.on('close', () => {
        clients.delete(ws); 

        console.log('Client disconnected');
        console.log('Connected clients:', clients.size);
    });


    // handle during errors 
    ws.on('error', (error) => {
        console.error('WebSocket error:', error.message);
    });
})

const PORT = 3000;

// listenes for error from http server
server.on('error', (error) => {
    console.error('HTTP server error:', error.message);
});


server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


// handles graceful shutdown
function shutDown() {
    console.log('Shutting down server...');

    // Close connected WebSocket clients
    for (const client of clients) {
        client.close(1001, 'Server shutting down');
    }

     // Close the WebSocket server
    wss.close(() => {
        // Close the HTTP server
        server.close(() => {
            console.log('Server shut down successfully');
        });
    });
}

process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);