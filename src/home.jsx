import { motion } from 'framer-motion'
import { all } from './data'
const feat = ['margherita-pizza', 'butter-chicken', 'salmon-nigiri', 'beef-tacos', 'tiramisu', 'peking-duck'].map(id => all.find(d => d.id === id))
const pos = [[8, 14], [72, 8], [80, 52], [62, 76], [10, 62], [38, 4]]
export default function Home({ go, onPick }) {
  return (
    <section className="hero">
      {feat.map((d, i) => (
        <motion.img key={d.id} src={d.img} className="float" style={{ left: pos[i][0] + '%', top: pos[i][1] + '%' }}
          initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1, y: [0, -22, 0] }}
          transition={{ scale: { delay: .3 + i * .15 }, opacity: { delay: .3 + i * .15 }, y: { repeat: Infinity, duration: 5 + i, ease: 'easeInOut' } }}
          whileHover={{ scale: 1.15 }} onClick={() => onPick(d)} />))}
      <div className="herotxt">
        <motion.p initial={{ opacity: 0, letterSpacing: '1em' }} animate={{ opacity: 1, letterSpacing: '.4em' }} transition={{ duration: 1.4 }}>FINE DINING · EST. 2026</motion.p>
        <motion.h1 initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .3, duration: 1 }}>Flavorly</motion.h1>
        <motion.h4 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .9 }}>Seven cuisines. One unforgettable table.</motion.h4>
        <motion.div className="btns" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}>
          <button className="gold" onClick={() => go('menu')}>Explore Menu</button>
          <button className="ghost" onClick={() => go('veg')}>Vegetarian</button>
        </motion.div>
      </div>
      <div className="marquee"><div>{Array(4).fill('ITALIAN ✦ INDIAN ✦ CHINESE ✦ JAPANESE ✦ MEXICAN ✦ AMERICAN ✦ CONTINENTAL ✦ ').join('')}</div></div>
    </section>)
}
