import { Grid } from './Dish'
import { veg } from './data'
export default function Veg({ onPick, sel }) {
  return (<section className="page"><h2 className="ptitle">Vegetarian <b>Collection</b></h2><p className="sub">20 plant-led dishes from around the world.</p><Grid items={veg} onPick={onPick} sel={sel} /></section>)
}
