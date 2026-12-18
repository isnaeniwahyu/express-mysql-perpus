// setup
const express = require('express');
const app = express();
const port = 7000;
// body parser
const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded());

const db = require('./conn')

// setup home + postman
app.get("/", (req, res) => {
  res.send('Endpoint Utama');
  console.log('Mengakses endpoint utama...');
})

app.listen(port, () => {
  console.log(`Listening to port ${port}`);
})