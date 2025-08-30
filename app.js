const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send(`
    <h1>Hello World! V2</h1>
    <p>Welcome to my Express app. esto es un cambio</p>
    `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});