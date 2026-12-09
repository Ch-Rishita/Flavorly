import { useEffect, useState } from 'react'
// Exact Wikipedia article for each dish, so every photo matches its dish.
const WIKI = {
'Margherita Pizza':'Pizza Margherita','Wild Mushroom Risotto':'Risotto','Bruschetta Pomodoro':'Bruschetta','Spinach Ricotta Ravioli':'Ravioli',
'Paneer Butter Masala':'Shahi paneer','Dal Makhani':'Dal makhani','Samosa Chaat':'Samosa','Hakka Noodles':'Chow mein','Crispy Spring Rolls':'Spring roll',
'Sichuan Chilli Tofu':'Mapo doufu','Avocado Maki':'California roll','Vegetable Tempura':'Tempura','Miso Ramen':'Ramen','Black Bean Burrito':'Burrito',
'Guacamole & Totopos':'Guacamole','Cheese Quesadilla':'Quesadilla','Truffle Mushroom Soup':'Cream of mushroom soup','Ratatouille':'Ratatouille',
'Truffle Mac & Cheese':'Macaroni and cheese','Gourmet Veggie Burger':'Veggie burger','Spaghetti Carbonara':'Carbonara','Pepperoni Pizza':'Pepperoni',
'Chicken Parmigiana':'Chicken parmesan','Butter Chicken':'Butter chicken','Lamb Rogan Josh':'Rogan josh','Chicken Biryani':'Biryani',
'Tandoori Chicken Tikka':'Chicken tikka','Kung Pao Chicken':'Kung Pao chicken','Peking Duck':'Peking duck','Prawn Har Gow':'Har gow',
'Salmon Nigiri':'Nigiri','Chicken Katsu Curry':'Katsu curry','Tonkotsu Ramen':'Tonkotsu ramen','Beef Tacos':'Taco','Chicken Fajitas':'Fajita',
'Herb-Crusted Grilled Salmon':'Salmon as food','Steak Frites':'Steak frites','Smoky BBQ Ribs':'Spare ribs','Classic Beef Burger':'Hamburger',
'Buffalo Wings':'Buffalo wing','Tiramisu':'Tiramisu','Molten Lava Cake':'Molten chocolate cake','Gulab Jamun':'Gulab jamun','Mochi Ice Cream':'Mochi',
'Churros con Chocolate':'Churro','New York Cheesecake':'New York-style cheesecake','Mango Lassi':'Lassi','Matcha Latte':'Matcha',
'Virgin Mojito':'Mojito','Masala Chai':'Masala chai','Hibiscus Agua Fresca':'Agua fresca','Espresso Tonic':'Espresso'
}
const API = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&'
const grab = (j) => Object.values(j?.query?.pages || {}).filter(p => p.thumbnail).sort((a, b) => (a.index || 0) - (b.index || 0))[0]?.thumbnail.source
const cache = JSON.parse(localStorage.getItem('fl_img') || '{}')
export const PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="#1c1612"/><text x="200" y="225" font-size="90" text-anchor="middle">🍽</text></svg>')
async function resolve(d) {
  if (cache[d.id]) return cache[d.id]
  let src
  try { src = grab(await (await fetch(API + 'titles=' + encodeURIComponent(WIKI[d.name] || d.name))).json()) } catch {}
  if (!src) try { src = grab(await (await fetch(API + 'generator=search&gsrlimit=5&gsrsearch=' + encodeURIComponent(d.name + ' food'))).json()) } catch {}
  if (src) { cache[d.id] = src; localStorage.setItem('fl_img', JSON.stringify(cache)) }
  return src
}
export function useImg(d) {
  const [s, set] = useState(cache[d.id] || '')
  useEffect(() => { let on = true; if (!s) resolve(d).then(x => on && x && set(x)); return () => { on = false } }, [d.id])
  return s || PH
}
