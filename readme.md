# Broadcast Server

A CLI-based WebSocket broadcast server built with Node.js, Express, and the ws library taken from [roadmap.sh](https://roadmap.sh/projects/broadcast-server)

## Features

- Start the WebSocket server using a CLI command.
- Connect to the server as a client using a CLI command.
- Broadcast messages to all connected clients.
- Support multiple simultaneous client connections.
- Track connected clients and remove disconnected clients.
- Handle WebSocket and HTTP server errors.
- Graceful server shutdown 

## Installation

Clone the repository:

```bash
git clone https://github.com/Maaz-Md/broadcast-server.git
```

Navigate to the project directory:

```bash
cd broadcast-server
```

Install dependencies:

```bash
npm install
```

Link the package locally to make the CLI command available:

```bash
npm link
```

## Usage

The application provides two CLI commands.

### 1. Start the server

```bash
broadcast-server start
```

The server starts listening for HTTP and WebSocket connections on port `3000`.

### 2. Connect as a client

Open another terminal and run:

```bash
broadcast-server connect
```

The client connects to the WebSocket server and allows you to send messages through the terminal.

## Testing Multiple Clients

1. Start the server using `broadcast-server start`.
2. Open multiple terminal windows.
3. Run `broadcast-server connect` in each terminal.
4. Type a message in any connected client and press Enter.
5. The server broadcasts that message to all connected clients, including the sender.

To stop the server, press `Ctrl + C`. The server gracefully closes its connected clients and shuts down.