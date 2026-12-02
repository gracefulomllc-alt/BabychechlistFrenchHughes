// The baby-prep checklist catalog — shared by the main app and the Registry Checklist page.
// Item ids are "<section id>-<position>", so only ever ADD items at the end of a section, never reorder.
const DATA=[
 {id:"sleep",em:"🌙",title:"Sleep",items:[
  ["Bedside bassinet","Sits at mattress height so night feeds don't mean getting up. Used roughly 0–5 months. Premium picks: a smart bassinet (auto-rocking) or a wooden sidecar style.","now","SNOO (buy or rent) · Halo BassiNest Premiere","happiestbaby.com (SNOO, buy or rent) · Target (Halo)"],
  ["Crib","Buy one that converts to a toddler bed so it lasts years. Allow 4–8 weeks for delivery on nicer brands.","now","Babyletto Hudson · Nestig Wave · Stokke Sleepi (premium)","Nordstrom.com · Babyletto.com · Pottery Barn Kids (Park Meadows)"],
  ["Crib mattress","Firm, flat, fits the crib with no gap. Breathable or dual-sided (firm infant / softer toddler) are worth the upgrade.","now","Newton Baby Breathable · Naturepedic Organic Breathable","newtonbaby.com · Amazon"],
  ["Fitted crib sheets ×3","One on, one in the wash, one spare. Bamboo or organic cotton feel noticeably softer.","m3","Kyte Baby bamboo · Crane Baby","kytebaby.com · Amazon"],
  ["Bassinet sheets ×3","Bassinet sizes are specific — buy the ones made for your model.","m3","Buy your bassinet brand's own sheets","Same site as the bassinet"],
  ["Waterproof mattress protectors ×2","One for crib, one for bassinet. Middle-of-the-night changes are easier with one already on.","m3","Naturepedic · Newton","Amazon"],
  ["Swaddles ×4–6","Velcro or zip-up swaddle sacks are far easier than blankets at 3am. Mix newborn and 0–3 sizes.","m3","Halo SleepSack Swaddle · Love to Dream Swaddle Up","Target · Amazon"],
  ["Sleep sacks ×3","Wearable blankets for when swaddling stops (usually around 8–12 weeks). Loose blankets don't go in the crib.","m1","Kyte Baby · Woolino · Halo","kytebaby.com · Target (Halo)"],
  ["White noise machine","Continuous, not a timer. Some do a soft night-light too.","m3","Hatch Rest (2nd gen) · Yogasleep Hushh (portable)","Amazon · Target"],
  ["Baby monitor","Video with a good app is the sweet spot; wearable breathing-tracking models are the premium option if it'll help you sleep.","m3","Nanit Pro · Owlet Dream Sock (breathing tracker add-on)","Amazon · Best Buy (Nanit, Owlet)"],
  ["Blackout curtains for nursery","Daytime naps go better dark. Also a dimmable lamp for feeds.","m3","Sleepout (portable) · NICETOWN","Amazon"]
 ]},
 {id:"feed",em:"🍼",title:"Feeding (covers both paths)",items:[
  ["Breast pump","In the US your insurance usually covers one — call them now, some need a prescription. A wearable pump is the luxury add-on later.","now","Spectra S1 Plus (insurance) · Elvie Stride or Willow (wearable)","Your insurer's portal (Aeroflow or Byram) · Elvie/Willow direct"],
  ["Bottles ×6 (slow-flow nipples)","Buy two brands, 2–3 each, until you know what baby takes. Slow-flow matters for combo feeding.","m3","Dr. Brown's Anti-Colic · Philips Avent Natural · Comotomo","Target · Amazon"],
  ["Formula (one small can)","Have a starter tin on hand even if breastfeeding — takes the pressure off in week one. Ask your pediatrician which type.","m1","Bobbie · Kendamil · Similac 360 Total Care — pediatrician's call","Target · hibobbie.com · Amazon"],
  ["Bottle brush and drying rack","Plus dish soap made for baby bottles.","m3","Boon Grass rack · OXO Tot brush · Dapple soap","Target · Amazon"],
  ["Bottle sterilizer / warmer","Steam sterilizer with dryer is a real time-saver. A warmer is optional but nice.","m3","Baby Brezza Sterilizer Dryer · Papablic","Amazon · Target"],
  ["Nursing pillow","Helps positioning for both breast and bottle. Get a spare cover.","m3","My Brest Friend · Boppy · Snuggle Me Feeding Support","Amazon · Target"],
  ["Nursing bras ×3 and nursing pads","Wait until the last 4–6 weeks for sizing.","m1","Kindred Bravely · Bodily · Bamboobies pads","kindredbravely.com · Amazon"],
  ["Nipple cream and haakaa/milk collector","Small items, big relief in the first weeks.","m1","Lansinoh · Earth Mama · Haakaa Silicone Collector","Amazon · Target"],
  ["Milk storage bags","Only needed if pumping — buy one box to start.","m1","Lansinoh · Kiinde Twist","Amazon · Target"],
  ["Burp cloths ×10–12","You'll use more than you think. Cloth diapers work great as burp cloths.","m3","Burt's Bees · Gerber flat-fold cloth diapers","Target · Amazon"],
  ["Bibs ×6","Drool bibs for now; feeding bibs come around 6 months.","m3","Copper Pearl · Kyte Baby","Amazon · kytebaby.com"],
  ["Comfortable feeding chair","A glider or recliner for the nursery. Long lead times on quality ones — order early.","now","Nurture& The Glider Plus · West Elm Graham · Pottery Barn Kids Dream","nurtureand.com · Pottery Barn Kids (sit in one first) · West Elm"]
 ]},
 {id:"diaper",em:"🧷",title:"Diapering",items:[
  ["Newborn diapers (1–2 boxes)","Don't overbuy newborn size — many babies outgrow it in 2–4 weeks. Size 1 is the bigger stock-up.","m1","Coterie (premium) · Pampers Swaddlers · Huggies Little Snugglers","coterie.com · Target · Amazon Subscribe & Save"],
  ["Size 1 diapers (2–3 boxes)","Set up a subscription so you never run out.","m1","Same brand — Coterie or Pampers Swaddlers subscription","Same — set up the subscription"],
  ["Wipes (bulk)","Unscented, water-based. You'll go through thousands.","m1","WaterWipes · Coterie · Honest","Amazon Subscribe & Save · Costco · Target"],
  ["Changing pad + 2 covers","Contoured pad on a dresser is fine — no need for a dedicated changing table. Wipe-clean pads are the upgrade.","m3","Keekaroo Peanut · Hatch Grow (built-in scale)","Amazon · Target"],
  ["Portable changing pad","For the diaper bag and for downstairs.","m3","Skip Hop Pronto","Target · Amazon"],
  ["Diaper pail with refills","Odor-sealing pail is worth it. Keep it next to the changing spot.","m3","Ubbi (steel, takes regular bags) · Munchkin Step","Target · Amazon"],
  ["Diaper cream","One tube of zinc oxide cream plus a barrier balm.","m1","Desitin Maximum Strength · Boudreaux's · Aquaphor","Target · Walgreens"],
  ["Diaper caddy","Diapers, wipes, cream in a tote you can carry room to room.","m3","Parker Baby · Munchkin","Amazon"]
 ]},
 {id:"clothes",em:"👶",title:"Clothing",items:[
  ["Bodysuits / onesies ×8 newborn, ×8 size 0–3","Kimono-style or wide-neck for the early weeks — easier than pulling over the head.","m3","Kyte Baby · Hanna Andersson · Carter's Little Planet","kytebaby.com · Carter's (Foothills, Fort Collins) · Target"],
  ["Footed sleepers with zippers ×6–8","Zippers, not snaps. Two-way zips for night changes are the nice touch.","m3","Kyte Baby · Little Sleepies · Magnetic Me (magnets, no zips)","kytebaby.com · littlesleepies.com · Nordstrom.com"],
  ["Mittens, hats, socks","2 soft hats, 3–4 pairs of socks, scratch mittens for the first weeks.","m3","Kyte Baby · Burt's Bees · Hanna Andersson","Target · Carter's · Clothes Pony (Old Town Fort Collins)"],
  ["Going-home outfit","One newborn and one 0–3 in case baby arrives bigger than expected.","m1","Kyte Baby · Quincy Mae","Clothes Pony · kytebaby.com · Nordstrom.com"],
  ["Baby laundry detergent","Fragrance-free. Wash everything before the due date.","m1","Dreft · Puracy · Dropps","Target · Amazon"],
  ["Layers for the season","Loveland winters: a fleece bunting for the car seat (no puffy coats under the straps) and warm hats.","m1","7AM Enfant Nido or JJ Cole Bundleme (car-seat safe covers)","Nordstrom.com · Amazon"],
  ["Dresser or drawer organizers","Bins by size so you can find things half-asleep.","m3","Skip Hop · mDesign","Target · Amazon"]
 ]},
 {id:"bath",em:"🛁",title:"Bath, health and grooming",items:[
  ["Baby bathtub","A sling or sink-insert style for newborns; sponge baths only until the cord falls off.","m3","Frida Baby 4-in-1 · Stokke Flexi Bath (premium) · Angelcare","Target · Amazon"],
  ["Hooded towels ×3 and washcloths ×8","Bamboo ones are noticeably softer.","m3","Kyte Baby · Natemia","kytebaby.com · Amazon"],
  ["Gentle baby wash and lotion","Fragrance-free. One of each is enough.","m3","Tubby Todd · Aveeno Baby · Cetaphil Baby","Target · tubbytodd.com"],
  ["Digital thermometer","Rectal is the reliable one for infants; a forehead one is convenient later.","m1","Frida Baby Quick-Read Rectal · Braun ThermoScan","Target · Amazon"],
  ["Nasal aspirator","The electric or tube-suction kind beats the bulb.","m1","Frida NoseFrida · Braun electric","Target · Amazon"],
  ["Baby nail file / clippers","Nails grow fast and babies scratch their faces.","m1","Frida NailFrida · Haakaa file","Target · Amazon"],
  ["Infant medicine kit","Saline drops, gas drops, gripe water. Ask the pediatrician before giving anything else.","m1","Little Remedies saline · Mylicon · Mommy's Bliss gripe water","Target · Walgreens · King Soopers"],
  ["Soft-bristle brush and comb","Helps with cradle cap later.","m3","Frida DermaFrida · Safety 1st","Target · Amazon"],
  ["Humidifier","Cool mist for the nursery — Colorado air is dry.","m3","Canopy · Crane · Vicks Filter-Free","Amazon · Target"]
 ]},
 {id:"travel",em:"🚗",title:"Car and getting out",items:[
  ["Infant car seat","Non-negotiable — the hospital won't discharge without one. Choose one that clicks into your stroller. Check expiry dates.","now","Nuna Pipa RX · UPPAbaby Aria · Clek Liing","Nordstrom (Cherry Creek or online) · Pottery Barn Kids · nunababy.com"],
  ["Car seat base ×2","One per vehicle. Get the seat installed and inspected (many fire stations and CPST techs do this free).","m3","Match your seat (Nuna, UPPAbaby, Clek)","Same retailer as the seat"],
  ["Stroller","A full-size modular stroller that takes the car seat now and a bassinet/toddler seat later is the premium route.","now","UPPAbaby Vista V3 · Nuna Mixx Next · Bugaboo Fox 5 · Mockingbird (value)","Nordstrom (try in store, buy online) · uppababy.com · hellomockingbird.com"],
  ["Baby carrier or wrap","A soft structured carrier (with newborn insert) or a stretchy wrap for the first months. Hands-free is a lifesaver.","m3","Ergobaby Omni Breeze · BabyBjörn Mini · Solly wrap","Nordstrom.com · ergobaby.com · sollybaby.com"],
  ["Diaper bag","Backpack style. Stock it in the final month so it's ready.","m3","Dagne Dover Indi · Béis Baby · Freshly Picked","dagnedover.com · Nordstrom.com · beis.com"],
  ["Car mirror and window shades","Rear-facing mirror so you can see baby while driving.","m1","Munchkin Brica · Shynerk","Amazon · Target"],
  ["Stroller accessories","Rain cover, footmuff for cold weather, cup holder.","m1","Brand-matched (UPPAbaby/Nuna/Bugaboo)","Same site as the stroller"]
 ]},
 {id:"home",em:"🏠",title:"Around the house",items:[
  ["Bouncer or baby lounger","Somewhere safe to set baby down while you eat or shower. Supervised use only.","m3","BabyBjörn Bliss bouncer · Snuggle Me Organic · DockATot Deluxe","Nordstrom.com · Amazon · snugglemeorganic.com"],
  ["Play mat / activity gym","For tummy time from the first weeks.","m3","Lovevery Play Gym · Skip Hop","lovevery.com · Target"],
  ["Pacifiers ×4","Two styles. Newborn size.","m1","Philips Avent Soothie · BIBS · Nanobébé","Target · Amazon"],
  ["Muslin blankets ×4","Multipurpose: shade, burp cloth, swaddle in a pinch.","m3","Aden + Anais","Target · Amazon"],
  ["Rocking chair or glider","If not already in the feeding section — one comfy chair somewhere you'll spend hours.","now","See feeding chair pick","See feeding chair"],
  ["Nightlight for nursery and hallway","Warm, dim, motion-activated ones are handy.","m3","Hatch Rest · Vava","Amazon · Target"],
  ["Outlet covers and anchor straps","Not urgent yet, but easy to do while you're setting up the room.","m3","Safety 1st · Wonder Baby","Target · Home Depot"]
 ]},
 {id:"parents",em:"💛",title:"For you two",items:[
  ["Postpartum recovery kit","Peri bottle, pads, witch hazel pads, stool softener, comfortable high-waist underwear. Buy before, not after.","m1","Frida Mom Postpartum Kit · Bodily Care for Birth","fridababy.com · Target · itsbodily.com"],
  ["Meal prep and freezer stock","Freeze 10–15 meals, or set up a meal train / delivery credits. This is the most-thanked item on any list.","m1","Meal Train (free) · Daily Harvest · CookUnity","mealtrain.com (free) · Costco · Daily Harvest"],
  ["Water bottle with straw and snacks","Nursing thirst is real. Keep one at every feeding spot.","m1","Owala FreeSip · Stanley Quencher","Target · Costco"],
  ["Phone charger and long cable by the chair","You'll be sitting there a lot.","m1","Anker 10 ft cable","Amazon"],
  ["Help lined up","Family visits, a postpartum doula, or a house cleaner for the first month. Book now — good ones fill up.","now","DONA International (doula directory) · local postpartum doula groups","dona.org directory · local Facebook parent groups"],
  ["Pediatrician chosen","Interview 1–2 practices now. The hospital will ask who to send records to.","now","Ask friends + check Healthgrades reviews","Your insurer's directory · UCHealth or Banner (Loveland)"],
  ["Insurance and paperwork","Confirm how to add baby to your plan (usually a 30-day window), your leave dates, and hospital pre-registration.","now","Your HR + insurer","Your HR + insurer"],
  ["Infant CPR class","One evening, worth it for both of you.","m3","American Red Cross · American Heart Association","redcross.org · UCHealth classes"],
  ["Birth plan and hospital tour","Tour the hospital, know where to park, pre-register.","m3","Your delivering hospital","Your delivering hospital"],
  ["Install car seat and get it inspected","Do this 3–4 weeks before the due date.","m1","Safe Kids CPST locator · local fire station","safekids.org inspection locator · Loveland Fire"]
 ]},
 {id:"bag",em:"🧳",title:"Hospital bag",items:[
  ["Photo ID, insurance card, birth plan","Plus pediatrician's name and phone.","bag","—","—"],
  ["Comfortable going-home clothes for mom","Loose, soft, dark colors. Slip-on shoes.","bag","Kindred Bravely · Bodily · Lululemon Align","kindredbravely.com · Nordstrom.com"],
  ["Toiletries and lip balm","Hospital air is dry. Hair ties, dry shampoo.","bag","Aquaphor lip · Batiste dry shampoo","Target · Walgreens"],
  ["Phone chargers (long cable), earbuds","Outlets are never where you want them.","bag","Anker","Amazon"],
  ["Snacks and drinks","For both of you — labor and the night after.","bag","Liquid I.V. · granola bars · Honey Stinger","Costco · King Soopers"],
  ["Nursing bra or comfy bra","Plus a robe or zip-up for skin-to-skin.","bag","Kindred Bravely · Bodily robe","kindredbravely.com"],
  ["Pillow and blanket for partner","Partner chairs are not comfortable.","bag","From home","From home"],
  ["Baby's going-home outfit and a swaddle","Two sizes. The hospital supplies diapers, wipes, and hats while you're there.","bag","Kyte Baby · Aden + Anais","kytebaby.com · Target"],
  ["Car seat installed in the car","Not in the trunk — installed and inspected.","bag","—","—"],
  ["Pack it by 36 weeks","Leave it by the door.","bag","—","—"]
 ]}
];
DATA.find(d=>d.id==="sleep").items.push(["Pack 'n play / travel crib", "A second safe sleep spot for downstairs naps, plus it's what baby sleeps in at grandma's or on trips.", "m3", "Guava Lotus · 4moms Breeze · Graco Pack 'n Play", "Amazon · Target · guavafamily.com"]);
DATA.find(d=>d.id==="sleep").items.push(["Baby swing (optional)", "Some babies only settle in motion. Not essential, but many parents call it the sanity-saver.", "m3", "4moms MamaRoo · Graco Soothe My Way", "Amazon · Target"]);
DATA.find(d=>d.id==="feed").items.push(["Hands-free pumping bra", "Holds the pump flanges in place so both hands are free. Makes pumping bearable.", "m1", "Kindred Bravely Sublime · Simple Wishes", "kindredbravely.com · Amazon"]);
DATA.find(d=>d.id==="feed").items.push(["Pump spare parts and flange sizing", "Flanges (the funnel part) come in sizes; the wrong size hurts and reduces output. Get measured and buy a spare set.", "m1", "Your pump's brand · Maymom (aftermarket)", "Your pump brand's site · Amazon"]);
DATA.find(d=>d.id==="feed").items.push(["Dishwasher basket for bottle parts", "Keeps nipples, valves and pump pieces from falling through the dishwasher rack.", "m3", "OXO Tot · Munchkin", "Target · Amazon"]);
DATA.find(d=>d.id==="feed").items.push(["Formula pitcher or dispenser (if using formula regularly)", "Mix a day's worth at once instead of scoop-and-shake at 3am.", "m1", "Dr. Brown's Formula Pitcher · Baby Brezza Formula Pro (premium)", "Amazon · Target"]);
DATA.find(d=>d.id==="feed").items.push(["Vitamin D drops", "Pediatricians recommend them for breastfed babies from birth — ask at your first visit.", "m1", "Carlson Baby's Super Daily D3 · Enfamil D-Vi-Sol", "Amazon · Walgreens"]);
DATA.find(d=>d.id==="diaper").items.push(["Petroleum jelly and gauze (if circumcising)", "For care during healing the first week or so.", "m1", "Vaseline · Aquaphor", "Target · Walgreens"]);
DATA.find(d=>d.id==="diaper").items.push(["Hand sanitizer and pump soap", "One at the changing station, one by the front door for visitors.", "m1", "Purell · Mrs. Meyer's", "Target · Costco"]);
DATA.find(d=>d.id==="clothes").items.push(["A few 3–6 month pieces", "Babies hit this size around 3 months and it sneaks up fast. 4–6 sleepers and onesies to start.", "m1", "Kyte Baby · Carter's", "kytebaby.com · Target · Carter's (Foothills)"]);
DATA.find(d=>d.id==="clothes").items.push(["Laundry hamper for the nursery and stain remover", "Baby laundry is its own daily load. A hamper by the changing station and a spray for spit-up and blowouts.", "m3", "Dreft stain remover · OxiClean Baby", "Target · Amazon"]);
DATA.find(d=>d.id==="bath").items.push(["Cotton rounds and saline for cord/eye care", "For gently cleaning around the umbilical stump and wiping crusty eyes.", "m1", "Any cotton rounds · Little Remedies saline", "Target · Walgreens"]);
DATA.find(d=>d.id==="bath").items.push(["Emergency numbers saved in both phones", "Pediatrician's after-hours nurse line, nearest pediatric ER, Poison Control (1-800-222-1222).", "m1", "—", "—"]);
DATA.find(d=>d.id==="bath").items.push(["Check smoke and CO detectors", "Fresh batteries, and one in or near the nursery.", "m3", "First Alert · Google Nest Protect", "Home Depot · Amazon"]);
DATA.find(d=>d.id==="home").items.push(["Stock the house", "Paper plates and towels, toilet paper, trash bags, coffee, cleaning wipes, pet food, your own medicine cabinet basics.", "m1", "Costco run", "Costco · King Soopers pickup"]);
DATA.find(d=>d.id==="home").items.push(["Grocery delivery or pickup set up", "Create the account and save your regulars now so reordering is two taps.", "m1", "King Soopers pickup · Instacart · Amazon Fresh", "kingsoopers.com · instacart.com"]);
DATA.find(d=>d.id==="home").items.push(["Batteries (AA and AAA)", "Swings, sound machines, monitors, toys — half of it runs on batteries.", "m1", "Amazon Basics · Energizer", "Costco · Amazon"]);
DATA.find(d=>d.id==="parents").items.push(["Pain relievers and prenatal vitamins for mom", "Ibuprofen and acetaminophen for recovery; keep taking prenatals while breastfeeding.", "m1", "Ritual Prenatal · Nature Made · store-brand ibuprofen", "Target · Costco · ritual.com"]);
DATA.find(d=>d.id==="parents").items.push(["Nursing-friendly pajamas and a robe ×2", "Button-front or pull-down tops you can live in for two weeks.", "m1", "Kindred Bravely · Bodily · Hatch", "kindredbravely.com · Nordstrom.com"]);
DATA.find(d=>d.id==="parents").items.push(["Visitor plan agreed", "Decide together now: who visits, when, how long, and that visitors wash hands and are up to date on vaccines.", "m3", "—", "—"]);
DATA.find(d=>d.id==="bag").items.push(["Partner's change of clothes and toiletries", "You may be there 2–3 days.", "bag", "—", "—"]);
DATA.find(d=>d.id==="bag").items.push(["Cash and a list of who to call", "Vending machines, parking. And the short list of people who get the first text.", "bag", "—", "—"]);
