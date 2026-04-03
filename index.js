const express = require('express');
const pool = require('./db');

const app = express();
const PORT = 5000;

app.use(express.json());

/* GET SEMUA BUKU */
app.get('/api/buku', async (req, res) => {
    const hasil = await pool.query('SELECT * FROM buku');
    res.json(hasil.rows);
});

/* GET BY ID */
app.get('/api/buku/:id', async (req, res) => {
    const { id } = req.params;
    const hasil = await pool.query(
        'SELECT * FROM buku WHERE id = $1',
        [id]
    );
    res.json(hasil.rows[0]);
});

/*  POST (TAMBAH) */
app.post('/api/buku', async (req, res) => {
    const { judul, penulis, tahun_terbit } = req.body;

    const hasil = await pool.query(
        'INSERT INTO buku (judul, penulis, tahun_terbit) VALUES ($1, $2, $3) RETURNING *',
        [judul, penulis, tahun_terbit]
    );

    res.json(hasil.rows[0]);
});

/* PUT (UPDATE)*/
app.put('/api/buku/:id', async (req, res) => {
    const { id } = req.params;
    const { judul, penulis, tahun_terbit } = req.body;

    const hasil = await pool.query(
        'UPDATE buku SET judul=$1, penulis=$2, tahun_terbit=$3 WHERE id=$4 RETURNING *',
        [judul, penulis, tahun_terbit, id]
    );

    res.json(hasil.rows[0]);
});

/* DELETE*/
app.delete('/api/buku/:id', async (req, res) => {
    const { id } = req.params;

    await pool.query('DELETE FROM buku WHERE id=$1', [id]);

    res.json({ pesan: 'Data buku berhasil dihapus' });
});

/* ====================== */
app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});pool.connect()
  .then(() => console.log('✅ Koneksi database BERHASIL'))
  .catch(err => console.error('❌ Koneksi database GAGAL:', err.message));