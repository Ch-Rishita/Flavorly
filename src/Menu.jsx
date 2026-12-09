import { useState } from 'react'
import { Grid } from './Dish'
import { all, desserts } from './data'
const tabs = { Drinks: 'Drink', Appetisers: 'Appetiser', 'Entrées': 'Entrée', Desserts: 'Dessert' }
export default function Menu({ onPick, sel, only }) {
  const [t, setT] = useState(only ? 'Desserts' : 'Entrées')
  const items = only ? desserts : all.filter(d => d.course === tabs[t])
  return (<section className="page"><h2 className="ptitle">{only ? 'Dessert' : 'The'} <b>Menu</b></h2>
    {!only && <div className="chips big">{Object.keys(tabs).map(k => <button key={k} className={k === t ? 'on' : ''} onClick={() => setT(k)}>{k}</button>)}</div>}
    <Grid key={t} items={items} onPick={onPick} sel={sel} /></section>)
}
