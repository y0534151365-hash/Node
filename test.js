const express = require('express');
const app = express();

app.get('/', (req, res) => {
  console.log('Request received!');
  res.send('Hello World!');
});

app.listen(3000, () => {
  console.log('Test server running on port 3000');
});

setInterval(() => {
  console.log('Still running...');
}, 5000);