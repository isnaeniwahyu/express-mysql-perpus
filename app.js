// setup
const express = require('express');
const app = express();
const port = 7000;

app.get("/", (req, res) => {
  res.send('Endpoint Utama');
  console.log('Mengakses endpoint utama...');
})

app.listen(port, () => {
  console.log(`Listening to port ${port}`);
})