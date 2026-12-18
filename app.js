// setup
const express = require('express');
const app = express();
const port = 7000;
// body parser
const bodyParser = require('body-parser');
app.use(bodyParser.json());
// db
const db = require('./conn')

// setup home + postman
app.get("/", (req, res) => {
  res.send('Endpoint Utama');
  console.log('Mengakses endpoint utama...');  
})

// body parser + get parameter testing (req.query)
app.get('/parser', (req, res) => {
  res.send('Body Parser Testing (console.log)');
  console.log({urlParam: req.query});
})

app.listen(port, () => {
  console.log(`Listening to port ${port}`);
})