import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useImg } from './images'
function Pic({ d, ...p }) { return <motion.img src={useImg(d)} alt={d.name} {...p} /> }

export function Grid({ items, onPick, sel }) {
  const [f, setF] = useState('All')
  const cuisines = ['All', ...new Set(items.map(i => i.cuisine))]
  const list = items.filter(i => f === 'All' || i.cuisine === f)
  return (<>
    <div className="chips">{cuisines.map(c => (
      <button key={c} className={c === f ? 'on' : ''} onClick={() => setF(c)}>{c}</button>))}</div>
    <div className="grid">
      {list.map((d, i) => (
        <motion.div key={d.id} className="card" initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .03 }}
          whileHover={{ y: -10 }} onClick={() => onPick(d)}>
          <div className="imgwrap">
            {sel?.id !== d.id && <Pic d={d} layoutId={'i' + d.id} />}
          </div>
          <span className="tag"><i className={d.veg ? 'dot v' : 'dot n'} />{d.cuisine} · {d.course}</span>
          <h3>{d.name}</h3><p>{d.desc}</p>
          <small>Tap to explore ingredients →</small>
        </motion.div>))}
    </div></>)
}

export function Overlay({ d, close }) {
  const w = window.innerWidth, h = window.innerHeight
  const rx = Math.min(w * .36, 520), ry = Math.min(h * .36, 300)
  return (
    <motion.div className="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.h1 className="ovtitle" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: .13 }} transition={{ delay: .2, duration: .8 }}>{d.name}</motion.h1>
      <div className="ring" />
      <Pic d={d} layoutId={'i' + d.id} className="ovimg" transition={{ type: 'spring', stiffness: 80, damping: 16 }} />
      {d.ing.map((g, i) => {
        const a = (i / d.ing.length) * Math.PI * 2 - Math.PI / 2
        return (<motion.div key={g} className="ing" initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{ x: Math.cos(a) * rx, y: Math.sin(a) * ry, opacity: 1, scale: 1 }}
          transition={{ delay: .5 + i * .12, type: 'spring', stiffness: 90, damping: 12 }}>
          <span style={{ animationDelay: i * .4 + 's' }}>{g}</span></motion.div>)
      })}
      <motion.div className="ovinfo" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .9 }}>
        <em>{d.cuisine} · {d.course}</em><h2>{d.name}</h2><p>{d.desc}</p>
      </motion.div>
      <button className="x" onClick={close}>✕</button>
    </motion.div>)
}
