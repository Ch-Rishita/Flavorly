import { motion } from 'framer-motion'
const stats = [['7', 'Global cuisines'], ['60+', 'Signature dishes'], ['12', 'Master chefs'], ['100%', 'Fresh daily']]
export default function About() {
  return (<section className="page about">
    <motion.h2 className="ptitle" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>About <b>Flavorly</b></motion.h2>
    <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>
      Flavorly began with a simple belief: a great meal is a journey. Our chefs travel the world through
      Italy, India, China, Japan, Mexico, America and the classic kitchens of Europe, bringing every
      cuisine to one beautifully set table. Every ingredient is sourced fresh, every plate is made to be shared.</motion.p>
    <div className="stats">{stats.map(([a, b], i) => (
      <motion.div key={b} initial={{ opacity: 0, scale: .6 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * .15 }}><h3>{a}</h3><p>{b}</p></motion.div>))}</div>
  </section>)
}
