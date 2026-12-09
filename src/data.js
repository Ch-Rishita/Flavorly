const P = (s, veg) => s.trim().split('\n').map(l => {
  const [name, cuisine, course, desc, ing, kw] = l.split('|')
  return { id: name.replace(/\W+/g, '-').toLowerCase(), name, cuisine, course, desc, veg, ing: ing.split(','), img: '' }
})
export const veg = P(`
Margherita Pizza|Italian|Entrée|Wood-fired crust, San Marzano tomato and fior di latte.|Tomato,Mozzarella,Basil,Olive oil,Dough|margherita,pizza
Wild Mushroom Risotto|Italian|Entrée|Creamy arborio finished with porcini and parmesan.|Arborio rice,Porcini,Parmesan,White wine,Thyme|mushroom,risotto
Bruschetta Pomodoro|Italian|Appetiser|Grilled sourdough, heirloom tomatoes and basil.|Sourdough,Tomato,Garlic,Basil,Balsamic|bruschetta
Spinach Ricotta Ravioli|Italian|Entrée|Handmade pasta pillows in brown butter and sage.|Pasta,Spinach,Ricotta,Butter,Sage|ravioli,pasta
Paneer Butter Masala|Indian|Entrée|Cottage cheese in a velvety tomato-butter gravy.|Paneer,Tomato,Butter,Cream,Kasuri methi|paneer,curry
Dal Makhani|Indian|Entrée|Black lentils slow-cooked overnight with cream.|Black lentils,Kidney beans,Butter,Cream,Spices|dal,lentil
Samosa Chaat|Indian|Appetiser|Crisp samosas with yoghurt, chutneys and pomegranate.|Samosa,Yoghurt,Tamarind,Mint,Pomegranate|samosa,chaat
Hakka Noodles|Chinese|Entrée|Wok-tossed noodles with crunchy vegetables and soy.|Noodles,Cabbage,Carrot,Soy sauce,Spring onion|noodles,wok
Crispy Spring Rolls|Chinese|Appetiser|Golden rolls filled with glass noodles and vegetables.|Rice paper,Glass noodles,Carrot,Cabbage,Sweet chilli|springrolls,chinese
Sichuan Chilli Tofu|Chinese|Entrée|Silken tofu in a fragrant, numbing chilli oil.|Tofu,Sichuan pepper,Chilli oil,Garlic,Ginger|tofu,sichuan
Avocado Maki|Japanese|Appetiser|Creamy avocado and cucumber rolled in seasoned rice.|Sushi rice,Avocado,Cucumber,Nori,Sesame|avocado,sushi
Vegetable Tempura|Japanese|Appetiser|Feather-light batter-fried seasonal vegetables.|Sweet potato,Zucchini,Batter,Tentsuyu,Daikon|tempura,vegetables
Miso Ramen|Japanese|Entrée|Rich miso broth with tofu, corn and shiitake.|Miso,Ramen noodles,Tofu,Corn,Shiitake|ramen,miso
Black Bean Burrito|Mexican|Entrée|Stuffed tortilla with spiced beans, rice and salsa.|Tortilla,Black beans,Rice,Salsa,Guacamole|burrito,mexican
Guacamole & Totopos|Mexican|Appetiser|Hand-mashed avocado with lime and warm corn chips.|Avocado,Lime,Coriander,Chilli,Corn chips|guacamole,nachos
Cheese Quesadilla|Mexican|Appetiser|Crisp tortilla with oaxaca cheese and charred peppers.|Tortilla,Oaxaca cheese,Peppers,Jalapeño,Crema|quesadilla
Truffle Mushroom Soup|Continental|Appetiser|Velvety cream of mushroom with white truffle oil.|Mushroom,Cream,Truffle oil,Leek,Chives|mushroom,soup
Ratatouille|Continental|Entrée|Provençal vegetables baked in a rich tomato confit.|Aubergine,Zucchini,Tomato,Pepper,Thyme|ratatouille
Truffle Mac & Cheese|American|Entrée|Three cheeses, crisp crumb and a hint of truffle.|Macaroni,Cheddar,Gruyère,Truffle,Breadcrumb|macaroni,cheese
Gourmet Veggie Burger|American|Entrée|Smoky bean patty, brioche bun and house sauce.|Bean patty,Brioche,Lettuce,Tomato,Pickles|veggie,burger
`, true)
export const nonveg = P(`
Spaghetti Carbonara|Italian|Entrée|Silky egg yolk, pecorino and crisp guanciale.|Spaghetti,Egg yolk,Pecorino,Guanciale,Black pepper|carbonara,spaghetti
Pepperoni Pizza|Italian|Entrée|Spicy pepperoni, molten mozzarella, charred crust.|Pepperoni,Mozzarella,Tomato,Oregano,Dough|pepperoni,pizza
Chicken Parmigiana|Italian|Entrée|Crumbed chicken baked with tomato and mozzarella.|Chicken,Breadcrumb,Tomato,Mozzarella,Basil|chicken,parmigiana
Butter Chicken|Indian|Entrée|Tandoori chicken in a rich, buttery tomato sauce.|Chicken,Butter,Tomato,Cream,Fenugreek|butter,chicken
Lamb Rogan Josh|Indian|Entrée|Kashmiri lamb braised with aromatic spices.|Lamb,Kashmiri chilli,Yoghurt,Fennel,Ginger|lamb,curry
Chicken Biryani|Indian|Entrée|Fragrant basmati layered with spiced chicken and saffron.|Basmati,Chicken,Saffron,Fried onion,Mint|biryani
Tandoori Chicken Tikka|Indian|Appetiser|Charred chicken marinated in yoghurt and spice.|Chicken,Yoghurt,Chilli,Lemon,Garam masala|tandoori,chicken
Kung Pao Chicken|Chinese|Entrée|Wok-fired chicken, peanuts and dried chillies.|Chicken,Peanuts,Dried chilli,Soy,Spring onion|kungpao,chicken
Peking Duck|Chinese|Entrée|Lacquered crisp duck with pancakes and hoisin.|Duck,Pancakes,Hoisin,Cucumber,Spring onion|peking,duck
Prawn Har Gow|Chinese|Appetiser|Translucent dumplings with plump steamed prawns.|Prawn,Wheat starch,Bamboo shoot,Sesame oil,Ginger|dumplings,dimsum
Salmon Nigiri|Japanese|Appetiser|Hand-pressed rice topped with buttery fresh salmon.|Salmon,Sushi rice,Wasabi,Soy,Pickled ginger|salmon,nigiri
Chicken Katsu Curry|Japanese|Entrée|Crisp panko cutlet with mild Japanese curry.|Chicken,Panko,Curry roux,Rice,Carrot|katsu,curry
Tonkotsu Ramen|Japanese|Entrée|Creamy pork broth, chashu and a soft egg.|Pork broth,Chashu,Egg,Noodles,Nori|tonkotsu,ramen
Beef Tacos|Mexican|Entrée|Slow-braised beef, onion, coriander and lime.|Beef,Corn tortilla,Onion,Coriander,Lime|beef,tacos
Chicken Fajitas|Mexican|Entrée|Sizzling chicken with peppers and warm tortillas.|Chicken,Peppers,Onion,Tortilla,Sour cream|fajitas
Herb-Crusted Grilled Salmon|Continental|Entrée|Seared salmon with lemon beurre blanc.|Salmon,Herbs,Lemon,Butter,Asparagus|grilled,salmon
Steak Frites|Continental|Entrée|Prime sirloin, peppercorn sauce and golden fries.|Sirloin,Peppercorn,Butter,Potato,Thyme|steak,frites
Smoky BBQ Ribs|American|Entrée|Fall-off-the-bone ribs glazed in house BBQ.|Pork ribs,BBQ sauce,Paprika,Brown sugar,Slaw|bbq,ribs
Classic Beef Burger|American|Entrée|Dry-aged beef, cheddar and brioche, done right.|Beef patty,Cheddar,Brioche,Pickles,Special sauce|beef,burger
Buffalo Wings|American|Appetiser|Crispy wings tossed in tangy buffalo sauce.|Chicken wings,Hot sauce,Butter,Celery,Blue cheese|buffalo,wings
`, false)
export const desserts = P(`
Tiramisu|Italian|Dessert|Espresso-soaked savoiardi with mascarpone cream.|Mascarpone,Espresso,Ladyfingers,Cocoa,Marsala|tiramisu
Molten Lava Cake|French|Dessert|Warm dark chocolate cake with a liquid centre.|Dark chocolate,Butter,Eggs,Sugar,Vanilla|chocolate,lavacake
Gulab Jamun|Indian|Dessert|Milk dumplings soaked in rose-cardamom syrup.|Khoya,Sugar syrup,Cardamom,Rose,Pistachio|gulab,jamun
Mochi Ice Cream|Japanese|Dessert|Chewy rice cake wrapped around cold ice cream.|Glutinous rice,Ice cream,Matcha,Strawberry,Starch|mochi,icecream
Churros con Chocolate|Mexican|Dessert|Cinnamon churros with thick hot chocolate.|Dough,Cinnamon,Sugar,Dark chocolate,Cream|churros
New York Cheesecake|American|Dessert|Dense, creamy cheesecake on a buttery biscuit base.|Cream cheese,Biscuit,Berries,Vanilla,Sugar|cheesecake
`, true)
export const drinks = P(`
Mango Lassi|Indian|Drink|Chilled yoghurt blended with Alphonso mango.|Mango,Yoghurt,Cardamom,Honey,Ice|mango,lassi
Matcha Latte|Japanese|Drink|Ceremonial matcha whisked with silky milk.|Matcha,Milk,Honey,Ice,Foam|matcha,latte
Virgin Mojito|Cuban|Drink|Muddled mint, lime and sparkling soda.|Mint,Lime,Sugar,Soda,Ice|mojito
Masala Chai|Indian|Drink|Slow-brewed tea with ginger and warm spices.|Tea,Ginger,Cardamom,Cloves,Milk|masala,chai
Hibiscus Agua Fresca|Mexican|Drink|Ruby-red hibiscus cooler with a squeeze of lime.|Hibiscus,Lime,Sugar,Water,Mint|hibiscus,drink
Espresso Tonic|Continental|Drink|Double espresso over sparkling tonic and citrus.|Espresso,Tonic,Orange,Ice,Rosemary|espresso,coffee
`, true)
export const all = [...veg, ...nonveg, ...desserts, ...drinks]
