const express = require('express');

const hostname = '127.0.0.1';
const port = 3000;

const app = express();

// Root route handler - returns "Hello, World!" with newline (preserves original behavior)
app.get('/', (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.send('Hello, World!\n');
});

// New evening route handler - returns "Good evening"
app.get('/evening', (req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.send('Good evening');
});

app.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
