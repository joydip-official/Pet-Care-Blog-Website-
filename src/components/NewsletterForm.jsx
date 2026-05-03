import { useState } from 'react';

export default function NewsletterForm({ id = 'news-email', buttonLabel = 'Subscribe', className = 'news-form', successMsg = '✓ Done!' }) {
  const [value, setValue] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [busy, setBusy] = useState(false);
  const [label, setLabel] = useState(buttonLabel);

  const onSubmit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    if (!valid) { setInvalid(true); return; }
    setInvalid(false);
    setValue('');
    setBusy(true);
    setLabel(successMsg);
    setTimeout(() => { setBusy(false); setLabel(buttonLabel); }, 2200);
  };

  return (
    <form className={className} noValidate onSubmit={onSubmit}>
      <label htmlFor={id} className="visually-hidden">Email</label>
      <input
        id={id}
        type="email"
        placeholder="Enter your email"
        required
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-invalid={invalid || undefined}
        style={invalid ? { outline: '2px solid #ef4444' } : undefined}
      />
      <button type="submit" className="btn btn-primary" disabled={busy}>{label}</button>
    </form>
  );
}
