import { useState } from 'react'
import { Component } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './home'
import Veg from './Veg'
import Nonveg from './Nonveg'
import Menu from './Menu'
import About from './Aboutus'
import Auth from './Auth'
import { Overlay } from './Dish'
const links = [['home', 'Home'], ['menu', 'Menu'], ['veg', 'Veg'], ['nonveg', 'Non-Veg'], ['dessert', 'Desserts'], ['about', 'About Us']]
class Guard extends Component {
  state = { e: null }
  static getDerivedStateFromError(e) { return { e } }
  render() { return this.state.e ? <section className="page"><h2 className="ptitle">Something <b>broke</b></h2><p className="sub">{String(this.state.e)}</p></section> : this.props.children }
}
export default function App() {
  const [page, setPage] = useState('home'), [sel, setSel] = useState(null), [user, setUser] = useState(localStorage.getItem('fl_cur'))
  const go = p => { setPage(p); window.scrollTo(0, 0) }
  const done = n => { localStorage.setItem('fl_cur', n); setUser(n); go('home') }
  const out = () => { localStorage.removeItem('fl_cur'); setUser(null) }
  const common = { onPick: setSel, sel }
  const view = { home: <Home go={go} onPick={setSel} />, menu: <Menu {...common} />, veg: <Veg {...common} />, nonveg: <Nonveg {...common} />,
    dessert: <Menu {...common} only />, about: <About />, login: <Auth mode="login" onDone={done} go={go} />, signup: <Auth mode="signup" onDone={done} go={go} /> }[page]
  return (<>
    <nav><b className="logo" onClick={() => go('home')}>Flavorly</b>
      <div>{links.map(([k, l]) => <a key={k} className={page === k ? 'on' : ''} onClick={() => go(k)}>{l}</a>)}</div>
      <div>{user ? <><span className="hi">Hi, {user}</span><a onClick={out}>Logout</a></> : <><a onClick={() => go('login')}>Login</a><a className="pill" onClick={() => go('signup')}>Sign In</a></>}</div>
    </nav>
    <motion.main key={page} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}><Guard key={page}>{view}</Guard></motion.main>
    <footer>© 2026 Flavorly · Taste the world</footer>
    <AnimatePresence>{sel && <Overlay d={sel} close={() => setSel(null)} />}</AnimatePresence>
  </>)
}
