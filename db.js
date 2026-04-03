const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "perpustakaan_db",
  password: "ryzac211",
  port: 5432,
});

module.exports = pool;
