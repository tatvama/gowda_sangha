import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'gowda_sangha',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || '',
  ssl:      process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

export async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS members (
      id             SERIAL PRIMARY KEY,
      name           VARCHAR(255) NOT NULL,
      father_name    VARCHAR(255) NOT NULL,
      age            INTEGER      NOT NULL CHECK (age >= 18 AND age <= 120),
      gender         VARCHAR(20)  NOT NULL,
      mobile         VARCHAR(15)  NOT NULL UNIQUE,
      email          VARCHAR(255),
      address        TEXT,
      village        VARCHAR(255),
      taluk          VARCHAR(255),
      district       VARCHAR(255),
      occupation     VARCHAR(255),
      education      VARCHAR(255),
      marital_status VARCHAR(50),
      blood_group    VARCHAR(10),
      registered_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
    );
  `);
  console.log('✅ Database table ready');
}

export default pool;
