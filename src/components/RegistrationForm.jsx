import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';

const INITIAL = {
  name: '', father_name: '', age: '', gender: '',
  mobile: '', email: '', address: '', village: '',
  taluk: '', district: '', occupation: '',
  education: '', marital_status: '', blood_group: '',
};

const GENDER_OPTIONS       = ['ಪುರುಷ', 'ಮಹಿಳೆ', 'ಇತರ'];
const MARITAL_OPTIONS      = ['ಅವಿವಾಹಿತ', 'ವಿವಾಹಿತ', 'ವಿಧವೆ / ವಿಧುರ', 'ವಿಚ್ಛೇದಿತ'];
const BLOOD_OPTIONS        = ['A+', 'A−', 'B+', 'B−', 'AB+', 'AB−', 'O+', 'O−'];
const EDUCATION_OPTIONS    = ['SSLC', 'PUC / 12ನೇ', 'ಪದವಿ (Degree)', 'ಸ್ನಾತಕೋತ್ತರ', 'ಡಿಪ್ಲೋಮಾ', 'ಐಟಿಐ', 'ಇತರ'];

function validate(form) {
  const e = {};
  if (!form.name.trim())        e.name        = 'ಹೆಸರು ಅಗತ್ಯ';
  if (!form.father_name.trim()) e.father_name = 'ತಂದೆಯ ಹೆಸರು ಅಗತ್ಯ';
  const age = parseInt(form.age);
  if (!form.age || isNaN(age) || age < 18 || age > 120) e.age = '೧೮–೧೨೦ ವಯಸ್ಸು ನಮೂದಿಸಿ';
  if (!form.gender)             e.gender      = 'ಲಿಂಗ ಆಯ್ಕೆ ಮಾಡಿ';
  if (!form.mobile.match(/^[6-9]\d{9}$/)) e.mobile = 'ಮಾನ್ಯ ೧೦-ಅಂಕಿ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ';
  if (form.email && !form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
    e.email = 'ಮಾನ್ಯ ಇಮೇಲ್ ನಮೂದಿಸಿ';
  return e;
}

// Reusable field components
const Field = ({ label, error, children }) => (
  <div className="flex flex-col gap-1">
    <label className="font-kannada text-sangha-cream/75 text-sm font-medium">{label}</label>
    {children}
    {error && (
      <span className="font-kannada text-red-400 text-xs flex items-center gap-1">
        <AlertCircle size={12} /> {error}
      </span>
    )}
  </div>
);

const inputCls = (hasError) =>
  `font-kannada w-full bg-white/8 border ${
    hasError ? 'border-red-400/60' : 'border-white/15'
  } rounded-xl px-4 py-3 text-sangha-cream placeholder-white/25 text-base focus:outline-none focus:border-sangha-gold/60 focus:bg-white/12 transition-all`;

const selectCls = (hasError) =>
  `font-kannada w-full bg-[#2D1509] border ${
    hasError ? 'border-red-400/60' : 'border-white/15'
  } rounded-xl px-4 py-3 text-sangha-cream text-base focus:outline-none focus:border-sangha-gold/60 transition-all appearance-none cursor-pointer`;

const RegistrationForm = () => {
  const [form,   setForm]   = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [msg,    setMsg]    = useState('');

  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.07 });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    try {
      const res  = await fetch('/api/register', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ ...form, age: parseInt(form.age) }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMsg(`ನಿಮ್ಮ ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿ ಸಂಪನ್ನಗೊಂಡಿದೆ! ಸದಸ್ಯ ಸಂಖ್ಯೆ: #${data.memberId}`);
        setForm(INITIAL);
      } else {
        setStatus('error');
        setMsg(data.error || 'ನೋಂದಣಿ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
      }
    } catch {
      setStatus('error');
      setMsg('ಸರ್ವರ್‌ಗೆ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.');
    }
  };

  return (
    <section
      id="registration"
      className="py-28 relative overflow-hidden"
      style={{ background: 'linear-gradient(140deg, #180704 0%, #2D1509 60%, #3A1A0D 100%)' }}
    >
      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-100 bg-diamond-pattern"
        style={{ backgroundSize: '44px 44px' }}
      />
      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-sangha-maroon/20 rounded-full blur-[120px] pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-6 lg:px-14">

        {/* ── Heading ── */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <span className="font-kannada text-sangha-gold text-xs tracking-[0.35em] uppercase font-semibold">
            ಸೇರಿಕೊಳ್ಳಿ
          </span>
          <h2 className="font-kannada text-4xl md:text-5xl font-bold text-sangha-cream mt-3 mb-4">
            ಸದಸ್ಯತ್ವ ನೋಂದಣಿ
          </h2>
          <div className="ornament-divider before:bg-sangha-gold/30 after:bg-sangha-gold/30">
            <div className="w-2.5 h-2.5 rotate-45 bg-sangha-gold" />
          </div>
          <p className="font-kannada text-sangha-cream/50 text-base mt-5">
            ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಮಾಹಿತಿಯನ್ನು ಭರ್ತಿ ಮಾಡಿ
          </p>
        </motion.div>

        {/* ── Glass card ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          style={{ background: 'rgba(45, 21, 9, 0.55)', backdropFilter: 'blur(20px)' }}
        >
          {/* Top ribbon */}
          <div className="h-[3px] bg-gradient-to-r from-transparent via-sangha-gold to-transparent" />

          <form onSubmit={handleSubmit} noValidate className="p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-5">

              {/* ಹೆಸರು */}
              <Field label="ಹೆಸರು *" error={errors.name}>
                <input name="name" value={form.name} onChange={onChange}
                  placeholder="ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು" className={inputCls(errors.name)} />
              </Field>

              {/* ತಂದೆಯ ಹೆಸರು */}
              <Field label="ತಂದೆಯ ಹೆಸರು *" error={errors.father_name}>
                <input name="father_name" value={form.father_name} onChange={onChange}
                  placeholder="ತಂದೆಯ ಹೆಸರು" className={inputCls(errors.father_name)} />
              </Field>

              {/* ವಯಸ್ಸು */}
              <Field label="ವಯಸ್ಸು *" error={errors.age}>
                <input name="age" type="number" min="18" max="120" value={form.age} onChange={onChange}
                  placeholder="ನಿಮ್ಮ ವಯಸ್ಸು" className={inputCls(errors.age)} />
              </Field>

              {/* ಲಿಂಗ */}
              <Field label="ಲಿಂಗ *" error={errors.gender}>
                <select name="gender" value={form.gender} onChange={onChange} className={selectCls(errors.gender)}>
                  <option value="">ಆಯ್ಕೆ ಮಾಡಿ</option>
                  {GENDER_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>

              {/* ಮೊಬೈಲ್ */}
              <Field label="ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *" error={errors.mobile}>
                <input name="mobile" type="tel" value={form.mobile} onChange={onChange}
                  placeholder="೧೦ ಅಂಕಿ ಸಂಖ್ಯೆ" maxLength={10} className={inputCls(errors.mobile)} />
              </Field>

              {/* ಇಮೇಲ್ */}
              <Field label="ಇಮೇಲ್" error={errors.email}>
                <input name="email" type="email" value={form.email} onChange={onChange}
                  placeholder="example@email.com" className={inputCls(errors.email)} />
              </Field>

              {/* ವಿಳಾಸ - full width */}
              <div className="md:col-span-2">
                <Field label="ವಿಳಾಸ" error={errors.address}>
                  <textarea name="address" value={form.address} onChange={onChange}
                    placeholder="ಮನೆ ನಂ., ಬೀದಿ, ಏರಿಯಾ"
                    rows={2}
                    className={`${inputCls(errors.address)} resize-none`} />
                </Field>
              </div>

              {/* ಗ್ರಾಮ */}
              <Field label="ಗ್ರಾಮ" error={errors.village}>
                <input name="village" value={form.village} onChange={onChange}
                  placeholder="ಗ್ರಾಮದ ಹೆಸರು" className={inputCls(errors.village)} />
              </Field>

              {/* ತಾಲೂಕು */}
              <Field label="ತಾಲೂಕು" error={errors.taluk}>
                <input name="taluk" value={form.taluk} onChange={onChange}
                  placeholder="ತಾಲೂಕು" className={inputCls(errors.taluk)} />
              </Field>

              {/* ಜಿಲ್ಲೆ */}
              <Field label="ಜಿಲ್ಲೆ" error={errors.district}>
                <input name="district" value={form.district} onChange={onChange}
                  placeholder="ಜಿಲ್ಲೆ" className={inputCls(errors.district)} />
              </Field>

              {/* ಉದ್ಯೋಗ */}
              <Field label="ಉದ್ಯೋಗ" error={errors.occupation}>
                <input name="occupation" value={form.occupation} onChange={onChange}
                  placeholder="ನಿಮ್ಮ ಉದ್ಯೋಗ / ವೃತ್ತಿ" className={inputCls(errors.occupation)} />
              </Field>

              {/* ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ */}
              <Field label="ಶೈಕ್ಷಣಿಕ ಅರ್ಹತೆ" error={errors.education}>
                <select name="education" value={form.education} onChange={onChange} className={selectCls(errors.education)}>
                  <option value="">ಆಯ್ಕೆ ಮಾಡಿ</option>
                  {EDUCATION_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>

              {/* ವಿವಾಹ ಸ್ಥಿತಿ */}
              <Field label="ವಿವಾಹ ಸ್ಥಿತಿ" error={errors.marital_status}>
                <select name="marital_status" value={form.marital_status} onChange={onChange} className={selectCls(errors.marital_status)}>
                  <option value="">ಆಯ್ಕೆ ಮಾಡಿ</option>
                  {MARITAL_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>

              {/* ರಕ್ತ ಗುಂಪು */}
              <Field label="ರಕ್ತ ಗುಂಪು" error={errors.blood_group}>
                <select name="blood_group" value={form.blood_group} onChange={onChange} className={selectCls(errors.blood_group)}>
                  <option value="">ಆಯ್ಕೆ ಮಾಡಿ</option>
                  {BLOOD_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </Field>
            </div>

            {/* ── Status message ── */}
            <AnimatePresence>
              {status !== 'idle' && status !== 'loading' && (
                <motion.div
                  className={`mt-6 rounded-xl px-5 py-4 flex items-start gap-3 text-sm font-kannada ${
                    status === 'success'
                      ? 'bg-green-500/12 border border-green-500/30 text-green-300'
                      : 'bg-red-500/12 border border-red-500/30 text-red-300'
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {status === 'success'
                    ? <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    : <AlertCircle  size={18} className="shrink-0 mt-0.5" />
                  }
                  <span>{msg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── Submit ── */}
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              className="mt-8 w-full font-kannada flex items-center justify-center gap-3 bg-sangha-gold hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-sangha-dark font-bold py-4 rounded-full text-lg shadow-gold transition-colors"
              whileHover={status !== 'loading' ? { scale: 1.02, y: -2 } : {}}
              whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
            >
              {status === 'loading'
                ? <><Loader2 size={20} className="animate-spin" /> ಸಂಸ್ಕರಿಸಲಾಗುತ್ತಿದೆ…</>
                : <><Send size={18} /> ನೋಂದಣಿ ಸಲ್ಲಿಸಿ</>
              }
            </motion.button>

            <p className="font-kannada text-white/30 text-xs text-center mt-4">
              * ಗುರುತಿಸಲಾದ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯ
            </p>
          </form>

          {/* Bottom ribbon */}
          <div className="h-[3px] bg-gradient-to-r from-transparent via-sangha-gold to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default RegistrationForm;
