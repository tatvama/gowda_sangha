// One-off verification script: read back members from the DB
import 'dotenv/config';
import pool from './db.js';

const { rows } = await pool.query(
  'SELECT id, name, father_name, age, gender, mobile, email, district, occupation, blood_group, registered_at FROM members ORDER BY id DESC LIMIT 5'
);
const count = await pool.query('SELECT COUNT(*)::int AS total FROM members');

console.log('Total members in DB:', count.rows[0].total);
console.log('Latest rows:');
console.table(rows);

await pool.end();
