import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pool, { initDB } from './db.js';

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// ─── Register member ──────────────────────────────────────────────────────────
app.post('/api/register', async (req, res) => {
  const {
    name, father_name, age, gender, mobile, email,
    address, village, taluk, district, occupation,
    education, marital_status, blood_group,
  } = req.body;

  if (!name?.trim() || !father_name?.trim() || !age || !gender || !mobile?.trim()) {
    return res.status(400).json({ error: 'ಅಗತ್ಯ ಮಾಹಿತಿಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO members
         (name, father_name, age, gender, mobile, email,
          address, village, taluk, district, occupation,
          education, marital_status, blood_group)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)
       RETURNING id, registered_at`,
      [
        name.trim(), father_name.trim(), parseInt(age), gender,
        mobile.trim(), email?.trim() || null, address?.trim() || null,
        village?.trim() || null, taluk?.trim() || null, district?.trim() || null,
        occupation?.trim() || null, education || null,
        marital_status || null, blood_group || null,
      ]
    );

    res.status(201).json({
      success: true,
      memberId:     result.rows[0].id,
      registeredAt: result.rows[0].registered_at,
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'ಈ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ' });
    }
    console.error(err);
    res.status(500).json({ error: 'ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' });
  }
});

// ─── Start ────────────────────────────────────────────────────────────────────
initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ DB init failed:', err.message);
    process.exit(1);
  });
