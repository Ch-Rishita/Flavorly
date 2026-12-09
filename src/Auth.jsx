import { useState } from 'react'
import { motion } from 'framer-motion'
export default function Auth({ mode, onDone, go }) {
  const [f, setF] = useState({ name: '', email: '', pass: '' }), [err, setErr] = useState('')
  const up = k => e => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem('fl_users') || '{}')
    if (mode === 'signup') {
      if (users[f.email]) return setErr('Account already exists.')
      users[f.email] = { name: f.name, pass: f.pass }; localStorage.setItem('fl_users', JSON.stringify(users)); onDone(f.name)
    } else {
      const u = users[f.email]
      if (!u || u.pass !== f.pass) return setErr('Wrong email or password.')
      onDone(u.name)
    }
  }
  return (<section className="page authwrap"><motion.form className="auth" onSubmit={submit} initial={{ opacity: 0, y: 60, rotateX: -20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}>
    <h2>{mode === 'signup' ? 'Create account' : 'Welcome back'}</h2>
    {mode === 'signup' && <input required placeholder="Full name" value={f.name} onChange={up('name')} />}
    <input required type="email" placeholder="Email" value={f.email} onChange={up('email')} />
    <input required type="password" placeholder="Password" minLength={4} value={f.pass} onChange={up('pass')} />
    {err && <p className="err">{err}</p>}
    <button className="gold">{mode === 'signup' ? 'Sign Up' : 'Log In'}</button>
    <small onClick={() => go(mode === 'signup' ? 'login' : 'signup')}>{mode === 'signup' ? 'Have an account? Log in' : 'New here? Sign up'}</small>
  </motion.form></section>)
}
