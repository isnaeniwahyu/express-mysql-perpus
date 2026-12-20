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
    // check jika error
    if(err) {
      console.error(err)      
    }

    res.send(result);
  })
  console.log("Mengambil semua data buku!");
})

// find, return data penulis, dan judul buku dengan mencari ID
app.get('/find', (req, res) => {
  // case jika tanpa memasukkan parameter  
  
  // anti-SQL Injection
  const id = req.query.id;
  const sql = `SELECT penulis, judul FROM buku WHERE id = ?`;  
  
  // query
  db.query(sql, [id], (err, result) => {    
    // check jika error
    if(err) {
      console.error(err)
      return;
    } else if (id ===  undefined) {      
      response(404, 'NO DATA', 'HARUS KIRIM DENGAN PARAMETER, E.G: id', res);        
    } else {
      response(200, result, `DATA DARI ID ${req.query.id}`, res);
      console.log('MENCARI DATA DARI ID', req.query.id);
    }
  })
})

// cari, return total buku dengan kategori tertentu memakai array []
app.get('/cari', (req, res) => {    
  // anti-SQL Injection
  const sql = `SELECT judul FROM buku WHERE kategori = ?`;
  const kategori = req.query.kategori;  
    
  // query
  db.query(sql, [kategori], (err, result) => {
    // catch error
    if (err) {
      console.error(err);
      return;
    }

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