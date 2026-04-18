require('dotenv').config()
const express = require('express');
const app = express();
const port = 8080;

// Define a route for GET requests to the root URL
app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

// Start the server
app.listen(process.env.PORT, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
