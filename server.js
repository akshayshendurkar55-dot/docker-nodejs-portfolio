const express = require("express");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Laxmikant Portfolio</title>
    </head>
    <body>
      <h1>Hello, I am Laxmikant Shendurkar 🚀</h1>
      <h2>Future Cloud & DevOps Engineer</h2>
      <p>This is my Node.js app running with Express.</p>
      <p>Dockerized successfully using Docker & Docker Compose ✅</p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});