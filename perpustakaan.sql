CREATE TABLE buku (
    id SERIAL PRIMARY KEY,
    judul VARCHAR(150),
    penulis VARCHAR(100),
    tahun_terbit INT,
    dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);