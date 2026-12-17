(()=>{
const EMAIL='help@bulkmunchies.com';
// Columns: id, name, category, origin, order quantity, wholesale/unit, retail/unit, image, selling method.
const R=[
['2pm-cheese-balls-60gx12','2PM Cheese Balls 60gx12','Puffed Snack','Nepal',12,2.19,4.99,'assets/products/2pm-cheese-balls-60gx12.webp'],
['2pm-chicken-bhujiya-50gx12','2PM Chicken Bhujiya 50gx12','Chips','Nepal',12,1.79,3.99,'assets/products/2pm-chicken-bhujiya-50gx12.webp'],
['2pm-fire-balls-60gx12','2PM Fire Balls 60gx12','Chips','Nepal',12,2.19,4.99,'assets/products/2pm-fire-balls-60gx12.webp'],
['7up-nimbooz-lemon-juice-345ml-x-30','7UP Nimbooz Lemon Juice 345ml x 30','Soda','India',30,1.69,2.99,'assets/products/7up-nimbooz-lemon-juice-345ml-x-30.webp'],
['animal-fruit-squishy-toy-x12','Animal Fruit Squishy Toy x12','Squishies & Toys','China',12,1.29,3.99,'assets/products/animal-fruit-squishy-toy-x12.webp'],
['assorted-color-2-in-1-lanyard-fast-charging-cable-x-10','Assorted Color 2 in 1 Lanyard Fast Charging Cable x 10','Accessories','China',10,4.39,9.99,'assets/products/assorted-color-2-in-1-lanyard-fast-charging-cable-x-10.webp'],
['assorted-dessert-cup-squishy-toy-x-12','Assorted Dessert Cup Squishy Toy x 12','Squishies & Toys','China',12,1.99,5.99,'assets/products/assorted-dessert-cup-squishy-toy-x-12.webp'],
['assorted-mini-bakery-squishy-charm-x10','Assorted Mini Bakery Squishy Charm x10','Squishies & Toys','China',10,1.99,4.99,'assets/products/assorted-mini-bakery-squishy-charm-x10.webp'],
['assorted-mini-drawing-board-keychain-x10','Assorted Mini Drawing Board Keychain x10','Squishies & Toys','China',10,.89,4.99,'assets/products/assorted-mini-drawing-board-keychain-x10.webp'],
['assorted-panda-keychain-x10','Assorted Panda Keychain x10','Squishies & Toys','China',10,.59,4.99,'assets/products/assorted-panda-keychain-x10.webp'],
['bead-filled-bear-squeeze-toy-x-12','Bead Filled Bear Squeeze Toy x 12','Squishies & Toys','China',12,2.39,4.99,'assets/products/bead-filled-bear-squeeze-toy-x-12.webp'],
['bingo-mad-angles-achaari-masti-chips-30gx12','Bingo Mad Angles Achaari Masti Chips 30gx12','Chips','India',12,1.79,2.99,'assets/products/bingo-mad-angles-achaari-masti-chips-30gx12.webp'],
['bread-loaf-squishy-toy-x12','Bread Loaf Squishy Toy x12','Squishies & Toys','China',12,1.99,3.99,'assets/products/bread-loaf-squishy-toy-x12.webp'],
['butter-stick-squishy-toy-4oz-x12','Butter Stick Squishy Toy 4oz x12','Squishies & Toys','China',12,1.70,5.99,'assets/products/butter-stick-squishy-toy-4oz-x12.webp'],
['cadbury-clinkers-pascall-160gx12','Cadbury Clinkers Pascall 160Gx12','Chocolate','Australia',12,10.99,21.99,'assets/products/cadbury-clinkers-pascall-160gx12.webp'],
['candy-bar-squishy-toy-x12','Candy Bar Squishy Toy x12','Squishies & Toys','China',12,1.25,2.31,'assets/products/candy-bar-squishy-toy-x12.webp'],
['cartoon-push-pop-and-maze-fidget-toy-x-10pk','Cartoon Push Pop and maze Fidget Toy x 10pk','Squishies & Toys','China',10,1.99,4.99,'assets/products/cartoon-push-pop-and-maze-fidget-toy-x-10pk.webp'],
['cheese-cube-squishy-toy-x-12','Cheese Cube Squishy Toy x 12','Squishies & Toys','China',12,2.49,5.99,'assets/products/cheese-cube-squishy-toy-x-12.webp'],
['cheetos-masala-balls-84gx12','Cheetos Masala Balls 84gx12','Chips','India',12,2.99,5.99,'assets/products/cheetos-masala-balls-84gx12.webp'],
['choco-brick-squishy-toy-x12','Choco Brick Squishy Toy x12','Squishies & Toys','China',12,1.49,4.99,'assets/products/choco-brick-squishy-toy-x12.webp'],
['chocolate-bar-squishy-toy-x12','Chocolate Bar Squishy Toy x12','Squishies & Toys','China',12,1.99,4.99,'assets/products/chocolate-bar-squishy-toy-x12.webp'],
['chocolate-wafer-bar-squishy-toy-x-16','Chocolate Wafer Bar Squishy Toy x 16','Squishies & Toys','China',16,1.90,4.99,'assets/products/chocolate-wafer-bar-squishy-toy-x-16.webp'],
['christmas-butter-stick-squishy-toy-x12','Christmas Butter Stick Squishy Toy x12','Squishies & Toys','China',12,2.99,5.99,'assets/products/christmas-butter-stick-squishy-toy-x12.webp'],
['christmas-character-squishy-toy-x12','Christmas Character Squishy Toy x12','Squishies & Toys','China',12,1.99,3.99,'assets/products/christmas-character-squishy-toy-x12.webp'],
['christmas-chocolate-bar-squishy-toy-x-12pc','Christmas Chocolate Bar Squishy Toy x 12pc','Squishies & Toys','China',12,1.79,4.99,'assets/products/christmas-chocolate-bar-squishy-toy-x-12pc.webp'],
['christmas-ice-cream-cone-squishy-toy-x12','Christmas Ice Cream Cone Squishy Toy x12','Squishies & Toys','China',12,1.59,5.99,'assets/products/christmas-ice-cream-cone-squishy-toy-x12.webp'],
['christmas-squeeze-ball-x12','Christmas Squeeze Ball x12','Squishies & Toys','China',12,1.99,4.99,'assets/products/christmas-squeeze-ball-x12.webp'],
['coca-cola-limca-250ml-x-28','Coca Cola - Limca 250ml x 28','Soda','India',28,1.29,2.59,'assets/products/coca-cola-limca-250ml-x-28.webp'],
['cola-can-squishy-toy-x12','Cola Can Squishy Toy x12','Squishies & Toys','China',12,1.79,5.99,'assets/products/cola-can-squishy-toy-x12.webp'],
['crunchy-bead-filled-strawberry-squeeze-toy-x-12','Crunchy Bead Filled Strawberry Squeeze Toy x 12','Squishies & Toys','China',12,3.19,6.99,'assets/products/crunchy-bead-filled-strawberry-squeeze-toy-x-12.webp'],
['donsuemor-traditional-madeleines-28ozx6','Donsuemor Traditional Madeleines 28OZx6','Cookie','United States',6,16,28,'assets/products/donsuemor-traditional-madeleines-28ozx6.webp'],
['doughnut-squishy-toy-x-12','Doughnut Squishy Toy x 12','Squishies & Toys','China',12,1.53,2.82,'assets/products/doughnut-squishy-toy-x-12.webp'],
['energy-drink-can-squishy-toy-x12','Energy Drink Can Squishy Toy x12','Squishies & Toys','China',12,1.99,5.99,'assets/products/energy-drink-can-squishy-toy-x12.webp'],
['extra-long-egg-tart-squishy-toy-x12','Extra Long Egg Tart Squishy Toy x12','Squishies & Toys','China',12,2.29,5.99,'assets/products/extra-long-egg-tart-squishy-toy-x12.webp'],
['fanta-soda-300mlx12','Fanta Soda 300mlx12','Soda','Origin to be confirmed',12,1.99,3.99,'assets/products/fanta-soda-300mlx12.webp'],
['frooti-mango-drink-7oz-x-12','Frooti Mango Drink 7OZ x 12','Juice','India',12,.75,1.50,'assets/products/frooti-mango-drink-7oz-x-12.webp'],
['fruit-cat-squishy-toy-x12','Fruit Cat Squishy Toy x12','Squishies & Toys','China',12,1.29,3.99,'assets/products/fruit-cat-squishy-toy-x12.webp'],
['fruit-squishy-friends-toy-x12','Fruit Squishy Friends Toy x12','Squishies & Toys','China',12,1.49,3.99,'assets/products/fruit-squishy-friends-toy-x12.webp'],
['fruit-squishy-toy-x12','Fruit Squishy Toy x12','Squishies & Toys','China',12,2.39,4.99,'assets/products/fruit-squishy-toy-x12.webp'],
['funny-face-fruit-squishy-toy-x12','Funny Face Fruit Squishy Toy x12','Squishies & Toys','China',12,1.29,3.99,'assets/products/funny-face-fruit-squishy-toy-x12.webp'],
['galaxy-caramel-34gx24','Galaxy Caramel 34gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-caramel-34gx24.webp'],
['galaxy-coconut-30gx24','Galaxy Coconut 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-coconut-30gx24.webp'],
['galaxy-cookie-crumble-36gx24','Galaxy Cookie Crumble 36gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-cookie-crumble-36gx24.webp'],
['galaxy-crispy-30gx24','Galaxy Crispy 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-crispy-30gx24.webp'],
['galaxy-flutes-chocolate-22-5gx36','Galaxy Flutes Chocolate 22.5gx36','Chocolate','Egypt',36,2.17,4,'assets/products/galaxy-flutes-chocolate-22-5gx36.webp'],
['galaxy-flutes-cream-twin-pack-22-5gx10','Galaxy Flutes Cream Twin Pack 22.5gx10','Chocolate','Egypt',10,2.09,4.49,'assets/products/galaxy-flutes-cream-twin-pack-22-5gx10.webp'],
['galaxy-fruit-and-nut-30gx24','Galaxy Fruit and Nut 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-fruit-and-nut-30gx24.webp'],
['galaxy-hazelnut-30gx24','Galaxy Hazelnut 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-hazelnut-30gx24.webp'],
['galaxy-mixed-berries-30gx24','Galaxy Mixed Berries 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-mixed-berries-30gx24.webp'],
['galaxy-smooth-dark-40gx24','Galaxy Smooth Dark 40gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-smooth-dark-40gx24.webp'],
['galaxy-smooth-milk-30gx24','Galaxy Smooth Milk 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-smooth-milk-30gx24.webp'],
['galaxy-smooth-white-38gx24','Galaxy Smooth White 38gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-smooth-white-38gx24.webp'],
['galaxy-strawberry-30gx24','Galaxy Strawberry 30gx24','Chocolate','Egypt',24,3.25,6,'assets/products/galaxy-strawberry-30gx24.webp'],
['glitter-unicorn-squish-toy-x-12','Glitter Unicorn Squish Toy x 12','Squishies & Toys','China',12,2.29,4.99,'assets/products/glitter-unicorn-squish-toy-x-12.webp'],
['hajmola-imli-candy-360gx6','Hajmola Imli Candy 360gx6','Candy','India',6,5.99,11.05,'assets/products/hajmola-imli-candy-360gx6.webp'],
['hajmola-maha-candy-560gx6','Hajmola Maha Candy 560gx6','Candy','India',6,6.99,12.90,'assets/products/hajmola-maha-candy-560gx6.webp'],
['hajmola-regular-candy-360gx6','Hajmola Regular Candy 360gx6','Candy','India',6,5.99,11.05,'assets/products/hajmola-regular-candy-360gx6.webp'],
['ice-cream-cone-squeeze-toy-x12','Ice Cream Cone Squeeze Toy x12','Squishies & Toys','China',12,1.60,3.99,'assets/products/ice-cream-cone-squeeze-toy-x12.webp'],
['ice-pop-squishy-toy-x-12','Ice Pop Squishy Toy x 12','Squishies & Toys','China',12,1.53,2.82,'assets/products/ice-pop-squishy-toy-x-12.webp'],
['instant-noodle-pack-mesh-squishy-toy-x-12','Instant Noodle Pack Mesh Squishy Toy x 12','Squishies & Toys','China',12,1.70,3.14,'assets/products/instant-noodle-pack-mesh-squishy-toy-x-12.webp'],
['jolochip-last-chip-viral-challenge-5gx12','Jolochip Last Chip Viral Challenge, 5gx12','Chips','India',12,5.99,14.99,'assets/products/jolochip-last-chip-viral-challenge-5gx12.webp'],
['kawaii-cat-character-lollipop-figure-blind-box-x-18','Kawaii Cat Character Lollipop Figure Blind Box x 18','Squishies & Toys','China',18,3.09,5.89,'assets/products/kawaii-cat-character-lollipop-figure-blind-box-x-18.webp'],
['kawaii-strawberry-squishy-toy-x-12','Kawaii Strawberry Squishy Toy x 12','Squishies & Toys','China',12,1.27,3.99,'assets/products/kawaii-strawberry-squishy-toy-x-12.webp'],
['keyboard-fidget-squishy-toy-x-12pc','Keyboard Fidget Squishy Toy x 12pc','Squishies & Toys','China',12,2.29,5.99,'assets/products/keyboard-fidget-squishy-toy-x-12pc.webp'],
['kurkure-chili-chatka-74gx12','Kurkure Chili Chatka 74Gx12','Chips','India',12,2.19,4.98,'assets/products/03-kurkure-chili-chatka-74gx12.webp'],
['kurkure-green-chutney-81gx12','Kurkure Green Chutney 81gx12','Chips','India',12,2.19,4.98,'assets/products/kurkure-green-chutney-81gx12.webp'],
['kurkure-masala-munch-80gx12','Kurkure Masala Munch 80Gx12','Chips','India',12,2.19,4.98,'assets/products/04-kurkure-masala-munch-80gx12.webp'],
['kurkure-schezwan-chutney-52gx12','Kurkure Schezwan Chutney 52gx12','Chips','India',12,2.19,4.98,'assets/products/kurkure-schezwan-chutney-52gx12.webp'],
['kurkure-solid-masti-66gx12','Kurkure Solid Masti 66gx12','Chips','India',12,2.19,4.98,'assets/products/kurkure-solid-masti-66gx12.webp'],
['lahori-zeera-300ml-x-24','Lahori Zeera 300ml x 24','Soda','India',24,1.79,3.49,'assets/products/lahori-zeera-300ml-x-24.webp'],
['lays-american-cream-and-onion-52gx12','Lays American Cream & Onion 52Gx12','Chips','India',12,2.19,4.98,'assets/products/05-lays-american-cream-onion-52gx12.webp'],
['lays-chile-limon-52gx12','Lays Chile Limon 52Gx12','Chips','India',12,2.19,4.98,'assets/products/06-lays-chile-limon-52gx12.webp'],
['lays-magic-masala-52gx12','Lays Magic Masala 52Gx12','Chips','India',12,2.19,4.98,'assets/products/07-lays-magic-masala-52gx12.webp'],
['lays-sizzling-hot-52gx12','Lays Sizzling Hot 52Gx12','Chips','India',12,2.19,4.98,'assets/products/08-lays-sizzling-hot-52gx12.webp'],
['lays-spanish-tomato-tango-52gx12','Lays Spanish Tomato Tango 52Gx12','Chips','India',12,2.19,4.98,'assets/products/09-lays-spanish-tomato-tango-52gx12.webp'],
['lays-west-indies-hot-n-sweet-chilli-50gx12','Lays West Indies Hot N Sweet Chilli 50Gx12','Chips','India',12,2.19,4.98,'assets/products/10-lays-west-indies-hot-n-sweet-chilli-50gx12.webp'],
['maaza-mango-juice-600ml-x-12','Maaza Mango Juice 600ml x 12','Juice','India',12,3.29,5.98,'assets/products/maaza-mango-juice-600ml-x-12.webp'],
['maggi-atta-masala-noodles-55g-x-12','Maggi Atta Masala Noodles 55g x 12','Noodles','India',12,1.49,2.98,'assets/products/maggi-atta-masala-noodles-55g-x-12.webp'],
['maggi-cuppa-chilly-chow-cup-noodles-74g-x-12','Maggi Cuppa Chilly Chow Cup Noodles 74g x 12','Noodles','India',12,1.89,3.99,'assets/products/maggi-cuppa-chilly-chow-cup-noodles-74g-x-12.webp'],
['master-potato-barbecue-flavored-potato-chips-160gx14','Master Potato Barbecue Flavored Potato Chips 160gx14','Chips','Turkey',14,4.09,6.49,'assets/products/master-potato-barbecue-flavored-potato-chips-160gx14.webp'],
['master-potato-hot-and-spicy-potato-chips-160gx14','Master Potato Hot & Spicy Potato Chips 160gx14','Chips','Turkey',14,4.09,6.49,'assets/products/master-potato-hot-and-spicy-potato-chips-160gx14.webp'],
['master-potato-onion-and-sour-cream-chips-160gx14','Master Potato Onion & Sour Cream Chips 160gx14','Chips','Turkey',14,4.09,6.49,'assets/products/master-potato-onion-and-sour-cream-chips-160gx14.webp'],
['master-potato-sriracha-potato-chips-160gx14','Master Potato Sriracha Potato Chips 160gx14','Chips','Turkey',14,4.09,6.49,'assets/products/master-potato-sriracha-potato-chips-160gx14.webp'],
['master-potato-vegetable-potato-chips-160gx14','Master Potato Vegetable Potato Chips 160gx14','Chips','Turkey',14,4.09,6.49,'assets/products/master-potato-vegetable-potato-chips-160gx14.webp'],
['mini-snack-pack-squishy-toy-x12','Mini Snack Pack Squishy Toy x12','Squishies & Toys','China',12,1.10,4.99,'assets/products/mini-snack-pack-squishy-toy-x12.webp'],
['nimco-s-chili-ringz-100gx12','Nimco’s Chili Ringz 100gx12','Puffed Snack','Pakistan',12,2.19,4.99,'assets/products/nimco-s-chili-ringz-100gx12.webp'],
['novelty-bill-stack-slow-rise-squishy-toy-x12','Novelty Bill Stack Slow Rise Squishy Toy x12','Squishies & Toys','China',12,1.49,4.99,'assets/products/novelty-bill-stack-slow-rise-squishy-toy-x12.webp'],
['novelty-bill-stack-squeeze-toy-x12','Novelty Bill Stack Squeeze Toy x12','Squishies & Toys','China',12,1.59,4.99,'assets/products/novelty-bill-stack-squeeze-toy-x12.webp'],
['oreo-pistach-yo-cookie-34gx12','Oreo Pistach-YO Cookie 34gx12','Cookie','United Arab Emirates',12,2.66,4.50,'assets/products/29-oreo-pistach-yo-cookie-34gx12.webp'],
['pakola-lychee-500mlx6','Pakola Lychee 500mlx6','Soda','Pakistan',6,2.49,4.99,'assets/products/pakola-lychee-500mlx6.webp'],
['pakola-soft-drink-8oz','Pakola Soft Drink 8OZ','Soda','Pakistan',12,2.49,4.98,'assets/products/11-pakola-soft-drink-8oz.webp','item'],
['parle-hide-and-seek-cafe-mocha-cookies-115gx12','Parle Hide & Seek Cafe Mocha Cookies 115gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-cafe-mocha-cookies-115gx12.webp'],
['parle-hide-and-seek-chocolate-chip-cookies-115gx12','Parle Hide & Seek Chocolate Chip Cookies 115gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-chocolate-chip-cookies-115gx12.webp'],
['parle-hide-and-seek-fab-chocolate-cookies-100gx12','Parle Hide & Seek Fab Chocolate Cookies 100gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-fab-chocolate-cookies-100gx12.webp'],
['parle-hide-and-seek-fab-orange-100gx12','Parle Hide & Seek Fab Orange 100gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-fab-orange-100gx12.webp'],
['parle-hide-and-seek-fab-strawberry-100gx12','Parle Hide & Seek Fab Strawberry 100gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-fab-strawberry-100gx12.webp'],
['parle-hide-and-seek-fab-vanilla-100gx12','Parle Hide & Seek Fab Vanilla 100gx12','Cookie','India',12,1.99,3.99,'assets/products/parle-hide-and-seek-fab-vanilla-100gx12.webp'],
['parle-londonderry-candies-218g-x-12','Parle Londonderry Candies 218g x 12','Candy','India',12,3.49,5.98,'assets/products/parle-londonderry-candies-218g-x-12.webp'],
['parle-g-gluco-biscuits-56gx12','Parle-G Gluco Biscuits 56gx12','Cookie','India',12,.55,.99,'assets/products/parle-g-gluco-biscuits-56gx12.webp'],
['play-cash-stack-slow-rise-squishy-toy-x-12','Play Cash Stack Slow Rise Squishy Toy x 12','Squishies & Toys','China',12,1.49,4.99,'assets/products/play-cash-stack-slow-rise-squishy-toy-x-12.webp'],
['pop-up-cheese-squeeze-toy-x-24','Pop Up Cheese Squeeze Toy x 24','Squishies & Toys','China',24,1.49,4.99,'assets/products/pop-up-cheese-squeeze-toy-x-24.webp'],
['pop-up-chip-can-squishy-toy-x12','Pop Up Chip Can Squishy Toy x12','Squishies & Toys','China',12,1.89,5.99,'assets/products/pop-up-chip-can-squishy-toy-x12.webp'],
['pop-up-frog-squeeze-toy-x12','Pop Up Frog Squeeze Toy x12','Squishies & Toys','China',12,.99,4.99,'assets/products/pop-up-frog-squeeze-toy-x12.webp'],
['potato-chip-can-squishy-toy-x12','Potato Chip Can Squishy Toy x12','Squishies & Toys','China',12,1.70,5.99,'assets/products/potato-chip-can-squishy-toy-x12.webp'],
['pulse-kacha-aam-candy-jar-634g-x-6','Pulse Kacha Aam Candy Jar 634g X 6','Candy','India',6,5.99,9.99,'assets/products/pulse-kacha-aam-candy-jar-634g-x-6.webp'],
['pulse-triple-twist-candy-jar-630g-x-6','Pulse Triple Twist Candy Jar 630g x 6','Candy','India',6,5.99,11.98,'assets/products/pulse-triple-twist-candy-jar-630g-x-6.webp'],
['ravalgaon-pan-pasand-gold-candy-560gx6','Ravalgaon Pan Pasand Gold Candy 560gx6','Candy','India',6,5.99,9.99,'assets/products/ravalgaon-pan-pasand-gold-candy-560gx6.webp'],
['royal-family-bubble-milk-tea-mochi-120gx12','Royal Family Bubble Milk Tea Mochi 120gx12','Mochi','Taiwan',12,3.60,5.99,'assets/products/royal-family-bubble-milk-tea-mochi-120gx12.webp'],
['royal-family-mochi-banana-180gx12','Royal Family Mochi - Banana 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/royal-family-mochi-banana-180gx12.webp'],
['royal-family-mochi-chocolate-180gx12','Royal Family Mochi - Chocolate 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/13-royal-family-mochi-chocolate-180gx12.webp'],
['royal-family-mochi-cocoa-180gx12','Royal Family Mochi - Cocoa 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/royal-family-mochi-cocoa-180gx12.webp'],
['royal-family-mochi-creamy-coconut-180gx12','Royal Family Mochi - Creamy Coconut 180Gx12','Mochi','Taiwan',12,4.75,9.50,'assets/products/14-royal-family-mochi-creamy-coconut-180gx12.webp'],
['royal-family-mochi-creamy-matcha-latte-180gx12','Royal Family Mochi - Creamy Matcha Latte 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/royal-family-mochi-creamy-matcha-latte-180gx12.webp'],
['royal-family-mochi-maple-pancake-180gx12','Royal Family Mochi - Maple Pancake 180Gx12','Mochi','Taiwan',12,4.75,9.50,'assets/products/15-royal-family-mochi-maple-pancake-180gx12.webp'],
['royal-family-mochi-mint-chocolate-chip-180gx12','Royal Family Mochi - Mint Chocolate Chip 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/16-royal-family-mochi-mint-chocolate-chip-180gx12.webp'],
['royal-family-mochi-peanut-butter-180gx12','Royal Family Mochi - Peanut Butter 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/17-royal-family-mochi-peanut-butter-180gx12.webp'],
['royal-family-mochi-salted-caramel-180gx12','Royal Family Mochi - Salted Caramel 180Gx12','Mochi','Taiwan',12,3.99,6.49,'assets/products/18-royal-family-mochi-salted-caramel-180gx12.webp'],
['royal-family-mochi-strawberry-cheese-cake-180gx12','Royal Family Mochi - Strawberry Cheese Cake 180gX12','Mochi','Taiwan',12,4.75,9.50,'assets/products/12-royal-family-mochi-strawberry-cheese-cake-180gx12.webp'],
['royal-family-mochi-tiramisu-and-creme-180gx12','Royal Family Mochi - Tiramisu & Creme 180Gx12','Mochi','Taiwan',12,4.75,9.50,'assets/products/19-royal-family-mochi-tiramisu-creme-180gx12.webp'],
['royal-family-mochi-vanilla-creme-180gx12','Royal Family Mochi - Vanilla Creme 180Gx12','Mochi','Taiwan',12,4.75,9.50,'assets/products/20-royal-family-mochi-vanilla-creme-180gx12.webp'],
['slow-rise-snowman-squishy-toy-x-12','Slow Rise Snowman Squishy Toy x 12','Squishies & Toys','China',12,3.19,5.99,'assets/products/slow-rise-snowman-squishy-toy-x-12.webp'],
['slow-rise-strawberry-squishy-toy-x12','Slow Rise Strawberry Squishy Toy x12','Squishies & Toys','China',12,1.59,4.99,'assets/products/slow-rise-strawberry-squishy-toy-x12.webp'],
['snack-jar-squishy-toy-x12','Snack Jar Squishy Toy x12','Squishies & Toys','China',12,1.79,5.99,'assets/products/snack-jar-squishy-toy-x12.webp'],
['snickers-berry-whip-40gx15','Snickers Berry Whip 40gx15','Chocolate','India',15,2.40,5.99,'assets/products/snickers-berry-whip-40gx15.webp'],
['snickers-butterscotch-40gx15','Snickers Butterscotch 40gx15','Chocolate','India',15,2.40,5.54,'assets/products/snickers-butterscotch-40gx15.webp'],
['snickers-coffee-chocolate-bar-44gx24','Snickers Coffee Chocolate Bar 44gx24','Chocolate','Australia',24,3.16,5.99,'assets/products/30-snickers-coffee-chocolate-bar-44gx24.webp'],
['snickers-wafer-rolls-24gx24','Snickers Wafer Rolls 24gx24','Chocolate','Egypt',24,2.09,4.99,'assets/products/snickers-wafer-rolls-24gx24.webp'],
['sour-punch-twists-assorted-1lb-x12','Sour Punch Twists Assorted 1LB x12','Candy','United States',12,4.25,7.99,'assets/products/sour-punch-twists-assorted-1lb-x12.webp'],
['squishy-advent-calendar-x-24pc','Squishy Advent Calendar x 24pc','Squishies & Toys','China',1,9.99,24.99,'assets/products/squishy-advent-calendar-x-24pc.webp','item'],
['sting-energy-berry-blast-250mlx12','Sting Energy Berry Blast 250mlx12','Energy Drink','Pakistan',12,2.99,4.99,'assets/products/sting-energy-berry-blast-250mlx12.webp'],
['thums-up-bottle-250ml-x-28','Thums Up Bottle 250ml x 28','Soda','India',28,1.29,2.59,'assets/products/thums-up-bottle-250ml-x-28.webp'],
['thums-up-soda-300mlx12','Thums Up Soda 300mlx12','Soda','India',12,1.99,3.99,'assets/products/thums-up-soda-300mlx12.webp'],
['tiger-chilli-and-lemon-flavored-chips-90gx12','Tiger Chilli and Lemon Flavored Chips 90Gx12','Chips','Egypt',12,3.19,5.99,'assets/products/21-tiger-chilli-and-lemon-flavored-chips-90gx12.webp'],
['tiger-chips-mixed-cheese-90gx12','Tiger Chips - Mixed Cheese 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/tiger-chips-mixed-cheese-90gx12.webp'],
['tiger-chips-seasoned-cheese-90gx12','Tiger Chips - Seasoned Cheese 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/22-tiger-chips-seasoned-cheese-90gx12.webp'],
['tiger-chips-sweet-chili-90gx12','Tiger Chips - Sweet Chili 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/tiger-chips-sweet-chili-90gx12.webp'],
['tiger-chips-tomato-flavor-90gx12','Tiger Chips - Tomato flavor 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/23-tiger-chips-tomato-flavor-90gx12.webp'],
['tiger-chips-kebab-flavor-egypt-90gx12','Tiger Chips Kebab Flavor Egypt 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/24-tiger-chips-kebab-flavor-egypt-90gx12.webp'],
['tiger-chips-paprika-flavored-chips-90gx12','Tiger Chips Paprika Flavored Chips 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/25-tiger-chips-paprika-flavored-chips-90gx12.webp'],
['tiger-excellence-lime-and-coriander-90gx12','Tiger Excellence Lime and Coriander 90gx12','Chips','Egypt',12,3.19,5.99,'assets/products/tiger-excellence-lime-and-coriander-90gx12.webp'],
['tiger-excellence-thai-sweet-chili-chips-80gx10','Tiger Excellence Thai Sweet Chili Chips 80Gx10','Chips','Egypt',10,3.19,5.99,'assets/products/26-tiger-excellence-thai-sweet-chili-chips-80gx10.webp'],
['tiger-kettle-dill-pickle-and-white-cheese-90gx10','Tiger Kettle Dill Pickle & White Cheese 90gx10','Chips','Egypt',10,3.19,5.99,'assets/products/27-tiger-kettle-dill-pickle-white-cheese-90gx10.webp'],
['tiger-kettle-korean-chicken-90g-10','Tiger Kettle Korean Chicken 90g*10','Chips','Egypt',10,3.19,5.99,'assets/products/tiger-kettle-korean-chicken-90g-10.webp'],
['tiger-kettle-prime-glazed-ribs-90gx10','Tiger Kettle Prime Glazed Ribs 90gx10','Chips','Egypt',10,3.19,5.99,'assets/products/28-tiger-kettle-prime-glazed-ribs-90g-10.webp'],
['twix-tiramisu-chocolate-bar-46gx24','Twix Tiramisu Chocolate Bar 46gx24','Chocolate','United Arab Emirates',24,3.16,5.99,'assets/products/31-twix-tiramisu-chocolate-bar-46gx24.webp'],
['uncle-chipps-plain-salted-potato-chips-48g-x-12','Uncle Chipps Plain Salted Potato Chips 48g x 12','Chips','India',12,1.89,3.49,'assets/products/uncle-chipps-plain-salted-potato-chips-48g-x-12.webp'],
['vegetable-squishy-toy-x-24','Vegetable Squishy Toy x 24','Squishies & Toys','China',24,1.29,3.99,'assets/products/vegetable-squishy-toy-x-24.webp']
];
const P=R.map(r=>({id:r[0],name:r[1],cat:r[2],origin:r[3],pack:r[4],unit:r[5],retail:r[6],img:r[7],item:r[8]==='item',case:Math.round(r[4]*r[5]*100)/100}));
const byId=Object.fromEntries(P.map(p=>[p.id,p]));
const $=id=>document.getElementById(id),money=n=>'$'+n.toFixed(2),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const margin=p=>((p.retail-p.unit)/p.retail*100).toFixed(1)+'%',orderLabel=p=>p.item?(p.pack===1?'unit':'minimum order of '+p.pack+' units'):'case of '+p.pack;
let cat='',cart={};
try{const stored=JSON.parse(localStorage.getItem('bm-quote-v3')||'{}');for(const [id,q] of Object.entries(stored)){if(byId[id]&&Number.isSafeInteger(q)&&q>0)cart[id]=q}}catch(e){}
const save=()=>{try{localStorage.setItem('bm-quote-v3',JSON.stringify(cart))}catch(e){}drawCart()};
$('sP').textContent=P.length;$('sC').textContent=new Set(P.filter(p=>p.origin!=='Origin to be confirmed').map(p=>p.origin)).size;$('yr').textContent=new Date().getFullYear();
const minimum=document.querySelector('.stats div:last-child dd');if(minimum)minimum.textContent='Varies by item';
const lead=document.querySelector('.lead');if(lead)lead.textContent="Imported chips, mochi, chocolate and drinks for your shelves. Clear wholesale pricing, suggested retail and margins on every item. Most products have a one-case minimum; item-order exceptions are shown below.";
const sub=document.querySelector('#shop .sub');if(sub)sub.textContent='Case pricing for case orders. Items sold individually show unit pricing and their minimum order. Build a quote here or email us for wholesale pricing.';
const RAIL=[['snickers-coffee-chocolate-bar-44gx24','Snickers Coffee'],['lays-magic-masala-52gx12',"Lay's Magic Masala"],['keyboard-fidget-squishy-toy-x-12pc','Keyboard Fidget Squishy'],['twix-tiramisu-chocolate-bar-46gx24','Twix Tiramisu'],['jolochip-last-chip-viral-challenge-5gx12','Jolochip Last Chip Challenge'],['maaza-mango-juice-600ml-x-12','Maaza Mango Juice'],['oreo-pistach-yo-cookie-34gx12','Oreo Pistach-YO'],['tiger-chips-kebab-flavor-egypt-90gx12','Tiger Chips Kebab'],['butter-stick-squishy-toy-4oz-x12','Butter Stick Squishy'],['royal-family-mochi-strawberry-cheese-cake-180gx12','Royal Family Mochi'],['2pm-cheese-balls-60gx12','2PM Cheese Balls'],['lays-west-indies-hot-n-sweet-chilli-50gx12',"Lay's West Indies Chilli"],['potato-chip-can-squishy-toy-x12','Chip Can Squishy'],['7up-nimbooz-lemon-juice-345ml-x-30','7UP Nimbooz Lemon'],['pakola-soft-drink-8oz','Pakola Soft Drink'],['lays-sizzling-hot-52gx12',"Lay's Sizzling Hot"],['slow-rise-snowman-squishy-toy-x-12','Slow Rise Snowman Squishy'],['cheetos-masala-balls-84gx12','Cheetos Masala Balls'],['tiger-chilli-and-lemon-flavored-chips-90gx12','Tiger Chilli & Lemon'],['lays-spanish-tomato-tango-52gx12',"Lay's Spanish Tomato Tango"]].filter(([id])=>byId[id]);
const railCard=([id,l],dup)=>{const p=byId[id];return `<button type="button" class="rail-card glass" data-show="${id}"${dup?' aria-hidden="true" tabindex="-1"':''}><img src="${p.img}" alt="" loading="lazy" decoding="async"><b>${esc(l)}</b><span>${p.item?money(p.unit)+' / unit':money(p.case)+' / case'}</span></button>`};
if($('rail'))$('rail').innerHTML=RAIL.map(r=>railCard(r,false)).join('')+RAIL.map(r=>railCard(r,true)).join('');
const cats=[...new Set(P.map(p=>p.cat))];
function drawCats(){$('cats').innerHTML=[['','All products',P.length],...cats.map(c=>[c,c,P.filter(p=>p.cat===c).length])].map(([c,l,n])=>`<button type="button" class="cat glass" data-cat="${esc(c)}" aria-pressed="${cat===c}"><b>${esc(l)}</b><small>${n} item${n!==1?'s':''}</small></button>`).join('')}
$('og').innerHTML+=[...new Set(P.map(p=>p.origin))].sort().map(o=>`<option>${esc(o)}</option>`).join('');
function render(){const q=$('q').value.trim().toLowerCase(),o=$('og').value,s=$('so').value;let l=P.filter(p=>(!cat||p.cat===cat)&&(!o||p.origin===o)&&(p.name+' '+p.cat+' '+p.origin).toLowerCase().includes(q));l.sort((a,b)=>s==='l'?a.case-b.case:s==='h'?b.case-a.case:a.name.localeCompare(b.name));$('count').textContent=`Showing ${l.length} of ${P.length} products`;$('grid').innerHTML=l.length?l.map(p=>`<article class="p glass"><button type="button" class="im" data-show="${p.id}" aria-label="View ${esc(p.name)}"><span class="tg">${esc(p.cat)}</span><img loading="lazy" decoding="async" src="${p.img}" alt="${esc(p.name)}" width="400" height="400"></button><div class="bd"><h3>${esc(p.name)}</h3><div class="meta">${p.item?'Sold individually · minimum '+p.pack+' unit'+(p.pack>1?'s':''):p.pack+' per case'} · ${money(p.unit)}/unit · ${esc(p.origin)}</div><div class="pr">${money(p.item?p.unit:p.case)} <small>/ ${p.item?'unit':'case'}</small></div><div class="meta">Suggested retail ${money(p.retail)} / unit</div><div class="meta">Retail gross margin ${margin(p)}</div>${p.item&&p.pack>1?`<div class="meta">Minimum order total ${money(p.case)}</div>`:''}<button type="button" class="btn btn-glass btn-sm" data-add="${p.id}">Add ${p.item?(p.pack===1?'unit':p.pack+' units'):'case'} to quote</button></div></article>`).join(''):'<p class="empty">No matches. Try another search or filter.</p>'}
function openDrawer(o){$('dr').classList.toggle('open',o);$('dr').setAttribute('aria-hidden',String(!o));$('scrim').classList.toggle('on',o);if(o)$('closeQuote').focus()}
function add(id){if(!byId[id])return;cart[id]=(cart[id]||0)+1;save();openDrawer(true)}
function change(id,d){if(!byId[id])return;cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save()}
function drawCart(){let n=0,t=0;const h=Object.entries(cart).map(([id,q])=>{const p=byId[id];if(!p)return'';n+=q;t+=q*p.case;return `<div class="ci"><img src="${p.img}" alt=""><div class="nm"><b>${esc(p.name)}</b><br><span>${p.item?q*p.pack+' units':q+' case(s)'} · ${money(q*p.case)}</span><br><small>${money(p.unit)} / unit · ${esc(orderLabel(p))}</small></div><div class="qt"><button type="button" data-chg="${id}" data-d="-1" aria-label="Remove one ${p.item?'minimum order':'case'}">−</button><span>${q}</span><button type="button" data-chg="${id}" data-d="1" aria-label="Add one ${p.item?'minimum order':'case'}">+</button></div></div>`}).join('');$('it').innerHTML=h||'<p>Your quote is empty. Add products from the catalog.</p>';$('qc').textContent=n;$('tt').textContent=money(t)}
function showProduct(id){const p=byId[id];if(!p)return;$('mi').src=p.img;$('mi').alt=p.name;$('mt').innerHTML=`<h3>${esc(p.name)}</h3><p>${esc(p.cat)} · ${p.origin==='Origin to be confirmed'?'Origin to be confirmed':'Made in '+esc(p.origin)}</p><div class="pr">${money(p.item?p.unit:p.case)} <small>/ ${p.item?'unit':'case of '+p.pack}</small></div><p>${money(p.unit)} wholesale per unit · suggested retail ${money(p.retail)} per unit</p><p>Retail gross margin ${margin(p)}, before shipping, fees and other expenses.</p><p>Minimum: ${p.item?p.pack+' unit(s)':'1 case ('+p.pack+' units)'}. Minimum order total: ${money(p.case)}.</p><p>Availability and shipping are confirmed when we reply to your quote.</p><button type="button" class="btn btn-y" data-add="${id}" data-close="1">Add ${p.item?(p.pack===1?'unit':p.pack+' units'):'case'} to quote</button>`;$('md').classList.add('open');$('closeModal').focus()}
const closeModal=()=>$('md').classList.remove('open');
async function send(subject,data,el,ok){el.className='status';el.textContent='Sending...';try{const r=await fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(Object.assign({_subject:subject,_captcha:'false',_template:'table'},data))});const j=await r.json();if(r.ok&&String(j.success)!=='false'){el.className='status ok';el.textContent=ok;return true}throw new Error('fail')}catch(e){el.className='status err';el.textContent='Could not send. Please email '+EMAIL+' directly.';return false}}
async function sendQuote(){const el=$('qs');if(!Object.keys(cart).length){el.className='status err';el.textContent='Add items to your quote first.';return}const b=$('qb').value.trim(),em=$('qe').value.trim();if(!b||!/^\S+@\S+\.\S+$/.test(em)){el.className='status err';el.textContent='Please enter your business name and a valid email.';return}let t=0;const lines=Object.entries(cart).map(([id,q])=>{const p=byId[id];t+=q*p.case;return p.name+' ['+id+']: '+(p.item?q*p.pack+' units':q+' case(s), '+q*p.pack+' units')+' @ '+money(p.unit)+'/unit; line total '+money(q*p.case)});if(await send('Quote request: '+b,{Business:b,email:em,Items:lines.join('\n'),Estimated_total:money(t)},el,'Quote sent. We will reply by email.')){cart={};save()}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cat],[data-add],[data-show],[data-chg]');if(!t)return;if(t.dataset.cat!==undefined){cat=t.dataset.cat;drawCats();render()}else if(t.dataset.add!==undefined){if(t.dataset.close)closeModal();add(t.dataset.add)}else if(t.dataset.show!==undefined)showProduct(t.dataset.show);else if(t.dataset.chg!==undefined)change(t.dataset.chg,+t.dataset.d)});
$('openQuote').onclick=()=>openDrawer(true);$('closeQuote').onclick=()=>openDrawer(false);$('scrim').onclick=()=>openDrawer(false);$('closeModal').onclick=closeModal;$('md').onclick=e=>{if(e.target===$('md'))closeModal()};document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();openDrawer(false)}});$('sendQuote').onclick=sendQuote;
$('af').onsubmit=async e=>{e.preventDefault();const f=e.target;if(!f.checkValidity()){$('as').className='status err';$('as').textContent='Please fill in business name, your name and a valid email.';return}const d=Object.fromEntries(new FormData(f));if(await send('Wholesale application: '+d.Business,d,$('as'),'Thanks. We received your application and will be in touch.'))f.reset()};
['q','og','so'].forEach(i=>$(i).addEventListener('input',render));drawCats();render();drawCart();
})();
