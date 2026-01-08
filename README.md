# hao-backprop-test

A simple HTTP server built with Express.js framework for Node.js. This project demonstrates basic Express.js routing with two endpoints.

## Installation

Install the project dependencies using npm:

```bash
npm install
```

## Usage

Start the server with the following command:

```bash
npm start
```

## Server Information

The server runs at: **http://127.0.0.1:3000/**

Once started, you will see the following message in the console:
```
Server running at http://127.0.0.1:3000/
```

## Endpoints

### GET /

Returns a greeting message.

**Response:**
```
Hello, World!
```

**Example:**
```bash
curl http://127.0.0.1:3000/
```

### GET /evening

Returns an evening greeting message.

**Response:**
```
Good evening
```

**Example:**
```bash
curl http://127.0.0.1:3000/evening
```

## Technical Details

- **Framework:** Express.js 5.x
- **Runtime:** Node.js 18+
- **Port:** 3000
- **Host:** 127.0.0.1 (localhost)
