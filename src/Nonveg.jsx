import { Grid } from './Dish'
import { nonveg } from './data'
export default function Nonveg({ onPick, sel }) {
  return (<section className="page"><h2 className="ptitle">Non-Vegetarian <b>Collection</b></h2><p className="sub">20 signature dishes, fire-kissed and slow-cooked.</p><Grid items={nonveg} onPick={onPick} sel={sel} /></section>)
}
