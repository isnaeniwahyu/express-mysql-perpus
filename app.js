// setup
const express = require('express');
const app = express();
const port = 7000;
// body parser
const bodyParser = require('body-parser');
app.use(bodyParser.json());
// db
const db = require('./conn')
// custom response
const response = require ('./response')

// setup home + postman
app.get("/", (req, res) => {
  res.send('Selamat datang di endpoint Utama');
  console.log('Mengakses endpoint utama...');  
})

// body parser + get parameter testing (req.query)
app.get('/parser', (req, res) => {
  res.send('Body Parser Testing (console.log)');
  console.log({urlParam: req.query});
});

// ambil semua data buku
app.get('/buku', (req, res) => {
  const sql = "SELECT * FROM buku";
  db.query(sql, (err, result) => {
    res.send(result);
  })
  console.log("Mengambil semua data buku!");
})

// find, return data penulis, dan judul buku dengan mencari ID
app.get('/find', (req, res) => {
  // case jika tanpa memasukkan parameter
  if (req.query.id === undefined) {
    response(404, 'NO DATA', 'HARUS KIRIM DENGAN PARAMETER, E.G: id', res);
  }
  const sql = `SELECT penulis, judul FROM buku WHERE id = ${req.query.id}`;
  
  // query
  db.query(sql, (err, result) => {    
    response(200, result, `DATA DARI ID ${req.query.id}`, res);
    console.log('MENCARI DATA DARI ID', req.query.id);
  })
})

// cari, return total buku dengan kategori tertentu memakai array []
app.get('/cari', (req, res) => {
  if (req.query.kategori === undefined)  {
    response(404, "undefined", 'TIDAK ADA KATEGORI YANG DIMASUKKAN', res);
  }
  const sql = `SELECT judul FROM buku WHERE kategori = '${req.query.kategori}'`;
  // query
  db.query(sql, (err, result) => {    
    const judul_buku = result.map(value => value.judul);
    if (judul_buku.length === 0) {
      response(404, judul_buku, `Tidak ada buku dengan kategori ${req.query.kategori}`, res);
    } else {
      response(200, judul_buku, `Buku-buku dengan kategori ${req.query.kategori}`, res);    
    }
  })
  console.log('Mengambil judul buku dengan kategori', req.query.kategori);  
})

app.listen(port, () => {
  console.log(`Listening to port ${port}`);
})