
      "use strict";

      /* ============================================================
         FORM ENDPOINT — PLACEHOLDER, TO BE WIRED UP LATER
         When the A2Z Formspree form is created, replace the URL
         below with the real one (https://formspree.io/f/xxxxxxxx).
         While it still contains "REPLACE_WITH", the pop-up form
         does not send anything: it tells the visitor to call
         instead, so nobody is ever told a message went through
         when it didn't.
         ============================================================ */
      var FORM_ENDPOINT = "https://formspree.io/f/moewejgv";

      var PHONE_DISPLAY = "0434 900 674";
      var PHONE_TEL = "tel:+61434900674";
      var EMAIL = "azwreckers@gmail.com";

      var PHOTOS = [
        { src: "/assets/photo1-tow-suv.webp",    alt: "A silver SUV loaded on the A2Z Wreckers tilt-tray truck at a Perth home", caption: "Loading up a family SUV from a suburban driveway." },
        { src: "/assets/photo5-tow-mazda.webp",  alt: "A sedan being winched onto the A2Z Wreckers tilt tray", caption: "Winching a sedan aboard — no need for it to start or roll freely." },
        { src: "/assets/photo6-tow-suv.webp",    alt: "Another SUV pickup on the A2Z Wreckers tilt tray", caption: "SUVs and 4x4s are an everyday pickup for us." },
        { src: "/assets/photo2-yard-ute.webp",   alt: "Utes lined up at the A2Z Wreckers yard in Cardup", caption: "Utes arriving at the Cardup yard." },
        { src: "/assets/photo4-yard-cars.webp",  alt: "Cars lined up at the A2Z Wreckers yard in Cardup", caption: "Fresh arrivals at the yard, ready for processing." },
        { src: "/assets/photo7-yard-row.webp",   alt: "A row of collected vehicles at the A2Z Wreckers pick-up and drop-off zone", caption: "Our pick-up and drop-off zone at Cardup." },
        { src: "/assets/photo3-yard-wide.webp",  alt: "Wide view of the A2Z Wreckers yard at Cardup with the hills behind", caption: "The yard at Cardup, with room for everything from hatchbacks to machinery." }
      ];

      var SERVICES = [
        { slug: "scrap-car-removal", name: "Scrap Car Removal",
          short: "Old, rusted or end-of-life cars collected and recycled properly.",
          body: "When a car is worth more as scrap than as transport, we take it off your hands. We collect scrap cars from homes, farms, workshops and rental properties, pay you cash on the spot, and make sure the vehicle is drained, dismantled and recycled the right way — metal back into the system, fluids handled safely, nothing dumped.",
          points: ["Cash paid when we pick up, not weeks later", "Running or not — it doesn't need to start", "We handle the paperwork side with you", "Eco-friendly dismantling and metal recycling"] },
        { slug: "cash-for-cars", name: "Cash for Cars",
          short: "Straightforward cash offers for cars in any condition.",
          body: "Got a car you just want gone and paid for? One call gets you a firm cash offer based on the make, model, year and condition. If you're happy with the number, we book a pickup time that suits you, hand over the cash when we arrive, and tow the car away free. No haggling at the gate, no fees appearing later.",
          points: ["Firm offer over the phone before we come out", "Same-day pickup in most southern suburbs", "Cash in hand before the car goes on the truck", "No advertising, no tyre-kickers, no waiting"] },
        { slug: "truck-removal", name: "Truck Removal",
          short: "Light and medium trucks removed, running or not.",
          body: "Old work trucks take up serious space. We remove light and medium trucks — tray backs, tippers, cab chassis and box trucks — whether they've got a blown motor, a failed gearbox or just too many kilometres on them. Our tilt tray and towing gear handles most rigid trucks, and we'll talk through access before we come so pickup day is painless.",
          points: ["Tray backs, tippers and cab chassis", "Dead engines and gearboxes are fine", "Fleet and workshop clear-outs welcome", "Free towing from your yard or site"] },
        { slug: "4x4-removal", name: "4x4 & SUV Removal",
          short: "LandCruisers, Patrols, Hiluxes and family SUVs — any state.",
          body: "Four-wheel drives work hard in WA and plenty of them end their days with a cooked motor, rust from beach work or an insurance write-off. We buy and remove 4x4s and SUVs in any condition — complete, damaged, unregistered or not running — and pay cash based on what the vehicle is, not just its scrap weight.",
          points: ["All major 4x4 and SUV models", "Accident-damaged and written-off vehicles", "Beach-rusted and farm-worked utes and wagons", "Cash offers that reflect the vehicle, not just the metal"] },
        { slug: "van-removal", name: "Van Removal",
          short: "Work vans, people movers and campers collected free.",
          body: "From tired tradie vans to family people movers that have done their last school run, we remove vans of all sizes. Ex-fleet, high-kilometre, damaged or deregistered — if it's in your driveway or warehouse and you want the space back, we'll collect it and pay cash for it.",
          points: ["Tradie vans, couriers and people movers", "Ex-fleet and high-kilometre vans welcome", "Camper conversions and fit-outs no problem", "Warehouse and depot pickups"] },
        { slug: "bus-removal", name: "Bus Removal",
          short: "Mini buses and coasters removed from sites and depots.",
          body: "Buses are big, awkward and expensive to move — which is exactly why people call us. We remove mini buses, coasters and small coaches that are retired, damaged or no longer roadworthy. Tell us the size and where it's parked and we'll organise the right gear to shift it without drama.",
          points: ["Mini buses, coasters and small coaches", "Retired school, church and community buses", "Site and depot clearances", "We organise the heavy towing gear"] },
        { slug: "machinery-removal", name: "Machinery Removal",
          short: "Farm and site machinery cleared and carted away.",
          body: "Dead machinery rusting in the corner of a block is money sitting still. We remove farm machinery, site equipment, forklifts, generators and similar gear, and pay for the scrap value in it. Around Cardup and the rural fringe we do a lot of this — big blocks, bigger clean-ups, no fuss.",
          points: ["Tractors, implements and farm gear", "Forklifts, generators and site equipment", "Rural and acreage pickups a specialty", "Multiple items cleared in one visit"] },
        { slug: "mining-machinery-removal", name: "Mining Machinery Removal",
          short: "Retired mining and earthmoving gear, assessed on site.",
          body: "Retired mining machinery and earthmoving equipment is heavy, specialised and usually parked somewhere awkward. We assess mining and civil gear on site, give you a clear offer for it, and organise the transport to move it. If you've got gear coming off a project or out of a yard, talk to us before you pay someone to haul it away.",
          points: ["Earthmoving and civil equipment", "On-site assessment and a clear offer", "Transport organised for oversize gear", "Yard and project clean-ups"] },
        { slug: "boat-removal", name: "Boat Removal",
          short: "Old boats and trailers taken away, on or off the trailer.",
          body: "That boat that hasn't seen water in five years is taking up half the driveway. We remove old boats — on their trailers or without — including damaged, sun-cooked and project boats that never got finished. If the trailer is part of the deal, we'll take the lot in one go.",
          points: ["Fibreglass and aluminium boats", "On or off the trailer", "Damaged and unfinished project boats", "Boat and trailer taken together"] },
        { slug: "caravan-removal", name: "Caravan Removal",
          short: "Old caravans and camper trailers removed from blocks and parks.",
          body: "Old caravans are hard to sell and harder to move. We remove caravans and camper trailers in any condition — hail-damaged, water-damaged, unregistered or simply past it — from homes, farms, storage yards and caravan parks, and pay cash for the ones with value in them.",
          points: ["Caravans and camper trailers, any age", "Hail, water and accident damage OK", "Farm, storage and park pickups", "We handle the towing — you just open the gate"] },
        { slug: "scrap-metal-removal", name: "Scrap Metal Removal",
          short: "Bulk scrap metal cleared from farms, workshops and sites.",
          body: "Clearing a property or workshop? We collect bulk scrap metal — old fencing, roofing iron, machinery steel, whitegoods and mixed loads — and pay for it by what's actually there. It beats paying for a skip, and it beats looking at the pile for another year.",
          points: ["Farm and workshop clean-outs", "Roofing iron, fencing and structural steel", "Whitegoods and mixed metal loads", "Paid for your scrap instead of paying for a skip"] },
        { slug: "unregistered-car-removal", name: "Unregistered Car Removal",
          short: "No rego, no plates, no roadworthy — still worth cash.",
          body: "An unregistered car can't be driven to a buyer, which makes selling it privately a headache. We buy unregistered cars as they sit — expired rego, plates handed in, or never registered in your name — and we'll walk you through the simple paperwork so the transfer is clean for everyone.",
          points: ["Expired rego or no plates — fine by us", "You don't need to move it anywhere", "Straightforward paperwork, done with you", "Cash paid at pickup"] },
        { slug: "damaged-car-removal", name: "Damaged Car Removal",
          short: "Accident-damaged and written-off cars collected fast.",
          body: "After an accident, the last thing you need is a damaged car sitting in the driveway while you argue with insurers. We remove accident-damaged cars, hail-damaged cars and statutory write-offs, pay cash for them, and tow them away free — often the same day you call, once you're ready to let it go.",
          points: ["Accident and hail damage", "Repairable and statutory write-offs", "Holding-yard and panel-shop pickups", "Fast pickup once your claim is sorted"] },
        { slug: "free-towing", name: "Free Towing",
          short: "Every vehicle we buy is towed away free. No exceptions.",
          body: "Towing is where a good offer quietly turns into a bad one with some buyers — a fee here, a charge there. With us it's simple: if we buy your vehicle, we tow it away free. The offer we make on the phone is the amount you get, and the truck, the driver and the loading are all on us.",
          points: ["Free towing on every vehicle we buy", "Tilt-tray loading — no dragging or damage to your driveway", "The phone offer is the amount you receive", "Perth metro and the rural fringe"] },
        { slug: "free-car-removal", name: "Free Car Removal Perth",
          short: "Free collection across Perth & Peel — cash paid, no towing charges.",
          body: "Free car removal means exactly that at A2Z Wreckers: we come to you anywhere in Perth metro or Peel, pay you cash for the vehicle, and tow it away at no charge. There is no call-out fee, no loading fee and nothing deducted from the offer we make on the phone. Driveways in Armadale, acreage in Serpentine, apartment car parks in the city — if the vehicle is complete and yours to sell, collection is free.",
          points: ["No towing, call-out or loading charges — ever", "Cash offer agreed on the phone is cash received", "Running, damaged, unregistered or written off", "Perth metro and Peel, Mon–Sat 7am–7pm"] },
        { slug: "car-wreckers", name: "Car Wreckers Perth",
          short: "Perth car wreckers based in Cardup — whole vehicles bought and recycled.",
          body: "As Perth car wreckers based on Norman Road in Cardup, we buy whole vehicles of every make and condition, collect them free, and process them properly at our yard: fluids drained and handled safely, batteries removed for recycling, and metal returned to the recycling stream. We buy cars, utes, 4x4s, vans, trucks, buses, boats, caravans and machinery. One thing we do not do is sell parts to the public — whole vehicles only, bought for cash.",
          points: ["Whole vehicles bought for cash, any condition", "Fluids and batteries handled for recycling", "Free collection across Perth and Peel", "We buy vehicles — we do not sell parts"] },
      ];

      var MAKES = [
        { slug: "toyota", name: "Toyota", models: "Corolla, Camry, Hilux, LandCruiser, Prado, RAV4, Kluger",
          body: "Toyotas are the most common vehicles we collect, and for good reason — half of Perth seems to own one. We buy and remove Corollas and Camrys with tired motors, Hiluxes that have done a decade on site, LandCruisers and Prados in any state, and RAV4s and Klugers that have finished family duty. Running, damaged or deregistered, your Toyota is worth a call." },
        { slug: "holden", name: "Holden", models: "Commodore, Cruze, Captiva, Colorado, Barina, Astra",
          body: "With Holden gone from the new-car market, plenty of Commodores, Cruzes and Captivas are reaching the end of the road. We remove Holdens every week — V6 Commodores with timing-chain troubles, Colorados worked hard on site, Captivas with electrical gremlins. Whatever badge it wears and whatever state it's in, we'll make you an offer." },
        { slug: "ford", name: "Ford", models: "Falcon, Ranger, Territory, Focus, Fiesta, Escape",
          body: "Falcons, Rangers and Territorys are Perth staples, and we take them all. Blown head gasket in the Falcon? Ranger with a gearbox that's given up? Territory that's failed rego? We pay cash for Fords in any condition and tow them away free, so you can stop paying to keep a car you can't use." },
        { slug: "mazda", name: "Mazda", models: "Mazda 3, Mazda 6, CX-5, CX-3, BT-50",
          body: "Mazda 3s and 6s are everywhere in Perth, and CX-5s aren't far behind. When the repair quote costs more than the car is worth, that's where we come in. We buy Mazdas with engine, gearbox and accident damage, plus BT-50 utes that have done their time on the tools. One call and it's gone, with cash in your pocket." },
        { slug: "nissan", name: "Nissan", models: "Navara, Patrol, X-Trail, Pulsar, Dualis, Pathfinder",
          body: "Navaras and Patrols work hard in WA — towing, touring and beach work all take their toll. We remove Nissans of every kind: work-worn Navaras, Patrols with big kilometres, X-Trails and Pathfinders that have finished family service, and Pulsars that have simply run out of road. Any condition, any age, cash paid." },
        { slug: "hyundai", name: "Hyundai", models: "i30, Elantra, Tucson, Santa Fe, Getz, Accent",
          body: "Hyundais make great runabouts, but when an i30 or Tucson needs a repair worth more than the car, it's time to move it on. We buy Hyundais in any condition — accident damage, mechanical failure, unregistered or just unwanted — and collect them free from anywhere in the metro area." },
        { slug: "mitsubishi", name: "Mitsubishi", models: "Lancer, Pajero, Triton, Outlander, ASX, Magna",
          body: "Pajeros and Tritons are favourites out our way, and Lancers and Outlanders fill Perth's driveways. We remove Mitsubishis in any shape — Tritons off the farm, Pajeros off the beach tracks, Magnas that have been sitting for years. If it's got a Mitsubishi badge and you want it gone, we'll pay cash and take it away." },
        { slug: "honda", name: "Honda", models: "Civic, Accord, CR-V, Jazz, Odyssey",
          body: "Hondas run forever — until they don't. When your Civic, Accord or CR-V finally needs more spent on it than it makes sense to spend, call us. We buy Hondas in any condition, including accident-damaged and unregistered cars, and the towing is always free." },
        { slug: "subaru", name: "Subaru", models: "Forester, Outback, Impreza, Liberty, XV",
          body: "Foresters and Outbacks are everywhere south of the river, and we collect plenty of them — head-gasket jobs, CVT troubles, hail damage and write-offs included. Whatever Subaru you've got and whatever's wrong with it, we'll give you a straight cash offer and come and get it." },
        { slug: "kia", name: "Kia", models: "Cerato, Rio, Sportage, Sorento, Carnival",
          body: "Kias have flooded Perth's roads over the last fifteen years, which means plenty are now reaching the end of their run. Ceratos, Rios, Sportages, Sorentos and Carnivals — running or not, damaged or deregistered — we buy them for cash and remove them free." }        ,
        { slug: "volkswagen", name: "Volkswagen", models: "Golf, Polo, Tiguan, Amarok, Transporter, Passat",
          body: "Volkswagens hold their value well — until a DSG gearbox, timing chain or electrical fault turns a Golf or Tiguan into an expensive driveway ornament. Amarok utes that have worked hard and Transporters at the end of fleet life are regular pickups for us too. We buy Volkswagens in any condition across Perth, pay cash on collection, and tow free." },
        { slug: "bmw", name: "BMW", models: "3 Series, 5 Series, X3, X5, 1 Series, X1",
          body: "A BMW repair quote can end a car's life faster than any accident. When a 3 Series, X5 or 1 Series needs more spent on it than it is worth, we will price it honestly as a complete vehicle and collect it free. Accident-damaged, unregistered, not running or simply unwanted — cash paid before it goes on the truck." },
        { slug: "mercedes-benz", name: "Mercedes-Benz", models: "C-Class, E-Class, A-Class, GLC, Sprinter, Vito",
          body: "From C-Class sedans with electrical gremlins to Sprinter and Vito vans at the end of a hard working life, we buy Mercedes-Benz vehicles across Perth in any condition. Tell us the model, year and what has failed, and we will give you a firm cash offer on the phone — collection is free, and you are paid before we load up." }
      ];

      /* Every suburb below carries its OWN contact write-up, written for
         that suburb — different words, different local details, on every
         single page. Nothing here is copy-pasted between suburbs. */
      var SUBURBS = [
        /* ---------------- South — home turf around Cardup ---------------- */
        { slug: "cardup", name: "Cardup", postcode: "6122", region: "south", wiki: "https://en.wikipedia.org/wiki/Cardup,_Western_Australia",
          note: "Cardup is home. Our yard is on Norman Road, so pickups here are about as local as it gets — from the small acreage blocks along Soldiers Road to the properties backing onto the South Western Highway.",
          contact: "You're basically our neighbours, so let's keep it simple. If there's an old ute behind the shed, a car that stopped running months ago, or a paddock full of gear you want gone, ring us on 0434 900 674 and tell us where on the block it is. We're five minutes away — we'll come out, pay you cash, and winch it onto the truck. No towing fee, no mucking around." },
        { slug: "byford", name: "Byford", postcode: "6122", region: "south", wiki: "https://en.wikipedia.org/wiki/Byford,_Western_Australia",
          note: "Byford has grown fast — The Glades and the estates off Abernethy Road are full of families, and full of second cars that have quietly died in driveways. The older rural blocks along South Western Highway keep us busy too.",
          contact: "Building in The Glades and inherited a dead car in the deal? Or on an older block down the highway with a couple of wrecks the council's started eyeing off? Give us a call on 0434 900 674. Tell us the make and roughly what's wrong with it, we'll give you a number on the spot, and if you like it we'll book a time — most Byford pickups happen the same day or the next." },
        { slug: "mundijong", name: "Mundijong", postcode: "6123", region: "south", wiki: "https://en.wikipedia.org/wiki/Mundijong,_Western_Australia",
          note: "Mundijong is proper semi-rural country — big blocks, sheds full of gear, and usually a vehicle or two that hasn't moved since the last rego ran out. We collect from Paterson Street through to the Whitby Falls side of town.",
          contact: "Out here a dead car tends to become part of the landscape, and we get it — moving it yourself is a trailer, a mate and a whole Saturday. Skip all that. Call 0434 900 674, describe what's sitting where, and we'll bring the tilt tray out to you. Cash in your hand before we load, and we'll take the old machinery at the same time if you want it gone too." },
        { slug: "serpentine", name: "Serpentine", postcode: "6125", region: "south", wiki: "https://en.wikipedia.org/wiki/Serpentine,_Western_Australia",
          note: "From the Falls Road tourist strip to the farming properties along the South Western Highway, Serpentine vehicles tend to live hard lives — and end up parked under trees for years. We collect from Serpentine.",
          contact: "If you've got family coming to stay and a rusting wreck by the fence is ruining the view of the hills, that's our cue. Ring 0434 900 674 and tell us what it is and how long it's been sitting. Sunk into soft ground? Flat tyres? We've winched out worse. You'll get a straight cash offer and a pickup time that suits you, not us." },
        { slug: "jarrahdale", name: "Jarrahdale", postcode: "6124", region: "south", wiki: "https://en.wikipedia.org/wiki/Jarrahdale,_Western_Australia",
          note: "Jarrahdale's hills, gravel driveways and hobby farms are no place for a standard tow — but our tilt tray handles them fine. We collect from Jarrahdale Road properties and the streets around the old mill town.",
          contact: "Steep block, gravel drive, car that hasn't turned a wheel since winter? That's a normal Tuesday for us. Call us on 0434 900 674 and have a chat about access — we'll ask a couple of questions about the driveway, then come prepared. You get paid in cash when we arrive, and the old girl's gone before lunch most days." },
        { slug: "oakford", name: "Oakford", postcode: "6121", region: "south", wiki: "https://en.wikipedia.org/wiki/Oakford,_Western_Australia",
          note: "Oakford is horse country — big acreage along Thomas Road, agistment properties and lifestyle blocks where a dead vehicle or float tends to hide behind the stables. We know the area well because it's ten minutes from our gate.",
          contact: "Horse people have enough to do without organising a tow truck. If there's a car, ute or float on your Oakford block that needs to go, one call to 0434 900 674 sorts it. Tell us where it's parked and how the access is, we'll give you a cash figure on the phone, and we'll turn up when we said we would — cash first, then we load." },
        { slug: "armadale", name: "Armadale", postcode: "6112", region: "south", wiki: "https://en.wikipedia.org/wiki/Armadale,_Western_Australia",
          note: "Armadale is the hub of the south-east corridor — from the Jull Street shops and the station precinct to the newer estates climbing the hills, we collect vehicles right across Armadale.",
          contact: "Whether it's a Commodore that's failed its last rego inspection or a second car the kids left behind when they moved out, we make it easy. Phone 0434 900 674, tell us the car and the street, and we'll give you an honest offer straight away. We work around your hours — early morning before work or after you get home, we'll fit in." },
        { slug: "kelmscott", name: "Kelmscott", postcode: "6111", region: "south", wiki: "https://en.wikipedia.org/wiki/Kelmscott,_Western_Australia",
          note: "Kelmscott sits where Albany Highway meets the hills — older homes on big blocks, plenty of carports hiding cars that stopped being worth fixing a long time ago. From the streets around Kelmscott Plaza and the station to the bigger blocks towards Clifton Hills and Mt Nasura, we collect sedans, wagons, utes and 4WDs that have sat out a few winters — flat tyres, dead batteries and expired rego included.",
          contact: "Kelmscott locals, if there's a car under the carport that you walk past every day thinking 'I really need to deal with that' — today's the day. Give us a bell on 0434 900 674. We'll ask what it is, where it's parked, and give you a cash price then and there. Hills-edge driveways don't scare us; the tilt tray does the hard work. Have photo ID and any ownership papers ready, clear personal gear out of the cabin, and tell us about steep driveways, locked gates or a car boxed in behind a boat or caravan so we bring the right gear first trip. We run Kelmscott together with nearby <a href=\"/area/armadale\">Armadale</a>, <a href=\"/area/gosnells\">Gosnells</a> and <a href=\"/area/maddington\">Maddington</a> pickups, so scheduling is usually straightforward Monday to Saturday." },
        { slug: "gosnells", name: "Gosnells", postcode: "6110", region: "south", wiki: "https://en.wikipedia.org/wiki/Gosnells,_Western_Australia",
          note: "Gosnells is one of our busiest suburbs — big residential area, lots of older vehicles, and plenty of rental properties where a tenant has left a car behind. Albany Highway runs straight through and so do we.",
          contact: "Landlords and property managers in Gosnells: an abandoned car on a vacant rental is a problem we solve fast, and we'll help with the paperwork side. Homeowners, same deal — call 0434 900 674, tell us what you're looking at, and we'll give you a price and a pickup time. Cash paid, car gone, problem over." },
        { slug: "thornlie", name: "Thornlie", postcode: "6108", region: "south", wiki: "https://en.wikipedia.org/wiki/Thornlie,_Western_Australia",
          note: "Thornlie's established streets and family homes mean lots of second and third cars — and when the third car dies, it tends to sit on the verge or the front lawn. We collect vehicles from Thornlie.",
          contact: "If the neighbours have started making comments about the car on your front lawn, let's fix that this week. Call 0434 900 674 and tell us the make and model — you'll have a cash offer in a couple of minutes. We can usually be in Thornlie within a day, and verge pickups are no drama as long as we can get the tray in front of it." },
        { slug: "canning-vale", name: "Canning Vale", postcode: "6155", region: "south", wiki: "https://en.wikipedia.org/wiki/Canning_Vale,_Western_Australia",
          note: "Canning Vale mixes family estates with a serious industrial area along Bannister and Ranford Roads — so we collect everything here from dead family wagons to ex-fleet vans and work utes.",
          contact: "Running a workshop or warehouse in the Canning Vale industrial area with dead vehicles clogging the yard? We clear commercial sites as happily as driveways. And if it's the family car at home that's given up, same number: 0434 900 674. Tell us what it is, get your offer, and pick a time — we'll be in and out without disrupting the day." },
        { slug: "southern-river", name: "Southern River", postcode: "6110", region: "south", wiki: "https://en.wikipedia.org/wiki/Southern_River,_Western_Australia",
          note: "Southern River still has that semi-rural feel in pockets — acreage blocks and kennel country alongside the new estates — and the vehicles match: farm utes, horse floats and cars that have been 'about to be fixed' for years.",
          contact: "Be honest — that ute behind the shed isn't getting fixed, is it? We say it with love; half our Southern River pickups start exactly that way. Ring us on 0434 900 674, tell us what's out there, and we'll price the lot. We can clear the ute, the float and the scrap pile in one go if you want your weekends back." },
        { slug: "harrisdale", name: "Harrisdale", postcode: "6112", region: "south", wiki: "https://en.wikipedia.org/wiki/Harrisdale,_Western_Australia",
          note: "Harrisdale is one of Perth's newer suburbs — young families, neat streets, and a surprising number of older first cars and hand-me-downs that have reached the end. Nicholson Road is the main road through it.",
          contact: "New suburb, old car problems. If your runabout has copped a repair quote bigger than its value, don't throw good money after bad — call 0434 900 674 and find out what it's worth to us instead. We'll give you a fair cash figure on the phone and collect from your driveway, usually within a day or two." },
        { slug: "piara-waters", name: "Piara Waters", postcode: "6112", region: "south", wiki: "https://en.wikipedia.org/wiki/Piara_Waters,_Western_Australia",
          note: "Piara Waters keeps growing along Armadale Road, and with young families moving in, older cars get replaced — and the old ones need somewhere to go. That's us.",
          contact: "Upgraded the family car and the old one's still in the driveway with the rego lapsed? Don't list it and spend three weekends dealing with strangers. One call to 0434 900 674, a couple of details about the car, and you'll have a cash offer and a pickup time. We'll even work around school runs and nap times — just tell us when suits." },
        { slug: "forrestdale", name: "Forrestdale", postcode: "6112", region: "south", wiki: "https://en.wikipedia.org/wiki/Forrestdale,_Western_Australia",
          note: "Forrestdale is a mix of lakeside blocks, market gardens and industrial land along Armadale Road. We collect vehicles and machinery here from both homes and businesses.",
          contact: "Forrestdale locals know a vehicle left outside near the lake doesn't age gracefully. If yours has gone past saving, call us on 0434 900 674 before the rust makes it worthless — even as scrap, a complete car is worth more than a stripped one. Business owners: we clear dead forklifts and yard vehicles too, just ask." },
        { slug: "wandi", name: "Wandi", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Wandi,_Western_Australia",
          note: "Wandi's rural-residential blocks along Anketell Road are classic A2Z country — room for sheds, room for projects, and room for a few vehicles that never quite got finished.",
          contact: "Project car that's been 'next winter's job' for six winters? We won't judge — we'll pay you for it. Call 0434 900 674 and tell us what's in the shed and what's in the paddock. We'll price everything in one go and bring a truck that can handle a soft block after rain. Cash on the day, space back by the weekend." },
        { slug: "aubin-grove", name: "Aubin Grove", postcode: "6164", region: "south", wiki: "https://en.wikipedia.org/wiki/Aubin_Grove,_Western_Australia",
          note: "Aubin Grove's neat family streets around Lyon Road and the train station are commuter country — and when the station car dies, it dies in the driveway for everyone to see.",
          contact: "If the neighbours can see it, so can we — let's get it moved. We collect from Aubin Grove, so pickups here are quick to arrange. Ring 0434 900 674, tell us the car and its story, and we'll give you a cash offer on the spot. Most people are surprised how painless it is; the hardest part is finding the keys." },
        { slug: "success", name: "Success", postcode: "6164", region: "south", wiki: "https://en.wikipedia.org/wiki/Success,_Western_Australia",
          note: "Success wraps around Cockburn Gateway and Beeliar Drive — big shopping runs, busy families, and driveways where the old car gets parked up 'just in case' and never moves again.",
          contact: "Keeping a dead car 'just in case' costs you rego, insurance and a parking spot. Turn it into cash instead: call 0434 900 674 and tell us what it is. We'll make you an offer on the phone, and if it works for you we'll collect from anywhere in Success — home, work, even the Gateway car park if it's conked out there." },
        { slug: "cockburn-central", name: "Cockburn Central", postcode: "6164", region: "south", wiki: "https://en.wikipedia.org/wiki/Cockburn_Central,_Western_Australia",
          note: "Apartments, townhouses and the train station precinct make Cockburn Central a different kind of pickup — strata rules, underground car parks and limited street access. We've handled them all.",
          contact: "Strata on your back about an unregistered car in the visitors' bay? We deal with that more often than you'd think. Call 0434 900 674 and tell us the access situation — basement, tight street, boom gate — and we'll plan the pickup so it's quick and quiet. Body corporates love us; we turn up, pay you, and the car's gone the same visit." },
        { slug: "jandakot", name: "Jandakot", postcode: "6164", region: "south", wiki: "https://en.wikipedia.org/wiki/Jandakot,_Western_Australia",
          note: "Jandakot is Perth's aviation and logistics heartland — airport precinct, warehouses and freight yards around Karel Avenue, with homes scattered through the southern end. Commercial clear-outs are our bread and butter here.",
          contact: "If you're running a yard or workshop around Jandakot airport and dead vehicles are eating into your hardstand, we can clear them in bulk — vans, utes, trucks, even forklifts. Homeowners in the residential pockets, you're covered too. One number for the lot: 0434 900 674. We'll assess, offer, and schedule around your operation." },
        { slug: "bibra-lake", name: "Bibra Lake", postcode: "6163", region: "south", wiki: "https://en.wikipedia.org/wiki/Bibra_Lake,_Western_Australia",
          note: "Bibra Lake blends the lake and bushland with a big industrial area along Progress Drive. We pick up from both — family cars at home, and dead fleet vehicles from the industrial estates.",
          contact: "Working in the Bibra Lake industrial area with a couple of dead vehicles out the back? Or at home near the lake with a car that's become a garden feature? Either way, 0434 900 674 is the call. Tell us what you've got and where it sits, we'll give you a cash price, and we'll collect at a time that doesn't clash with deliveries or school runs." },
        { slug: "spearwood", name: "Spearwood", postcode: "6163", region: "south", wiki: "https://en.wikipedia.org/wiki/Spearwood,_Western_Australia",
          note: "Spearwood's market-garden roots mean big blocks and sheds, plus established family streets. Vehicles here tend to be kept a long time — which means when they stop, they really stop.",
          contact: "Spearwood families keep cars forever, and we respect that — but when the mechanic says it's not worth fixing, he's probably right. Call us on 0434 900 674 and we'll tell you honestly what it's worth as it sits. If you like the number, we'll collect from anywhere in Spearwood, cash in hand, and you can put it towards the next one." },
        { slug: "hamilton-hill", name: "Hamilton Hill", postcode: "6163", region: "south", wiki: "https://en.wikipedia.org/wiki/Hamilton_Hill,_Western_Australia",
          note: "Hamilton Hill is old Freo territory — character homes, battleaxe blocks and laneway access that keeps tow drivers honest. We know the streets and we bring the right truck for them.",
          contact: "Tight block? Rear laneway? Car wedged behind the house since the reno started? Hamilton Hill throws up all of it, and we plan for it. Ring 0434 900 674, describe the access honestly — photos help if you want to send them after we talk — and we'll bring the gear to get it out cleanly. Cash paid before we load, like always." },
        { slug: "fremantle", name: "Fremantle", postcode: "6160", region: "south", wiki: "https://en.wikipedia.org/wiki/Fremantle",
          note: "Freo's heritage streets, port workers' cottages and apartment blocks make for some of our trickiest — and most interesting — pickups. Narrow streets are fine; we've done plenty.",
          contact: "Fremantle parking is precious, so a dead car squatting in a street spot or a share-house driveway helps nobody. Call 0434 900 674 and we'll sort it — we know which streets need an early start and which car parks need a phone call first. You'll get a straight cash offer and a pickup that doesn't block the whole street for an hour." },
        { slug: "kwinana", name: "Kwinana Town Centre", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Kwinana_Town_Centre,_Western_Australia",
          note: "Kwinana is industry country — the refinery strip, the CBH grain terminal and thousands of shift workers whose utes and runabouts live hard lives. We collect right across the Kwinana area, from the town centre to Kwinana Beach.",
          contact: "Shift worker with a ute that's finally given up between night shifts? We get your schedule — tell us when you're actually awake and home, and we'll work to it. Call 0434 900 674 for a cash offer on whatever's in the driveway. Industrial sites too: dead yard vehicles and forklifts around the strip are regular work for us." },
        { slug: "parmelia", name: "Parmelia", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Parmelia,_Western_Australia",
          note: "Parmelia is one of Kwinana's original suburbs — established homes, working families, and cars that get driven until they genuinely can't be driven any more.",
          contact: "When a Parmelia car dies, it usually dies properly — motor, gearbox or both. Good news: that doesn't make it worthless to us. Ring 0434 900 674, tell us the make and what's failed, and we'll price it as a complete vehicle, which is always worth more than people expect. Cash at pickup, free tow, done." },
        { slug: "medina", name: "Medina", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Medina,_Western_Australia",
          note: "Medina is Kwinana's oldest suburb, with post-war homes on generous blocks — generous enough that plenty of them hold a spare car or two that haven't turned a wheel in years.",
          contact: "That car down the side of the house in Medina — the one the grass is growing through — is worth cash, not a council notice. Call us on 0434 900 674 and we'll come and get it. Long grass, flat tyres, no keys: all normal. You just need to be there when we arrive; we'll handle the rest and pay you on the spot." },
        { slug: "bertram", name: "Bertram", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Bertram,_Western_Australia",
          note: "Bertram's newer estates near the Kwinana freeway are family territory — and when the second car dies, it sits in the driveway of a house where every metre matters.",
          contact: "Bertram driveways aren't built for storing dead cars. If yours is taking up the spot the boat or the kids' bikes should have, call 0434 900 674. We'll give you a cash offer over the phone and collect quickly — Bertram's close to our Cardup yard, so same-day pickup is on the cards most days." },
        { slug: "wellard", name: "Wellard", postcode: "6170", region: "south", wiki: "https://en.wikipedia.org/wiki/Wellard,_Western_Australia",
          note: "Wellard's village-style estate around the train station is full of young families — and young families get through cars. We collect from Wellard, station car park breakdowns included.",
          contact: "Car died at Wellard station and now it's costing you stress every time you walk past it? One call fixes it: 0434 900 674. Tell us where it's parked and what's wrong, we'll make a cash offer, and we'll meet you there with the truck. Home pickups are just as easy — you pick the time, we bring the cash." },
        { slug: "baldivis", name: "Baldivis", postcode: "6171", region: "south", wiki: "https://en.wikipedia.org/wiki/Baldivis,_Western_Australia",
          note: "Baldivis has exploded — master-planned estates on Safety Bay Road and rural blocks out towards Karnup. New-estate driveways and five-acre blocks both produce dead vehicles; we clear both kinds.",
          contact: "On an estate block in Baldivis with a dead car the body corporate would love to see gone? Or out on acreage with a whole collection? Either way, start with 0434 900 674. We'll ask a few questions, give you a proper cash figure — not a guess — and book a pickup. For the rural blocks, tell us about gate access and we'll come ready." },
        { slug: "rockingham", name: "Rockingham", postcode: "6168", region: "south", wiki: "https://en.wikipedia.org/wiki/Rockingham,_Western_Australia",
          note: "Rockingham is the biggest centre in the south — beachfront along Rockingham Beach Road, shopping on Read Street, and suburbs full of boats, 4x4s and family cars. We collect vehicles right across Rockingham.",
          contact: "Rockingham locals: whether it's the beach 4x4 that's finally rusted through, the family wagon with a blown motor, or the boat-and-trailer combo that hasn't floated in years, we take the lot. Call 0434 900 674, tell us what you're clearing out, and we'll price it properly. We're down your way constantly, so pickup times are flexible." },
        { slug: "safety-bay", name: "Safety Bay", postcode: "6169", region: "south", wiki: "https://en.wikipedia.org/wiki/Safety_Bay,_Western_Australia",
          note: "Safety Bay's beachside streets are beautiful — and brutal on cars. Salt air eats vehicles here faster than anywhere else we service, which is why we collect so many rusted-out cars and boat trailers in the area.",
          contact: "Salt air wins in the end, Safety Bay. If your car's gone crunchy around the arches and the mechanic's shaking his head, call 0434 900 674 before it gets worse — a complete rusted car is still worth real cash to us. Boat trailers seized solid? We'll take the boat and trailer together and save you two problems at once." },
        { slug: "waikiki", name: "Waikiki", postcode: "6169", region: "south", wiki: "https://en.wikipedia.org/wiki/Waikiki,_Western_Australia",
          note: "Waikiki's family streets between Safety Bay Road and the coast hold plenty of ageing cars — retiree runabouts, kids' first cars, and boats that see the water less every year.",
          contact: "Helping Mum or Dad downsize in Waikiki and there's a second car that hasn't moved since the last service sticker expired? We handle those gently — no rush, no pressure, just a fair cash offer and a tidy pickup. Call 0434 900 674 when the family's ready, and we'll take care of the car and the paperwork with you." },
        { slug: "port-kennedy", name: "Port Kennedy", postcode: "6172", region: "south", wiki: "https://en.wikipedia.org/wiki/Port_Kennedy,_Western_Australia",
          note: "Port Kennedy is a quiet coastal pocket with a scientific park on one side and the beach on the other. Cars here live outdoors, and the sea breeze does its work — we collect the results.",
          contact: "Port Kennedy might be quiet, but we collect there too — it's not far down Ennis Avenue from our side of town. If you've got a car, ute or boat that's past its best, ring 0434 900 674 for a cash offer. Tell us about driveway access and we'll book you in; most Port Kennedy pickups are done within a couple of days." },
        { slug: "secret-harbour", name: "Secret Harbour", postcode: "6173", region: "south", wiki: "https://en.wikipedia.org/wiki/Secret_Harbour,_Western_Australia",
          note: "Secret Harbour's surf-side estates are full of active families — which means 4x4s, wagons and learner cars getting worked hard, and eventually worn out.",
          contact: "Learner car given up in Secret Harbour? Or the family wagon's repair quote just came back scary? Before you pay it, call 0434 900 674 and hear what the car's worth to us in cash. Plenty of locals find the numbers closer than they expected — and our pickup is free, fast, and doesn't involve a Saturday of strangers test-driving your problem." },
        { slug: "golden-bay", name: "Golden Bay", postcode: "6174", region: "south", wiki: "https://en.wikipedia.org/wiki/Golden_Bay,_Western_Australia",
          note: "Golden Bay is a small, tight-knit coastal suburb where everyone knows whose car is whose — including the one that hasn't moved in a year. We collect vehicles from Golden Bay.",
          contact: "In a suburb Golden Bay's size, a dead car on the verge is basically public art. Let's retire it: call 0434 900 674, tell us what it is, and we'll give you a cash figure on the phone. We collect from Golden Bay, so we can usually pick yours up within days — cash paid, verge clear." },
        { slug: "singleton", name: "Singleton", postcode: "6175", region: "south", wiki: "https://en.wikipedia.org/wiki/Singleton,_Western_Australia",
          note: "Singleton sits on Mandurah Road at the southern edge of the metro area — semi-rural blocks, beach access, and the last stop before Mandurah. Distance is no issue; we're down that way all the time.",
          contact: "Singleton's a bit further out, but don't let that put you off — we collect from Singleton, same as everywhere else we cover. Ring 0434 900 674, tell us what's on the block, and we'll give you the same cash offer and free towing we'd give someone in Cardup. No 'travel fees', ever." },
        { slug: "mandurah", name: "Mandurah", postcode: "6210", region: "south", wiki: "https://en.wikipedia.org/wiki/Mandurah",
          note: "Mandurah is the south's second city — foreshore apartments, canal homes, retirement villages and sprawling suburbs. We collect vehicles across greater Mandurah, from Halls Head to Meadow Springs.",
          contact: "Canal home in Mandurah with a boat and a car both past their prime? Retiree runabout that only does the shops run — or used to? We cover the whole Mandurah area and we'll happily price a car-and-boat clear-out in one visit. Call 0434 900 674, tell us the suburb and the vehicles, and we'll take it from there." },
        { slug: "pinjarra", name: "Pinjarra", postcode: "6208", region: "south", wiki: "https://en.wikipedia.org/wiki/Pinjarra,_Western_Australia",
          note: "Pinjarra is farming and horse country on the Murray River — big properties, older vehicles, and machinery that's worked a lifetime. It's at the southern end of the country we cover and one of our favourite places to work.",
          contact: "Pinjarra properties tend to accumulate vehicles the way sheds accumulate everything else. If you're doing a clean-out — cars, utes, a tractor, the scrap pile — call 0434 900 674 and describe the lot. We'll come out, price it all fairly in cash, and clear the lot. Farm clean-outs are genuinely our favourite jobs." }
      ];

      SUBURBS.push(
        /* ---------------- Central & East ---------------- */
        { slug: "perth", name: "Perth CBD", postcode: "6000", region: "central", wiki: "https://en.wikipedia.org/wiki/Perth",
          note: "City pickups need planning — apartment car parks, office basements and loading docks. We collect vehicles from the Perth CBD and inner city with the access sorted before we arrive.",
          contact: "Car stuck in a city apartment car park with the rego expired and the strata sending letters? That's a phone call, not a crisis. Ring 0434 900 674, tell us the building and the parking situation, and we'll arrange a pickup that keeps the building manager happy. You'll get your cash offer upfront — the only surprise is how easy it turns out to be." },
        { slug: "victoria-park", name: "Victoria Park", postcode: "6100", region: "central", wiki: "https://en.wikipedia.org/wiki/Victoria_Park,_Western_Australia",
          note: "Vic Park's Albany Highway café strip and character streets hide plenty of older cars in rear lanes and carports. We collect across Victoria Park and East Victoria Park.",
          contact: "If your car's tucked down a rear lane in Vic Park and hasn't run since before the last café on the strip changed hands, we can still get it out. Call 0434 900 674 and talk us through the access — lane width, gate, anything tight. We'll bring the right setup, pay you cash, and have it gone without tearing up the fence." },
        { slug: "belmont", name: "Belmont", postcode: "6104", region: "central", wiki: "https://en.wikipedia.org/wiki/Belmont,_Western_Australia",
          note: "Belmont mixes family homes with the big commercial strips along Great Eastern Highway — we collect private cars here, and dead fleet vehicles from businesses along the highway.",
          contact: "Belmont business owners: dead delivery vans and utes behind the workshop are costing you space every week. Homeowners: that car on the front lawn isn't getting better with time. Both problems end with one call to 0434 900 674. We'll price what you've got, honestly and in cash, and collect when it suits your day." },
        { slug: "cannington", name: "Cannington", postcode: "6107", region: "central", wiki: "https://en.wikipedia.org/wiki/Cannington,_Western_Australia",
          note: "Cannington is a working hub — Carousel shopping, the Albany Highway car yards, and dense residential streets. Vehicles die here in driveways, at work, and occasionally in the Carousel car park itself.",
          contact: "Car expired in the Carousel car park? It happens more than you'd think, and we can meet you there with the tilt tray. At home it's even simpler. Call 0434 900 674, tell us the make, model and what's wrong, and you'll have a cash offer in minutes. Cannington is close to our southern base, so pickups are prompt." },
        { slug: "beckenham", name: "Beckenham", postcode: "6107", region: "central", wiki: "https://en.wikipedia.org/wiki/Beckenham,_Western_Australia",
          note: "Beckenham's a small, older suburb near the Kenwick Link — quiet streets, generous blocks, and a fair share of long-term 'spare' cars that have become permanent fixtures.",
          contact: "Beckenham's blocks are big enough to hide a dead car for years — until you want the space for a shed, a granny flat or just your weekends back. Ring 0434 900 674 and tell us what's parked where. We'll give you a cash price over the phone and bring the truck out; flat tyres and missing keys are all part of a normal day for us." },
        { slug: "maddington", name: "Maddington", postcode: "6109", region: "central", wiki: "https://en.wikipedia.org/wiki/Maddington,_Western_Australia",
          note: "Maddington has a big industrial area along Kelvin Road plus sprawling residential streets. We do both kinds of work here: workshop clear-outs and driveway pickups. Between Albany Highway, Tonkin Highway and the streets around Maddington Central, the jobs range from a single dead ute at home to rows of customer cars a workshop needs gone before the lease inspection.",
          contact: "Kelvin Road workshops: if dead customer cars or parts vehicles are piling up out the back, we can clear the lot and put cash in the till instead of rent on wasted space. Residents, same offer at home. Call 0434 900 674, list what you've got, and we'll price the whole lot in one conversation. For a home pickup, photo ID and proof of ownership are all we need on the day; workshops just need the owner's go-ahead for each vehicle. Keys help but locked, keyless and wheel-less cars still load by winch. Maddington pairs with <a href=\"/area/kenwick\">Kenwick</a>, <a href=\"/area/gosnells\">Gosnells</a> and <a href=\"/area/kelmscott\">Kelmscott</a> on our south-eastern run." },
        { slug: "kenwick", name: "Kenwick", postcode: "6107", region: "central", wiki: "https://en.wikipedia.org/wiki/Kenwick,_Western_Australia",
          note: "Kenwick's industrial pockets and semi-rural edges along Welshpool Road produce exactly our kind of work — old utes, machinery, and cars that have been sitting on blocks, literally.",
          contact: "Got a Kenwick property where the vehicles outnumber the working ones? Let's fix the ratio. Call 0434 900 674 and walk us through what's there — cars, utes, that forklift that hasn't forked anything in years. We'll price it all, pay cash, and clear it in one organised visit. You might be surprised what the pile's worth." },
        { slug: "wattle-grove", name: "Wattle Grove", postcode: "6107", region: "central", wiki: "https://en.wikipedia.org/wiki/Wattle_Grove,_Western_Australia",
          note: "Wattle Grove's semi-rural blocks at the foot of the hills — horse properties, nurseries and acreage homes — are prime territory for stored vehicles and machinery that needs clearing.",
          contact: "Wattle Grove blocks have room for everything, which is how three dead cars happen. If you're selling up, cleaning up, or just sick of looking at them, ring 0434 900 674. We'll come out, walk the block with you (by phone description is fine too), price every vehicle and bit of machinery, and clear the lot for cash." },
        { slug: "forrestfield", name: "Forrestfield", postcode: "6058", region: "central", wiki: "https://en.wikipedia.org/wiki/Forrestfield,_Western_Australia",
          note: "Forrestfield sits by the airport freight precinct and the hills — truck yards, transport depots and family homes. Heavy vehicles and work utes are common pickups here.",
          contact: "Transport and logistics folks in Forrestfield: retired yard trucks and dead forklifts are our specialty, and we'll assess them on site. Families in the residential streets: your dead car gets the same treatment — a real cash offer and free towing. Either way it starts with 0434 900 674 and a two-minute conversation." },
        { slug: "high-wycombe", name: "High Wycombe", postcode: "6057", region: "central", wiki: "https://en.wikipedia.org/wiki/High_Wycombe,_Western_Australia",
          note: "High Wycombe's big blocks and industrial edges along Abernethy Road mean plenty of stored vehicles, project cars and machinery. The hills backdrop is nice; the rusting wreck in the yard, less so.",
          contact: "Project car in High Wycombe that's officially become a parts car? Sell it to the people who'll actually use it that way. Call 0434 900 674, tell us the model and what's been taken off it already, and we'll price it fairly — honesty about condition gets you the best offer. Complete cars get the best money, so call before you strip it." },
        { slug: "midland", name: "Midland", postcode: "6056", region: "central", wiki: "https://en.wikipedia.org/wiki/Midland,_Western_Australia",
          note: "Midland is the east's big hub — the old railway workshops, Midland Gate, and suburbs of working families. We collect across Midland and up into the Swan Valley fringe.",
          contact: "Midland's a working town and its cars work hard too. When yours calls it quits, call us on 0434 900 674 — we'll give you a cash offer that treats it as a vehicle, not just a tonne of steel. Workshop and yard clearances around the old railway precinct are welcome too; the bigger the pile, the better we like it." },
        { slug: "guildford", name: "Guildford", postcode: "6055", region: "central", wiki: "https://en.wikipedia.org/wiki/Guildford,_Western_Australia",
          note: "Guildford's heritage streets and antique shops come with older homes and older cars. Pickups here sometimes need a gentle touch — narrow streets, heritage fences, tight gates.",
          contact: "We know Guildford's streets weren't designed for tilt trays, so we plan these pickups properly. Call 0434 900 674 and tell us about the street and the gate; we'll time it early, bring the right truck, and get your car out without a scratch on the picket fence. Cash paid on the spot, as always." },
        { slug: "bassendean", name: "Bassendean", postcode: "6054", region: "central", wiki: "https://en.wikipedia.org/wiki/Bassendean",
          note: "Bassendean's riverside streets and industrial strip along Collier Road give us a mix of family-car pickups and commercial work. Either way, we collect from Bassendean.",
          contact: "Whether it's the family wagon at home in Bassendean or dead vehicles at a Collier Road business, the process is the same: call 0434 900 674, describe what you've got, get a cash offer, pick a time. We don't charge for towing and we don't chip the price down when we arrive — the offer is the offer." },
        { slug: "bayswater", name: "Bayswater", postcode: "6053", region: "central", wiki: "https://en.wikipedia.org/wiki/Bayswater,_Western_Australia",
          note: "Bayswater blends riverside homes with a serious industrial area along Whatley Crescent. We collect cars from driveways here and clear vehicles from workshops and factories.",
          contact: "Whatley Crescent businesses: dead courtesy cars, retired vans and accident leftovers — we'll clear them and pay cash for the privilege. Bayswater homeowners, you're on the same deal. One call to 0434 900 674 covers it; tell us how many vehicles and where they are, and we'll schedule a pickup that doesn't disrupt the workday." },
        { slug: "morley", name: "Morley", postcode: "6062", region: "central", wiki: "https://en.wikipedia.org/wiki/Morley,_Western_Australia",
          note: "Morley is one of Perth's biggest residential suburbs — the Galleria, Coventry markets, and street after street of family homes with second cars ageing in carports.",
          contact: "Morley's carports hold some of Perth's most optimistic 'I'll fix it one day' cars. If yours has crossed into 'it's costing me money sitting there', call 0434 900 674. We'll give you a cash figure in a couple of minutes and collect from anywhere in Morley — usually within a day or two of your call." },
        { slug: "balcatta", name: "Balcatta", postcode: "6021", region: "central", wiki: "https://en.wikipedia.org/wiki/Balcatta",
          note: "Balcatta is workshop country — panel shops, mechanics and factories along Balcatta Road and Erindale Road. Commercial vehicle clear-outs are the main game here.",
          contact: "Balcatta workshop owners, this one's for you: write-offs your customers never collected, parts cars you've finished with, the ute that died in the yard. We buy the lot, pay cash, and clear your space in one visit. Call 0434 900 674 with a rough list and we'll price it over the phone. Regulars get looked after first — just ask." },
        { slug: "osborne-park", name: "Osborne Park", postcode: "6017", region: "central", wiki: "https://en.wikipedia.org/wiki/Osborne_Park,_Western_Australia",
          note: "Osborne Park is Perth's car-yard and commercial strip heartland — Scarborough Beach Road is wall-to-wall automotive. Yards, workshops and warehouses here cycle through vehicles constantly.",
          contact: "In the trade in Osborne Park and got dead stock, hail cars or trade-ins that aren't worth retailing? We buy them in bulk, pay fast, and clear them on your schedule. Private sellers in the residential pockets get the same service at home. Call 0434 900 674 and tell us what needs to go — we speak fluent car-yard." },

        /* ---------------- North ---------------- */
        { slug: "joondalup", name: "Joondalup", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Joondalup",
          note: "Joondalup is the north's city centre — Lakeside shopping, the hospital and university precincts, and suburbs full of family cars. Yes, we collect this far north — Joondalup is part of the area we cover.",
          contact: "Joondalup locals sometimes assume a Cardup-based wrecker won't come this far — we do. Call 0434 900 674, get your cash offer, and we'll arrange your pickup, usually within a couple of days. The offer and the free towing are exactly the same as they'd be five minutes from our yard." },
        { slug: "wanneroo", name: "Wanneroo", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Wanneroo",
          note: "Wanneroo mixes town centre, market gardens and acreage along Wanneroo Road. Big blocks mean big clean-outs — cars, utes, machinery and scrap, all in a day's work for us up here.",
          contact: "Wanneroo property owners: if the back block has become a vehicle museum, we'll buy the whole exhibition. Call 0434 900 674 and describe what's out there — the more complete the vehicles, the better the cash. We'll bring the right truck and clear it properly. Town-centre homes get the same deal for a single car." },
        { slug: "landsdale", name: "Landsdale", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Landsdale,_Western_Australia",
          note: "Landsdale's industrial estates and newer housing sit side by side. We clear dead vehicles from businesses along Gnangara Road and collect cars from the residential streets behind them.",
          contact: "Landsdale businesses with dead yard vehicles, and residents with a dead car out front — one number handles both: 0434 900 674. Tell us what it is and where it sits, we'll give you a firm cash offer, and we'll come and collect it. No travel surcharges, no towing fees, no nonsense." },
        { slug: "neerabup", name: "Neerabup", postcode: "6031", region: "north", wiki: "https://en.wikipedia.org/wiki/Neerabup,_Western_Australia",
          note: "Neerabup's industrial area along Flynn Road and the rural blocks around it are heavy-vehicle territory — trucks, machinery and gear that's worked hard and finished harder.",
          contact: "Got retired gear sitting in a Neerabup yard — a truck that won't be re-registered, machinery off its last job? We assess heavy stuff on site and pay proper money for it. Call 0434 900 674 with the details and we'll arrange a look. Domestic pickups on the rural blocks are welcome too; nothing's too far or too heavy to at least discuss." },
        { slug: "butler", name: "Butler", postcode: "6036", region: "north", wiki: "https://en.wikipedia.org/wiki/Butler,_Western_Australia",
          note: "Butler's coastal estates around Brighton are young-family country, at the northern end of the area we cover. We collect up here, so distance costs you nothing.",
          contact: "Butler families: don't pay a local premium just because we're based down south. We collect from Butler at no extra cost — free towing means free. Call 0434 900 674 for your cash offer; if the timing needs to fit school and work, tell us and we'll plan around it." },
        { slug: "clarkson", name: "Clarkson", postcode: "6030", region: "north", wiki: "https://en.wikipedia.org/wiki/Clarkson,_Western_Australia",
          note: "Clarkson's established estates near the train station are full of working families and the honest, high-kilometre cars that come with that. When they stop, we collect them.",
          contact: "Clarkson commuters: if the station car has finally refused to start one time too many, don't push it home — call 0434 900 674 from the car park if you like. We'll make you a cash offer on the spot and arrange collection from the station or your driveway, whichever's easier. Rego lapsed while you decided? Doesn't matter to us." },
        { slug: "ellenbrook", name: "Ellenbrook", postcode: "6069", region: "north", wiki: "https://en.wikipedia.org/wiki/Ellenbrook,_Western_Australia",
          note: "Ellenbrook is a city in itself out on the Gnangara Road edge — thousands of families, and a steady stream of first cars, family wagons and work utes reaching the end of the line.",
          contact: "We collect from Ellenbrook — call 0434 900 674, take your cash offer, and we'll arrange your pickup, usually within a few days. First cars that didn't survive their first year, wagons that did a decade of school runs: we take them all, pay cash, and tow free." },
        { slug: "aveley", name: "Aveley", postcode: "6069", region: "north", wiki: "https://en.wikipedia.org/wiki/Aveley,_Western_Australia",
          note: "Aveley's estates back onto the Swan Valley — new homes, young families, and trade utes that get replaced as businesses grow. We collect vehicles from Aveley.",
          contact: "Aveley tradies upgrading the ute, or families clearing the old runabout before the new one arrives: call 0434 900 674 and we'll time our pickup to your delivery day if you like — old one out, new one in, driveway never double-booked. Cash for the old vehicle goes straight towards the new one. Simple as that." }
      );

      SUBURBS.push(
        /* ---------------- North — coastal corridor ---------------- */
        { slug: "alkimos", name: "Alkimos", postcode: "6038", region: "north", wiki: "https://en.wikipedia.org/wiki/Alkimos,_Western_Australia",
          note: "Alkimos is one of the newest suburbs on the northern coast — Shorehaven and the estates spreading out from Marmion Avenue, full of young families still unpacking. The cars here aren't old, but written-off and hail-damaged ones turn up plenty.",
          contact: "New suburb, same old problem: a car that's not worth fixing taking up the garage you need for actual stuff. Alkimos is a fair way from Cardup, but we collect up here too, so call 0434 900 674, get your cash offer over the phone, and we'll arrange your pickup — free towing, like everywhere else." },
        { slug: "yanchep", name: "Yanchep", postcode: "6035", region: "north", wiki: "https://en.wikipedia.org/wiki/Yanchep",
          note: "Yanchep's lagoon, the national park and the old townsite give it a holiday feel, but locals live real lives here — and their cars clock up serious kilometres commuting down Wanneroo Road and the freeway.",
          contact: "Yanchep cars work hard for their living, and when one finally gives up, getting it to a buyer is the last thing you want to organise. Ring us on 0434 900 674 instead. Tell us what it is and where it's parked, take the cash offer if it suits, and we'll come and collect it — you don't lift a finger beyond opening the gate." },
        { slug: "two-rocks", name: "Two Rocks", postcode: "6037", region: "north", wiki: "https://en.wikipedia.org/wiki/Two_Rocks",
          note: "Two Rocks is the quiet marina village at the top of the metro — King Neptune still watching over the shops, boats in every second driveway, and salt air doing its slow work on anything metal left outside.",
          contact: "Between the boats, the trailers and the beach 4x4s, Two Rocks driveways hold a lot of metal — and some of it hasn't moved in a long while. If yours is in that category, call 0434 900 674. We'll price cars, boats and trailers together if you're clearing out, and we collect up this way, so pickup won't take long to arrange." },
        { slug: "mindarie", name: "Mindarie", postcode: "6030", region: "north", wiki: "https://en.wikipedia.org/wiki/Mindarie,_Western_Australia",
          note: "Mindarie wraps around its marina — boardwalks, cafés and some of the north's nicest homes. Behind the tidy streets there's the usual mix of second cars, project utes and runabouts that have quietly stopped running.",
          contact: "Mindarie might look polished, but we still collect plenty of vehicles here — the boat owner's old tow ute, the runabout that failed rego, the project that stalled. One call to 0434 900 674 gets you a proper cash offer, and we'll time the pickup to suit you. We collect from Mindarie and the northern beaches suburbs around it." },
        { slug: "merriwa", name: "Merriwa", postcode: "6030", region: "north", wiki: "https://en.wikipedia.org/wiki/Merriwa,_Western_Australia",
          note: "Merriwa is one of the older pockets in the Clarkson area — established homes, big blocks by modern standards, and plenty of long-serving family cars reaching the end of a long life.",
          contact: "If the car in Merriwa has served the family faithfully and finally stopped, we'll give it a decent send-off — and pay you cash for it. Call 0434 900 674, tell us the make and what's wrong, and we'll make you an offer on the spot. We're around Clarkson and Quinns constantly, so collection is quick to organise." },
        { slug: "quinns-rocks", name: "Quinns Rocks", postcode: "6030", region: "north", wiki: "https://en.wikipedia.org/wiki/Quinns_Rocks,_Western_Australia",
          note: "Quinns Rocks started as a beach shack settlement and still has that laid-back coastal feel — older homes, sandy streets down to the beach, and sea air that rusts cars faster than owners expect.",
          contact: "Quinns locals know the drill: the beach life is great, the salt air is not. When the rust wins or the motor gives up, ring 0434 900 674 and find out what your car is worth to us as a complete vehicle — it's more than you'd think, even crunchy around the edges. We'll collect from anywhere in Quinns." },
        { slug: "ridgewood", name: "Ridgewood", postcode: "6030", region: "north", wiki: "https://en.wikipedia.org/wiki/Ridgewood,_Western_Australia",
          note: "Ridgewood is a neat, established estate suburb tucked between Clarkson and Merriwa — family homes, parks everywhere, and driveways where the second car does the school and station runs until it can't any more.",
          contact: "Second car carked it in Ridgewood? Before you spend a weekend writing an ad and fielding lowball messages, call 0434 900 674. Two minutes, a couple of details about the car, and you'll have a firm cash offer. If you take it, we collect — usually within a few days — and the driveway's yours again." },
        { slug: "banksia-grove", name: "Banksia Grove", postcode: "6031", region: "north", wiki: "https://en.wikipedia.org/wiki/Banksia_Grove,_Western_Australia",
          note: "Banksia Grove has grown from a quiet estate into a suburb in its own right off Joondalup Drive — new homes, young families, and a steady turnover of first cars and hand-me-downs.",
          contact: "Growing suburb, growing families, and cars getting upgraded all the time in Banksia Grove. When the old one needs to go, skip the marketplace circus: call 0434 900 674, tell us what it is, and we'll give you a cash figure then and there. We collect from Banksia Grove, so it won't drag on." },
        { slug: "carabooda", name: "Carabooda", postcode: "6033", region: "north", wiki: "https://en.wikipedia.org/wiki/Carabooda,_Western_Australia",
          note: "Carabooda is rural country along Wanneroo Road — market gardens, nurseries and big blocks where vehicles and machinery accumulate behind sheds and under pepper trees.",
          contact: "Carabooda blocks are exactly the kind we like clearing: an old ute here, a dead tractor there, a car that's been donating parts for years. Call 0434 900 674 and describe the whole lot — we'll price everything in one conversation and bring a truck that can handle a working rural block. Cash for the lot, cleared in one visit where we can." },
        { slug: "eglinton", name: "Eglinton", postcode: "6034", region: "north", wiki: "https://en.wikipedia.org/wiki/Eglinton,_Western_Australia",
          note: "Eglinton is brand-new coastal suburb territory — estates rising between Alkimos and Yanchep, tradie utes everywhere, and the odd damaged or written-off car from the building years.",
          contact: "Building or just moved in around Eglinton and there's a vehicle that didn't survive the move — or a work ute that's done its last site? Call us on 0434 900 674. We'll give you a cash offer over the phone and come and collect it. New suburb doesn't mean you have to look at a dead car every day." },
        { slug: "jindalee", name: "Jindalee", postcode: "6036", region: "north", wiki: "https://en.wikipedia.org/wiki/Jindalee,_Western_Australia",
          note: "Jindalee's coastal streets around the Eden Beach estate are as tidy as the north gets — which makes a dead car in the driveway stand out all the more. Boats and beach 4x4s feature heavily here too.",
          contact: "In Jindalee, a car that hasn't moved in months is basically a neighbourhood landmark. Let's retire it properly: ring 0434 900 674, tell us the make and its story, and we'll give you a straight cash offer. We collect along this stretch of coast, and boats and trailers can go at the same time if you're clearing the lot." },
        { slug: "tapping", name: "Tapping", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Tapping,_Western_Australia",
          note: "Tapping sits on the Joondalup Drive edge of Wanneroo — neat family estates, easy freeway access, and plenty of commuter cars that rack up huge kilometres before they give up.",
          contact: "Tapping commuters put serious kays on their cars, and when the repair quote finally outweighs the car, that's our cue. Call 0434 900 674 for a cash offer based on the actual vehicle — not just scrap weight — and we'll collect it from your driveway. No towing fee, no price games when we arrive." },
        { slug: "carramar", name: "Carramar", postcode: "6031", region: "north", wiki: "https://en.wikipedia.org/wiki/Carramar,_Western_Australia",
          note: "Carramar is the golf-course estate suburb — leafy streets around the fairways, bigger blocks, and homes where the third car or the boat lives down the side of the house.",
          contact: "Things tucked down the side of Carramar houses have a way of staying there for years. If one of them has wheels and you want it gone, call 0434 900 674. Tell us honestly what it is and what state it's in — that gets you the best offer — and we'll arrange a pickup that suits the street and your schedule." },
        { slug: "ashby", name: "Ashby", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Ashby,_Western_Australia",
          note: "Ashby is a small, quiet pocket right by the Wanneroo town centre — handy to everything, with established homes and the usual collection of ageing second cars.",
          contact: "Small suburb, quick service: We collect from Ashby, so a pickup here is easy to arrange. If you've got a car that's stopped earning its keep, ring 0434 900 674, get your cash offer, and pick a day. We'll be in and out in under an hour, cash paid before the car moves." },
        { slug: "hocking", name: "Hocking", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Hocking,_Western_Australia",
          note: "Hocking's family streets feed into the Wanneroo town centre, and its driveways hold the full life cycle of cars — first cars, family wagons, and the ones the kids left behind when they moved out.",
          contact: "Kids moved out of the Hocking family home and left a car behind? Join the club — we collect those every month. Call 0434 900 674 and tell us what's sitting there; if it's registered to someone else or the paperwork's fuzzy, we'll talk you through what's needed. Cash offer first, pickup when you're ready." },
        { slug: "pearsall", name: "Pearsall", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Pearsall,_Western_Australia",
          note: "Pearsall is one of the Wanneroo area's newer family suburbs — neat estates, busy school runs, and cars that get replaced as families grow out of them.",
          contact: "Outgrown the car in Pearsall, or has it outgrown its welcome? Either way, one call to 0434 900 674 turns it into cash without the strangers-in-your-driveway routine. Tell us the make, model and condition, take the offer if it works, and we'll come and collect it." },
        { slug: "madeley", name: "Madeley", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Madeley,_Western_Australia",
          note: "Madeley wraps around the Kingsway shopping and sporting precinct — busy family suburb where weekends are for sport, not for selling a car that doesn't run.",
          contact: "Madeley weekends are busy enough without adding 'sell the dead car' to the list. Hand it to us: call 0434 900 674, spend two minutes describing the vehicle, and you'll have a cash offer and a pickup time that fits around the sport run. We load it, we pay you, you get your Saturday back." },
        { slug: "darch", name: "Darch", postcode: "6065", region: "north", wiki: "https://en.wikipedia.org/wiki/Darch,_Western_Australia",
          note: "Darch is an established family suburb on the Landsdale side of Wanneroo — quiet streets, good-sized blocks, and garages that often hold a car being kept 'just in case'.",
          contact: "The 'just in case' car in Darch — when did it last actually get used? If the honest answer is 'ages ago', turn it into money instead of a storage problem. Ring 0434 900 674 for a cash offer on the spot. We'll collect from Darch and the towing costs you nothing." },
        { slug: "gnangara", name: "Gnangara", postcode: "6072", region: "north", wiki: "https://en.wikipedia.org/wiki/Gnangara,_Western_Australia",
          note: "Gnangara is semi-rural — big blocks off Gnangara Road, horse properties, nurseries and the pine plantation on its doorstep. Vehicles here live outdoors and work hard.",
          contact: "Gnangara properties collect vehicles the way the pines collect needles. Cars, utes, machinery, the boat that hasn't floated since the kids were small — call 0434 900 674 and walk us through what's on the block. We'll price the lot in cash and clear the lot properly. Soft ground and long driveways are all in a day's work for us." },
        { slug: "jandabup", name: "Jandabup", postcode: "6072", region: "north", wiki: "https://en.wikipedia.org/wiki/Jandabup,_Western_Australia",
          note: "Jandabup is market-garden and lifestyle-block country north of Wanneroo — quiet roads, working properties, and sheds that hold decades of accumulated vehicles and gear.",
          contact: "Doing a Jandabup clean-out, or settling a property and the vehicles are part of the job? Call 0434 900 674 early in the process — we'll come out, price every vehicle and piece of machinery on the place, and clear them to your timetable. Farm clean-outs are some of our favourite work, and we pay cash for what's there." },
        { slug: "mariginiup", name: "Mariginiup", postcode: "6078", region: "north", wiki: "https://en.wikipedia.org/wiki/Mariginiup,_Western_Australia",
          note: "Mariginiup's lakes and rural blocks east of Lake Joondalup are horse and hobby-farm country — floats, utes and old cars parked up around stables and sheds.",
          contact: "Mariginiup horse people: the float that hasn't floated a horse in years and the ute that's retired to paddock duty are worth cash, not just space. Ring 0434 900 674, describe what's where on the block, and we'll price it all. We bring the tilt tray out to you and pay before we load — same deal as anywhere." },
        { slug: "pinjar", name: "Pinjar", postcode: "6078", region: "north", wiki: "https://en.wikipedia.org/wiki/Pinjar,_Western_Australia",
          note: "Pinjar is plantation and rural country at the metro's north-eastern edge — big properties, dirt-road access in places, and vehicles that end their days well out of sight of the road.",
          contact: "Out in Pinjar, a dead vehicle can sit unnoticed for a decade — until you sell, subdivide or just want the block tidy. Call 0434 900 674 and tell us what's out there and how the access is. We'll winch out whatever's sunk or seized, and pay you cash for it. Distance and dirt roads don't scare us." },
        { slug: "alexander-heights", name: "Alexander Heights", postcode: "6064", region: "north", wiki: "https://en.wikipedia.org/wiki/Alexander_Heights,_Western_Australia",
          note: "Alexander Heights is a settled, leafy suburb off Hepburn Avenue — families who've been there for decades, and cars that have been with them nearly as long.",
          contact: "Long-term Alexander Heights locals tend to keep cars until they truly can't go on — we respect the loyalty, and we'll pay proper cash when the time comes. Call 0434 900 674, tell us the car and what's finally failed, and we'll make an offer that treats it as a vehicle, not a problem. Pickup from your driveway, usually within days." },
        { slug: "marangaroo", name: "Marangaroo", postcode: "6064", region: "north", wiki: "https://en.wikipedia.org/wiki/Marangaroo,_Western_Australia",
          note: "Marangaroo wraps around its golf course — established homes, quiet streets, and plenty of garages holding a spare car that stopped being spare a while ago.",
          contact: "If the spare car in Marangaroo is now just the car that blocks the garage, let's convert it back into space and money. Ring 0434 900 674 for a cash offer — two minutes on the phone is all it takes — and we'll come and collect it. Rego expired while you decided? Makes no difference to us." },
        { slug: "girrawheen", name: "Girrawheen", postcode: "6064", region: "north", wiki: "https://en.wikipedia.org/wiki/Girrawheen,_Western_Australia",
          note: "Girrawheen is one of the north's most established suburbs — older homes on decent blocks, honest working cars, and more than a few that have stopped working altogether.",
          contact: "Girrawheen cars get driven until they drop, and when they drop, they drop in the driveway. We make the next step painless: call 0434 900 674, tell us what it is, get a cash offer in minutes, and we'll come and winch it away — no keys, no rego, no worries. The offer we make is the amount you get." },
        { slug: "koondoola", name: "Koondoola", postcode: "6064", region: "north", wiki: "https://en.wikipedia.org/wiki/Koondoola,_Western_Australia",
          note: "Koondoola sits against its big bushland reserve — quiet, green, established — with family homes whose driveways hold the usual mix of runners and non-runners.",
          contact: "Got a non-runner in Koondoola spoiling an otherwise peaceful street? Call 0434 900 674 and we'll fix that. Tell us the make and condition, take the cash offer if it suits, and we'll arrange the pickup. Free towing, cash on the day, and your weekends stay yours." },
        { slug: "warwick", name: "Warwick", postcode: "6024", region: "north", wiki: "https://en.wikipedia.org/wiki/Warwick,_Western_Australia",
          note: "Warwick centres on its train station and the cinema and shopping strip on Beach Road — a commuter suburb where the station car is a way of life, until it isn't.",
          contact: "Station car died at Warwick — or worse, died at home the morning you needed it? Don't push it anywhere. Call 0434 900 674, describe it, and we'll make you a cash offer on the phone. We can collect from the driveway or meet you at the station car park; either way the towing's free and the cash is real." },
        { slug: "greenwood", name: "Greenwood", postcode: "6024", region: "north", wiki: "https://en.wikipedia.org/wiki/Greenwood,_Western_Australia",
          note: "Greenwood is classic seventies suburbia — brick homes, big street trees, and garages that have housed the same family's cars for forty years. Some of those cars are still in there.",
          contact: "Greenwood garages hide some of Perth's longest-serving 'one day' projects. If one day has officially become never, call 0434 900 674 — we'll price the car as it sits, complete cars especially, and get it out of the garage without drama. Cash paid on pickup, and we do the heavy lifting, literally." },
        { slug: "kingsley", name: "Kingsley", postcode: "6026", region: "north", wiki: "https://en.wikipedia.org/wiki/Kingsley,_Western_Australia",
          note: "Kingsley backs onto Lake Goollelal and Yellagonga parkland — a green, settled suburb where families stay put and cars age gracefully in carports until they don't age at all.",
          contact: "Kingsley car under the carport with the battery flat since last winter? That's our bread and butter. Ring 0434 900 674, tell us what it is and how long it's sat, and we'll give you a fair cash figure. We'll winch it out from under the carport — flat tyres and all." }
      );

      SUBURBS.push(
        /* ---------------- North — beachside & inner north ---------------- */
        { slug: "woodvale", name: "Woodvale", postcode: "6026", region: "north", wiki: "https://en.wikipedia.org/wiki/Woodvale,_Western_Australia",
          note: "Woodvale's leafy streets sit between Kingsley and Wanneroo Road — family homes, good schools, and the usual story of a second car that's been demoted to driveway ornament.",
          contact: "Driveway ornaments don't pay rent in Woodvale — but they can pay you. Call 0434 900 674, tell us what the car is and what's wrong with it, and we'll give you a cash offer straight away. If it works for you, we'll collect within days and you'll have your driveway and your money. Simple as it should be." },
        { slug: "craigie", name: "Craigie", postcode: "6025", region: "north", wiki: "https://en.wikipedia.org/wiki/Craigie,_Western_Australia",
          note: "Craigie is a settled beachside-adjacent suburb — the leisure centre, quiet streets, and homes where cars are kept a long time and driven until the repair quotes start beating the car's value.",
          contact: "When the Craigie mechanic's quote is bigger than the car, ring us before you decide: 0434 900 674. We'll tell you what the car's worth to us in cash, collected free from your place. Plenty of people find it's a better deal than they expected — and it definitely beats another year of rego on a car you can't drive." },
        { slug: "hillarys", name: "Hillarys", postcode: "6025", region: "north", wiki: "https://en.wikipedia.org/wiki/Hillarys,_Western_Australia",
          note: "Hillarys is the boat harbour suburb — Sorrento Quay, big family homes, and more boats, jet skis and tow vehicles per street than anywhere else in the north.",
          contact: "Hillarys driveways hold serious gear: boats that don't float any more, trailers with seized bearings, 4x4s worn out by boat ramps and beach work. We take the lot. Call 0434 900 674, describe what you're clearing, and we'll price it all in one conversation and collect the lot." },
        { slug: "padbury", name: "Padbury", postcode: "6025", region: "north", wiki: "https://en.wikipedia.org/wiki/Padbury,_Western_Australia",
          note: "Padbury is an easygoing family suburb between Hepburn Avenue and the coast — established homes whose carports have sheltered the same cars through a couple of decades of Perth summers.",
          contact: "Padbury carports shelter some very patient owners. If patience has run out and the car hasn't run in months, call 0434 900 674 — we'll make a cash offer on the phone and come and get it. Under a carport, down a driveway, doesn't matter: the winch does the work and you get paid before we load." },
        { slug: "kallaroo", name: "Kallaroo", postcode: "6025", region: "north", wiki: "https://en.wikipedia.org/wiki/Kallaroo,_Western_Australia",
          note: "Kallaroo is a small coastal suburb — beach at the end of every second street, boats in driveways, and sea air quietly converting cars into rust sculptures.",
          contact: "Kallaroo's sea breeze is lovely on a summer evening and murder on a ten-year-old car. When the rust or the salt air wins, ring 0434 900 674 — a complete car is worth real money to us even when it's crispy. Boats and trailers too; we'll take the whole beach setup in one go if you're done with it." },
        { slug: "sorrento", name: "Sorrento", postcode: "6020", region: "north", wiki: "https://en.wikipedia.org/wiki/Sorrento,_Western_Australia",
          note: "Sorrento is one of Perth's premium beach suburbs — surf club, beach cafés and big homes. Even here, garages hold cars that have stopped, and beach cars that have rusted past saving.",
          contact: "Prestige suburb, same service: if there's a vehicle in Sorrento that needs to go — the rusted beach car, the runabout that failed rego, the project in the garage — call 0434 900 674 for a straight cash offer. We're discreet, quick, and we leave the driveway cleaner than we found it." },
        { slug: "marmion", name: "Marmion", postcode: "6020", region: "north", wiki: "https://en.wikipedia.org/wiki/Marmion,_Western_Australia",
          note: "Marmion is a compact coastal suburb above its marine sanctuary — quiet streets, ocean views, and cars that live outdoors in the salt air their whole lives.",
          contact: "Marmion cars live hard lives by the sea, and when one reaches the end we make the ending easy. Call 0434 900 674, tell us the make and what's failed, and we'll give you a cash offer then and there. We collect from Marmion — free towing, cash in hand, no fuss." },
        { slug: "duncraig", name: "Duncraig", postcode: "6023", region: "north", wiki: "https://en.wikipedia.org/wiki/Duncraig,_Western_Australia",
          note: "Duncraig is a big, settled suburb of family homes and cul-de-sacs — the kind of place where cars get handed down through the family until the last owner inherits a non-runner.",
          contact: "Inherited the family non-runner in Duncraig? The hand-me-down chain ends with us, happily, and with cash. Ring 0434 900 674, tell us what you've got, and we'll price it over the phone. We'll collect from anywhere in Duncraig — cul-de-sacs and battleaxe blocks included — at a time that suits the household." },
        { slug: "heathridge", name: "Heathridge", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Heathridge,_Western_Australia",
          note: "Heathridge sits on the Joondalup side of Ocean Reef Road — established family homes, plenty of work utes, and cars that commute the freeway until the freeway commute kills them.",
          contact: "Heathridge work cars and utes do big kilometres, and when the gearbox or the motor calls time, call us: 0434 900 674. You'll get a cash offer based on the vehicle, free towing from your driveway, and a pickup booked around your work hours. No ads, no strangers, no waiting around on a Saturday." },
        { slug: "edgewater", name: "Edgewater", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Edgewater,_Western_Australia",
          note: "Edgewater curves along the edge of Lake Joondalup — leafy, quiet, and full of homes where the boat or the second car sits under a cover 'for summer' that never quite comes.",
          contact: "If summer's come and gone twice and the covered car in Edgewater still hasn't moved, it's telling you something. Turn it into cash: call 0434 900 674, describe it honestly, and we'll make an offer. Boats on trailers too — we'll take both in one go and leave the side of the house empty for the first time in years." },
        { slug: "ocean-reef", name: "Ocean Reef", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Ocean_Reef,_Western_Australia",
          note: "Ocean Reef is transforming with its new marina — but behind the development it's still a beachside suburb of family homes, boats, and cars seasoned by decades of sea air.",
          contact: "Ocean Reef folks: the boat-and-4x4 combo is a way of life here, and when either half of it retires, we collect it. Call 0434 900 674 for a cash offer on cars, boats and trailers — we'll price a clear-out in one go and handle the lot. Marina-side streets or the older end of town, we collect across Ocean Reef." },
        { slug: "beldon", name: "Beldon", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Beldon,_Western_Australia",
          note: "Beldon is a small, established suburb tucked between Joondalup and the coast — modest homes, honest cars, and the occasional long-term resident of a driveway that stopped running years ago.",
          contact: "Small suburb, same promise as everywhere: call 0434 900 674, get a real cash offer in a couple of minutes, and we'll winch the car away free. We collect from Beldon, so pickups here are quick — often within a couple of days of your call." },
        { slug: "mullaloo", name: "Mullaloo", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Mullaloo,_Western_Australia",
          note: "Mullaloo is all about its beach — a classic coastal suburb of family homes where the surf gear, the boat and the cars compete for driveway space, and the oldest car usually loses.",
          contact: "When the oldest car loses the driveway battle in Mullaloo, don't just move it to the verge — sell it to us. Ring 0434 900 674 for a cash offer, and we'll collect it before the neighbours even notice it was there. Salt-rusted beach cars are genuinely welcome; complete ones are worth good money." },
        { slug: "connolly", name: "Connolly", postcode: "6027", region: "north", wiki: "https://en.wikipedia.org/wiki/Connolly,_Western_Australia",
          note: "Connolly wraps around the Joondalup Resort golf course — a green, quiet suburb of larger homes where the third car or the project car lives in the double garage's far bay.",
          contact: "The far bay of the Connolly garage has held that project long enough. If it's time to admit it's a parts car now, sell it to people who price parts cars properly: call 0434 900 674, tell us the model and what's been taken off it, and we'll make a fair offer. Complete cars get the best money, so call before you strip anything." },
        { slug: "currambine", name: "Currambine", postcode: "6028", region: "north", wiki: "https://en.wikipedia.org/wiki/Currambine,_Western_Australia",
          note: "Currambine centres on its train station and cinema complex — a commuter suburb where cars do the daily station run and clock up the kind of kilometres that eventually end them.",
          contact: "Currambine station cars live a hard life of short trips and long days in the sun. When yours refuses one morning too many, call 0434 900 674 — we'll offer cash for it on the phone and can even collect it from the station car park if that's where it died. You just bring the keys and the paperwork." },
        { slug: "iluka", name: "Iluka", postcode: "6028", region: "north", wiki: "https://en.wikipedia.org/wiki/Iluka,_Western_Australia",
          note: "Iluka is the north's prestige coastal pocket — big homes above the beach, tidy streets, and garages that occasionally hide a written-off or long-dead vehicle behind the good cars.",
          contact: "Even Iluka garages have a corner nobody talks about. If there's a vehicle in yours that needs to disappear quietly, call 0434 900 674 — you'll get a straight cash offer, a pickup time that suits you, and a tidy, discreet collection. We treat every job the same, whatever the postcode." },
        { slug: "burns-beach", name: "Burns Beach", postcode: "6028", region: "north", wiki: "https://en.wikipedia.org/wiki/Burns_Beach,_Western_Australia",
          note: "Burns Beach still feels like a coastal village that the city grew around — café on the foreshore, caravans and boats in driveways, and sea air working on everything.",
          contact: "Burns Beach locals: caravans and boats are half our work on this stretch of coast, and we take the tired tow cars too. If you're clearing the driveway or the block, call 0434 900 674 and describe the lot — we'll price cars, vans and boats together and come and collect them." },
        { slug: "kinross", name: "Kinross", postcode: "6028", region: "north", wiki: "https://en.wikipedia.org/wiki/Kinross,_Western_Australia",
          note: "Kinross is a neat family suburb built around its parks and college — young families, first homes, and first cars that don't always survive their first owners.",
          contact: "First car given up in Kinross? First cars do that. Don't pay to fix it and don't pay to store it — call 0434 900 674, tell us what it is, and we'll pay you cash for it instead. We collect from Kinross, usually within a few days, and towing is free." },
        { slug: "scarborough", name: "Scarborough", postcode: "6019", region: "north", wiki: "https://en.wikipedia.org/wiki/Scarborough,_Western_Australia",
          note: "Scarborough is Perth's surf central — the rebuilt esplanade, apartment towers, and a mix of beach shacks and new builds. Cars here range from backpacker bombs to beach 4x4s past their prime.",
          contact: "Scarborough's got everything from surf-club runabouts to vans that have lived three lives. Whatever yours is, if it needs to go, call 0434 900 674 for a cash offer. Apartment car park or tight beachside street, we'll plan the pickup properly — early starts in the busy streets are our specialty on this strip." },
        { slug: "doubleview", name: "Doubleview", postcode: "6018", region: "north", wiki: "https://en.wikipedia.org/wiki/Doubleview,_Western_Australia",
          note: "Doubleview lives up to its name on the hill above Scarborough — older homes being renovated street by street, and driveways doing double duty for reno gear and the car that died mid-project.",
          contact: "Mid-reno in Doubleview with a dead car sharing the driveway with a skip and a pallet of tiles? We can fix one of those problems. Call 0434 900 674, get your cash offer, and we'll thread the truck in and out without touching the build. Cash paid, car gone, reno continues." },
        { slug: "innaloo", name: "Innaloo", postcode: "6018", region: "north", wiki: "https://en.wikipedia.org/wiki/Innaloo,_Western_Australia",
          note: "Innaloo is the shopping and cinema hub on Scarborough Beach Road — apartments, units and family homes, with cars squeezed into every available parking bay.",
          contact: "Parking's precious in Innaloo, so a dead car in a unit bay or on the street is a real problem — for you and the strata. Call 0434 900 674 and we'll solve it fast: cash offer on the phone, pickup planned around the bay or the street, and the car gone the same visit. Body corporates breathe easier; so will you." },
        { slug: "stirling", name: "Stirling", postcode: "6021", region: "north", wiki: "https://en.wikipedia.org/wiki/Stirling,_Western_Australia",
          note: "Stirling mixes family homes around its station with the Osborne Park industrial edge — so we do both kinds of work here: driveway pickups and commercial clear-outs alike.",
          contact: "Stirling home or business, the deal's the same: call 0434 900 674, tell us what vehicles you've got and where they are, and we'll give you firm cash offers. Households get a quick driveway pickup; businesses along the industrial edge can book a proper multi-vehicle clearance. Either way, towing's on us." },
        { slug: "hamersley", name: "Hamersley", postcode: "6022", region: "north", wiki: "https://en.wikipedia.org/wiki/Hamersley,_Western_Australia",
          note: "Hamersley is a quiet, green suburb built around its public golf course — established homes, wide streets, and long-term owners whose cars have been with them through it all.",
          contact: "Hamersley owners keep cars for the long haul — and when the long haul ends, we pay cash for the finale. Ring 0434 900 674, tell us the car and its condition honestly, and we'll make you an offer on the spot. We'll collect it from your driveway; you don't need to move it an inch." },
        { slug: "carine", name: "Carine", postcode: "6020", region: "north", wiki: "https://en.wikipedia.org/wiki/Carine,_Western_Australia",
          note: "Carine sits around its big open space and swamp reserve — a leafy, settled suburb where family cars do school, sport and shopping duty until they quietly retire to the carport.",
          contact: "The Carine carport retirement home for cars is full — and we clear them. If yours has joined it, call 0434 900 674 for a cash offer and a pickup time. We'll winch it out from under the carport without scraping a thing, pay you before we load, and leave the space ready for a car that actually goes." },
        { slug: "karrinyup", name: "Karrinyup", postcode: "6018", region: "north", wiki: "https://en.wikipedia.org/wiki/Karrinyup,_Western_Australia",
          note: "Karrinyup has Perth's biggest northern shopping centre and streets of substantial family homes climbing the hill — plus the usual hidden population of cars that no longer earn their parking spot.",
          contact: "Karrinyup driveways are too good to waste on a car that doesn't run. Call 0434 900 674, tell us what it is, and turn it into cash — offer on the phone, pickup within days, towing free. If it's died at the shopping centre car park (it happens), we can meet you there with the tilt tray instead." },
        { slug: "trigg", name: "Trigg", postcode: "6029", region: "north", wiki: "https://en.wikipedia.org/wiki/Trigg,_Western_Australia",
          note: "Trigg is surf and bush — Trigg Island, the beach reserves, and homes where the beach car is a beloved, rusting institution until the rust finally wins.",
          contact: "The Trigg beach car is an institution, and institutions eventually retire. When yours does — rust, motor, or both — call 0434 900 674 before it gets worse: a complete car, even a crusty one, is worth proper cash to us. We'll collect it from anywhere in Trigg and the verge will be sand and grass again by the weekend." },
        { slug: "north-beach", name: "North Beach", postcode: "6020", region: "north", wiki: "https://en.wikipedia.org/wiki/North_Beach,_Western_Australia",
          note: "North Beach is a small, prized coastal strip — older beach houses among the new builds, boats in front yards, and salt air that never takes a day off.",
          contact: "North Beach front yards hold boats, trailers and the cars that used to tow them — we collect all three. If you're tidying up the block or clearing out before a sale, call 0434 900 674 and describe the lot. We'll price it in one conversation and collect it when we're next along the coast." },
        { slug: "watermans-bay", name: "Watermans Bay", postcode: "6020", region: "north", wiki: "https://en.wikipedia.org/wiki/Watermans_Bay,_Western_Australia",
          note: "Watermans Bay is the tiniest pocket on this stretch of coast — a few streets between North Beach and Marmion where everyone knows every car, including the one that hasn't moved in a year.",
          contact: "In Watermans Bay, a dead car is basically street furniture everyone recognises. Let's get it moved and get you paid: call 0434 900 674, tell us what it is, and we'll come and collect it — usually within days. Cash offer first, free towing always, tiny suburb or not." }
      );

      SUBURBS.push(
        /* ---------------- North-East — Swan Valley, hills & inner east ---------------- */
        { slug: "the-vines", name: "The Vines", postcode: "6069", region: "northeast", wiki: "https://en.wikipedia.org/wiki/The_Vines,_Western_Australia",
          note: "The Vines is the golf resort suburb at the top of Ellenbrook — resort homes around the fairways, and the Swan Valley starting at its doorstep. Cars here tend to be garaged, but garages fill up with the ones that stopped.",
          contact: "The Vines garages are roomy, which is exactly how a dead car ends up living in one for three years. If yours has overstayed, call 0434 900 674 — we'll give you a cash offer on the phone and come and collect it. Resort streets and cul-de-sacs are no problem for the tilt tray." },
        { slug: "henley-brook", name: "Henley Brook", postcode: "6055", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Henley_Brook,_Western_Australia",
          note: "Henley Brook is Swan Valley heartland — wineries, breweries, produce stalls and acreage blocks along West Swan Road, where vehicles work for a living and retire in paddocks.",
          contact: "Henley Brook blocks hold everything from retired vineyard utes to the family car that gave up on West Swan Road. Call 0434 900 674 and describe what's on the property — cars, utes, machinery, we'll price the lot in one go. Valley pickups are everyday work for us, and we pay cash before we load." },
        { slug: "bullsbrook", name: "Bullsbrook", postcode: "6084", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Bullsbrook,_Western_Australia",
          note: "Bullsbrook is a proper country town on the Great Northern Highway — RAAF Pearce next door, big rural blocks, and sheds full of vehicles and machinery in various states of retirement.",
          contact: "Bullsbrook is far enough out that people assume wreckers won't come — we do. Call 0434 900 674, tell us what's in the shed or the paddock, and we'll price it properly: cars, trucks, machinery, the lot. We can clear a whole collection in one visit, cash paid on the day." },
        { slug: "midvale", name: "Midvale", postcode: "6056", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Midvale,_Western_Australia",
          note: "Midvale is a small suburb in Midland's orbit — a mix of homes and light industry along the Great Eastern Highway corridor, with vehicles dying in driveways and workshop yards alike.",
          contact: "We collect from Midvale, so pickups here are quick to arrange. Home with a dead car, or a yard with dead fleet vehicles — call 0434 900 674, get firm cash offers, and pick a time. We don't charge for towing and we don't haggle the price down when the truck arrives." },
        { slug: "swan-view", name: "Swan View", postcode: "6056", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Swan_View,_Western_Australia",
          note: "Swan View climbs towards John Forrest National Park — hilly streets, bush blocks, and driveways where a car that's stopped can be a genuine challenge to extract. We like a challenge.",
          contact: "Steep driveway in Swan View with a car that won't roll, let alone start? That's a winch job, and it's what we do. Call 0434 900 674, tell us about the slope and the access honestly, and we'll bring the right gear. Cash offer first, careful extraction second, tidy driveway at the end." },
        { slug: "ashfield", name: "Ashfield", postcode: "6054", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Ashfield,_Western_Australia",
          note: "Ashfield sits on the Swan River flats near Bassendean — a small, quiet suburb of older homes where cars tend to be kept until they genuinely can't be kept any longer.",
          contact: "Ashfield locals hold onto cars a long time, and we pay proper money when the holding finally ends. Ring 0434 900 674, tell us the make and what's given up, and you'll have a cash offer in minutes. We're through the Bassendean area constantly, so collection is never far away." },
        { slug: "maylands", name: "Maylands", postcode: "6051", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Maylands,_Western_Australia",
          note: "Maylands wraps around its peninsula on the river — the Eighth Avenue café strip, character homes, apartments, and street parking that's far too valuable to waste on a car that doesn't go.",
          contact: "Street parking in Maylands is gold, so a dead car squatting in a bay helps nobody — least of all you if the council notices first. Call 0434 900 674 and we'll turn it into cash instead: offer on the phone, pickup planned for a quiet time of day, car gone without blocking the street. Apartment basement? Tell us and we'll plan for it." },
        { slug: "bedford", name: "Bedford", postcode: "6052", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Bedford,_Western_Australia",
          note: "Bedford is a settled suburb of post-war homes on good blocks — the kind of streets where the car in the driveway has often been in the family longer than the dog.",
          contact: "Bedford families keep cars forever, and when forever ends we make the parting painless — and profitable. Call 0434 900 674 for a cash offer based on the actual car, not just its weight. We'll collect from the driveway or the garage, pay you on the spot, and handle the paperwork with you." },
        { slug: "inglewood", name: "Inglewood", postcode: "6052", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Inglewood,_Western_Australia",
          note: "Inglewood lines Beaufort Street with character homes, cafés and some of Perth's tightest street parking — a suburb where an unregistered car on the street becomes everyone's problem quickly.",
          contact: "Got a car on an Inglewood street that's drawing looks — and not the good kind? Call 0434 900 674 before it draws a council notice instead. We'll give you a cash offer on the phone and time the pickup early or late to dodge the Beaufort Street squeeze. Quick, quiet, paid in cash." },
        { slug: "dianella", name: "Dianella", postcode: "6059", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Dianella,_Western_Australia",
          note: "Dianella is one of Perth's biggest suburbs — sprawling from the old TV studio hills down to Dianella Plaza, full of family homes and the full life cycle of family cars.",
          contact: "We collect from Dianella all the time. Call 0434 900 674, tell us the car and the street, and you'll have a firm cash offer in a couple of minutes. Big suburb, small effort: we come to you, pay you, and winch it away." },
        { slug: "noranda", name: "Noranda", postcode: "6062", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Noranda,_Western_Australia",
          note: "Noranda is a neat, leafy suburb built around its shopping centre and the old Noranda Palms estate — tidy streets where a dead car in the driveway really stands out.",
          contact: "Neat suburb, untidy problem: if there's a non-runner spoiling the Noranda driveway, call 0434 900 674 and we'll sort it this week. Cash offer over the phone, pickup at a time that suits the household, and the car gone in one visit. No ads, no tyre-kickers, no weekend wasted." },
        { slug: "beechboro", name: "Beechboro", postcode: "6063", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Beechboro,_Western_Australia",
          note: "Beechboro is a big family suburb east of Noranda — busy households, second and third cars, and the steady procession of runabouts reaching the end of the road.",
          contact: "Beechboro households run cars hard, and when one finally stops, we stop by. Call 0434 900 674, tell us the make, model and what's wrong, and you'll get a cash offer straight away. We're in the north-eastern suburbs constantly, so pickups here are usually arranged within a day or two." },
        { slug: "kiara", name: "Kiara", postcode: "6054", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Kiara,_Western_Australia",
          note: "Kiara is a small, quiet suburb tucked beside Lockridge — family homes, cul-de-sacs, and the occasional car that's been sitting so long the grass underneath tells the story.",
          contact: "Small suburb, quick job: We collect from Kiara. If the car under the grass needs to go, ring 0434 900 674 — tell us what it is and how long it's sat, and we'll price it fairly. Flat tyres, no keys, sunk a little into the lawn: all normal, all handled." },
        { slug: "lockridge", name: "Lockridge", postcode: "6054", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Lockridge,_Western_Australia",
          note: "Lockridge is one of the east's most established suburbs — older homes, generous blocks, and driveways that have hosted generations of cars, a few of which never left.",
          contact: "Lockridge blocks are big enough to lose a car in, and plenty have. If you're cleaning up a property — yours, a rental, or a family member's — call 0434 900 674 and we'll price every vehicle on it. Cash paid, paperwork done with you, and the block clear in one organised visit." },
        { slug: "caversham", name: "Caversham", postcode: "6055", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Caversham,_Western_Australia",
          note: "Caversham is Swan Valley country — the wildlife park, wineries along West Swan Road, and rural-residential blocks where vehicles and machinery retire quietly behind sheds.",
          contact: "Caversham clean-outs are our kind of work: a ute here, a tractor there, a car that's been donating parts since the kids were small. Call 0434 900 674 and walk us through the block — we'll price the lot in cash and clear the lot. Valley locals get valley service: straight talk, fair money." },
        { slug: "west-swan", name: "West Swan", postcode: "6055", region: "northeast", wiki: "https://en.wikipedia.org/wiki/West_Swan,_Western_Australia",
          note: "West Swan runs along the river through the heart of the valley — wineries, restaurants and acreage homes, with working properties whose vehicles earn their keep until they can't.",
          contact: "West Swan properties produce proper clear-outs: retired farm utes, dead machinery, the spare car that stopped being spare. Ring 0434 900 674, describe what's where, and we'll give you one cash figure for the lot. We'll plan the pickup around your operation — vintage, harvest or just a busy weekend, we'll work in." },
        { slug: "upper-swan", name: "Upper Swan", postcode: "6069", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Upper_Swan,_Western_Australia",
          note: "Upper Swan is where the valley meets the highway — Bells Rapids country, rural blocks and hobby farms along the Great Northern Highway, with vehicles parked up in every state of repair.",
          contact: "Upper Swan might feel like the edge of the world, but we collect up there often. Call 0434 900 674 with what's on the block — cars, utes, machinery — and we'll price it all and arrange a proper clear-out. Cash on the day, and nothing left behind but space." },
        { slug: "bellevue", name: "Bellevue", postcode: "6056", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Bellevue,_Western_Australia",
          note: "Bellevue sits where the Helena River meets Midland — a small suburb of older homes and light industry, with the hills starting right behind it.",
          contact: "We collect from Bellevue, so a pickup here is easy work. Dead car at home or dead vehicles at a yard — call 0434 900 674, get your cash offer, and pick a day. We pay before we load and the towing's free; it's the same deal we've given every suburb since we started." },
        { slug: "helena-valley", name: "Helena Valley", postcode: "6056", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Helena_Valley,_Western_Australia",
          note: "Helena Valley is semi-rural hills-edge living — big leafy blocks, horse properties and long driveways, where a retired vehicle can hide behind the trees for years.",
          contact: "Helena Valley blocks hide retired vehicles beautifully — until you want to sell, build, or just stop mowing around them. Call 0434 900 674 and tell us what's behind the trees. We'll bring the tilt tray up the driveway, winch out whatever's seized or sunk, and pay you cash for it. Long driveways are no obstacle." },
        { slug: "kalamunda", name: "Kalamunda", postcode: "6076", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Kalamunda,_Western_Australia",
          note: "Kalamunda is the hills' main town — the village centre, the markets, the start of the Bibbulmun Track — surrounded by steep, leafy blocks where extracting a dead car takes local knowledge and a good winch.",
          contact: "Hills driveways are our favourite challenge, and Kalamunda has some beauties. Car stuck down a steep gravel drive with the handbrake as its last working part? Call 0434 900 674, describe the access honestly, and we'll come prepared. Cash offer upfront, careful extraction, no torn-up driveway — we've done plenty up here." },
        { slug: "lesmurdie", name: "Lesmurdie", postcode: "6076", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Lesmurdie,_Western_Australia",
          note: "Lesmurdie spreads through the hills bushland above the falls — big sloping blocks, winding roads, and homes where vehicles live long lives and retire with a view.",
          contact: "Retired-with-a-view is still retired, Lesmurdie. If the car at your place has stopped earning its view, ring 0434 900 674 for a cash offer. We'll plan the pickup for your slope and your street — hills work is about preparation, and we do ours before we arrive, not after." },
        { slug: "mundaring", name: "Mundaring", postcode: "6073", region: "northeast", wiki: "https://en.wikipedia.org/wiki/Mundaring,_Western_Australia",
          note: "Mundaring is the hills' historic heart — the weir, the old railway trail, and sprawling bush blocks along Mundaring Weir Road where vehicles and machinery accumulate out of sight.",
          contact: "Mundaring blocks swallow vehicles whole — behind the shed, down the back, under the karri trees. Doing a property clean-up? Call 0434 900 674 early and we'll price every vehicle and machine on the place, then clear them to your timetable. It's a fair way from Cardup, but hills clean-outs are worth it for everyone." }
      );

      SUBURBS.push(
        /* ---------------- Central & West — city, river & coast ---------------- */
        { slug: "northbridge", name: "Northbridge", postcode: "6003", region: "central", wiki: "https://en.wikipedia.org/wiki/Northbridge,_Western_Australia",
          note: "Northbridge is Perth's nightlife and cultural strip — restaurants, small bars and apartment living cheek by jowl. Parking is scarce and contested, which makes a dead or unregistered car here a genuine liability.",
          contact: "In Northbridge, a car that doesn't move isn't just an eyesore — it's a parking fine waiting to happen. Call 0434 900 674 and we'll turn it into cash instead. Tell us where it's parked — street, apartment bay, rear lane — and we'll plan a pickup that doesn't add to the chaos. Offer first, truck second, problem gone." },
        { slug: "subiaco", name: "Subiaco", postcode: "6008", region: "central", wiki: "https://en.wikipedia.org/wiki/Subiaco,_Western_Australia",
          note: "Subi is Rokeby Road cafés, leafy character streets and some of Perth's most tightly-held real estate — where the garage is valuable and the dead car inside it is not.",
          contact: "Subiaco garages are worth more per square metre than most cars. If yours is housing a non-runner, free it up and get paid: call 0434 900 674 for a cash offer on the phone. We'll collect quietly and carefully — heritage fences, narrow lanes and grumpy neighbours all handled with respect." },
        { slug: "leederville", name: "Leederville", postcode: "6007", region: "central", wiki: "https://en.wikipedia.org/wiki/Leederville,_Western_Australia",
          note: "Leederville's Oxford Street strip is cafés and small bars, with character cottages behind it — and rear lanes where cars go to be forgotten behind the bins.",
          contact: "Forgotten behind the bins in a Leederville lane is no way for a car to end — especially when it's worth cash. Ring 0434 900 674, describe the lane access honestly, and we'll bring the right setup to extract it cleanly. You'll get your offer upfront and your cash before the car moves an inch." },
        { slug: "mount-lawley", name: "Mount Lawley", postcode: "6050", region: "central", wiki: "https://en.wikipedia.org/wiki/Mount_Lawley,_Western_Australia",
          note: "Mount Lawley is Beaufort Street heritage — big character homes, jacaranda streets, and garages that have sheltered the same family's cars for decades.",
          contact: "Mount Lawley families keep cars a long time — we collect the ones that finally stop with real respect for their service, and real cash for their owners. Call 0434 900 674, tell us what it is and where it sits, and we'll arrange a careful pickup. Rear lanes and tight gates are standard work for us here." },
        { slug: "north-perth", name: "North Perth", postcode: "6006", region: "central", wiki: "https://en.wikipedia.org/wiki/North_Perth,_Western_Australia",
          note: "North Perth mixes Angove Street cafés with streets of workers' cottages and semis — smaller blocks where every parking spot counts and a dead car is very visible.",
          contact: "On a North Perth block, there's nowhere to hide a dead car — so let's not hide it, let's sell it. Call 0434 900 674 for a cash offer in a couple of minutes. Cottage driveways and rear access are fine; tell us what we're working with and we'll bring the right truck at a sensible hour." },
        { slug: "east-perth", name: "East Perth", postcode: "6004", region: "central", wiki: "https://en.wikipedia.org/wiki/East_Perth,_Western_Australia",
          note: "East Perth is Claisebrook, the WACA and wall-to-wall apartments — basement car parks, visitor bays and strata rules are the landscape for any vehicle pickup here.",
          contact: "Strata giving you grief about the unregistered car in the East Perth basement? One call fixes it: 0434 900 674. Tell us the building, the bay and the clearance, and we'll arrange a pickup the building manager will approve of. Cash offer upfront — the only paperwork is the simple form we do with you on the day." },
        { slug: "west-perth", name: "West Perth", postcode: "6005", region: "central", wiki: "https://en.wikipedia.org/wiki/West_Perth,_Western_Australia",
          note: "West Perth is offices, medical suites and apartment towers — a business district where dead vehicles turn up in office car parks and behind professional buildings more often than you'd expect.",
          contact: "Dead car in a West Perth office car park — yours, a staff member's, or one that was simply abandoned there? Call 0434 900 674. We handle commercial pickups discreetly and quickly, pay cash for vehicles with value in them, and can work outside business hours so your car park stays yours during the day." },
        { slug: "east-fremantle", name: "East Fremantle", postcode: "6158", region: "central", wiki: "https://en.wikipedia.org/wiki/East_Fremantle",
          note: "East Fremantle is George Street cafés and river views — a small, prized suburb where boats, trailers and cars share tight driveways above the Swan.",
          contact: "East Freo driveways hold boats and the cars that tow them — and sometimes both have retired together. Call 0434 900 674 and we'll price the whole clear-out in one conversation: car, boat, trailer, gone. River-side streets and tight access are planned for, not complained about." },
        { slug: "south-fremantle", name: "South Fremantle", postcode: "6162", region: "central", wiki: "https://en.wikipedia.org/wiki/South_Fremantle",
          note: "South Freo is South Beach, Hampton Road and a laid-back mix of cottages and warehouses — where the beach car, the surf wagon and the boat all live outdoors in the sea air.",
          contact: "South Fremantle sea air is a car killer with a smile. When the beach wagon finally succumbs, ring 0434 900 674 — we'll pay proper cash for it as a complete vehicle and collect it from wherever it's parked. Boats and trailers welcome at the same time; South Freo clear-outs are regular work for us." },
        { slug: "cottesloe", name: "Cottesloe", postcode: "6011", region: "central", wiki: "https://en.wikipedia.org/wiki/Cottesloe,_Western_Australia",
          note: "Cottesloe is Perth's postcard beach — the pines, the surf club, the terraces. Behind the postcard are garages holding cars that have quietly stopped, and beach vehicles the salt has claimed.",
          contact: "Even in Cottesloe, a car dies eventually — and a rusted one by the beach dies faster. Call 0434 900 674 for a straight cash offer and a tidy, discreet pickup. We'll time it around the beach crowds, load carefully, and leave the driveway as clean as we found it." },
        { slug: "claremont", name: "Claremont", postcode: "6010", region: "central", wiki: "https://en.wikipedia.org/wiki/Claremont,_Western_Australia",
          note: "Claremont is the Quarter, the showgrounds and streets of substantial homes between the river and the sea — with garages that sometimes hold a vehicle nobody's driven in years.",
          contact: "If there's a car in a Claremont garage that nobody's driven since the last royal show, it's earning nothing and costing space. Turn it into cash: call 0434 900 674, tell us what it is, and we'll make an offer on the phone. Collection is careful and quiet — big homes, tight gates, no drama." },
        { slug: "nedlands", name: "Nedlands", postcode: "6009", region: "central", wiki: "https://en.wikipedia.org/wiki/Nedlands,_Western_Australia",
          note: "Nedlands stretches from Broadway down to the river — students, medicos and families, with share-house driveways and hospital-shift cars all in the mix.",
          contact: "Share-house car in Nedlands that belongs to someone who moved out in 2022? Or the family runabout that's finally quit? Either way, call 0434 900 674 — we'll talk you through the paperwork if the owner situation is fuzzy, give you a cash offer, and collect it. Broadway parking chaos avoided; we come to the car." },
        { slug: "mosman-park", name: "Mosman Park", postcode: "6012", region: "central", wiki: "https://en.wikipedia.org/wiki/Mosman_Park,_Western_Australia",
          note: "Mosman Park sits between the river and the sea — Mosman Bay on one side, the beach on the other, and prestige homes whose garages occasionally hide a written-off secret.",
          contact: "River side or beach side, Mosman Park pickups get the same treatment: a straight cash offer on 0434 900 674, a pickup time that suits you, and a careful collection. Salt-air cars, garage projects, the boat that hasn't been wet in years — we take them all and pay properly for them." },
        { slug: "como", name: "Como", postcode: "6152", region: "central", wiki: "https://en.wikipedia.org/wiki/Como,_Western_Australia",
          note: "Como climbs from the Canning Highway up to river views — a settled suburb of family homes where cars age in driveways within sight of the city skyline.",
          contact: "We collect from Como, so your pickup is easy to arrange. Dead car in the driveway? Call 0434 900 674, get your cash offer, and we'll collect within days. The offer's firm, the towing's free, and the whole thing takes less effort than reading this page did." },
        { slug: "south-perth", name: "South Perth", postcode: "6151", region: "central", wiki: "https://en.wikipedia.org/wiki/South_Perth,_Western_Australia",
          note: "South Perth is the foreshore, the zoo and Mends Street — apartments with basement parking and older homes with carports, both of which collect cars that no longer go.",
          contact: "Apartment basement in South Perth with a car the strata's writing letters about? Or a carport classic that's become a carport fixture? Call 0434 900 674 — tell us the access situation and we'll plan the pickup around it. Cash offer first, always, and we'll keep the neighbours and the body corporate happy." },
        { slug: "applecross", name: "Applecross", postcode: "6153", region: "central", wiki: "https://en.wikipedia.org/wiki/Applecross,_Western_Australia",
          note: "Applecross is jacarandas and river frontage — a blue-chip suburb where the streets bloom purple in November and the garages hold everything from daily drivers to long-dead second cars.",
          contact: "Under the jacarandas of Applecross, even a dead car looks picturesque — but it's still worth more as cash than as scenery. Ring 0434 900 674 for an offer on the phone, and we'll collect carefully and quietly. Prestige suburb, same honest deal we give everyone: the offer is the amount you receive." },
        { slug: "mount-pleasant", name: "Mount Pleasant", postcode: "6153", region: "central", wiki: "https://en.wikipedia.org/wiki/Mount_Pleasant,_Western_Australia",
          note: "Mount Pleasant wraps around the Canning River's deep water — riverside homes, quiet streets, and boats and cars living side by side in big driveways.",
          contact: "Mount Pleasant driveways often hold the full set: boat, trailer, and the 4x4 that towed them — all ageing together. Clearing out? Call 0434 900 674 and we'll price the lot in one conversation and collect the lot. Riverside access and big boats are planned for properly." },
        { slug: "booragoon", name: "Booragoon", postcode: "6154", region: "central", wiki: "https://en.wikipedia.org/wiki/Booragoon,_Western_Australia",
          note: "Booragoon is Garden City's suburb — a shopping hub surrounded by settled family streets, where cars do a decade of school-and-shops duty and then stop, usually in the driveway.",
          contact: "Booragoon runabout done its decade and stopped? Don't let it stop in the driveway for another year. Call 0434 900 674 for a cash offer — we're through the Melville area constantly, so pickup is quick. And if it died at Garden City itself, we can meet you there with the truck. It happens more than you'd think." },
        { slug: "melville", name: "Melville", postcode: "6156", region: "central", wiki: "https://en.wikipedia.org/wiki/Melville,_Western_Australia",
          note: "Melville spreads along Canning Highway — older homes, big blocks in places, and a steady supply of vehicles reaching the end of long lives south of the river.",
          contact: "We collect from Melville, so pickups here are never far away. If the car at your place has reached the end, call 0434 900 674 — two minutes for a cash offer, then a pickup time that suits you. We pay before we load and we never chip the price down at the gate." },
        { slug: "bicton", name: "Bicton", postcode: "6157", region: "central", wiki: "https://en.wikipedia.org/wiki/Bicton,_Western_Australia",
          note: "Bicton curves along the river towards Point Walter — quiet, leafy, and full of homes where the boat lives as happily as the cars do.",
          contact: "Bicton's a boat suburb as much as a car suburb, and we collect both. Retired boat on a seized trailer, or the tow car that's retired with it? Call 0434 900 674 and we'll take the lot in one go, cash paid. River streets and sloping driveways are all part of the job here." },
        { slug: "palmyra", name: "Palmyra", postcode: "6157", region: "central", wiki: "https://en.wikipedia.org/wiki/Palmyra,_Western_Australia",
          note: "Palmyra is Freo's neighbour — older homes on generous blocks, a strong community feel, and backyards big enough to hold a spare car or two out of sight.",
          contact: "Out of sight in a Palmyra backyard is still on your property — and worth money. Call 0434 900 674, tell us what's parked up down the back, and we'll price it. Backyard extractions are normal work for us: tell us about the gate and the access and we'll come prepared, cash in hand." },
        { slug: "oconnor", name: "O'Connor", postcode: "6163", region: "central", wiki: "https://en.wikipedia.org/wiki/O'Connor,_Western_Australia",
          note: "O'Connor is one of Perth's great industrial suburbs — Stock Road workshops, warehouses and factories, where dead fleet vehicles, forklifts and yard trucks are a fact of business life.",
          contact: "O'Connor businesses: dead vehicles in the yard are costing you hardstand and looking ordinary to customers. We clear commercial sites properly — vans, utes, trucks, forklifts — and pay cash for what's there. Call 0434 900 674 with a rough list and we'll price it over the phone, then clear it on your schedule." },
        { slug: "hilton", name: "Hilton", postcode: "6163", region: "central", wiki: "https://en.wikipedia.org/wiki/Hilton,_Western_Australia",
          note: "Hilton is old Freo stock — post-war homes around Samson Park, big blocks, and a community that's kept its cars — and kept them, and kept them.",
          contact: "Hilton cars are kept until they become local landmarks. When one's ready to retire, call 0434 900 674 — we'll pay cash for it and winch it away, long grass and flat tyres included. Big-block backyard cars are our specialty in Hilton; tell us about the access and we'll handle the rest." },
        { slug: "atwell", name: "Atwell", postcode: "6164", region: "central", wiki: "https://en.wikipedia.org/wiki/Atwell,_Western_Australia",
          note: "Atwell is a settled family suburb in the Cockburn area — neat streets, busy households, and second cars that get replaced as the kids get their own.",
          contact: "Atwell's close to our Cardup yard, so pickups here are quick — often next day. Family car reached the end? Call 0434 900 674 for a cash offer on the spot, and we'll collect from your driveway at a time that fits the household. No selling stress, no strangers, just cash and space." },
        { slug: "willetton", name: "Willetton", postcode: "6155", region: "central", wiki: "https://en.wikipedia.org/wiki/Willetton,_Western_Australia",
          note: "Willetton is one of the south's biggest suburbs — school zones, family homes in every direction, and a huge population of hard-working family cars reaching retirement age.",
          contact: "Willetton's size means we're there all the time, and we collect from Willetton like everywhere else. Call 0434 900 674, tell us the car and what's wrong, and you'll have a firm cash offer in minutes. School-run schedules, shift work, weekends — tell us when suits and we'll be there then." },
        { slug: "riverton", name: "Riverton", postcode: "6148", region: "central", wiki: "https://en.wikipedia.org/wiki/Riverton,_Western_Australia",
          note: "Riverton sits on the Canning River with its own shopping hub — a settled suburb where family cars serve long apprenticeships and retire to the driveway.",
          contact: "Retired to the Riverton driveway is a common fate — let's make it a profitable one. Ring 0434 900 674 for a cash offer on the car as it sits. We collect across the river suburbs, so collection is quick, and the deal's the same as everywhere: firm offer, free towing, cash before loading." },
        { slug: "shelley", name: "Shelley", postcode: "6148", region: "central", wiki: "https://en.wikipedia.org/wiki/Shelley,_Western_Australia",
          note: "Shelley hugs the Canning River foreshore — a small, leafy suburb of family homes where the boat and the cars share the front yard, and the oldest resident eventually stops starting.",
          contact: "Shelley's river streets are a short hop for our trucks. If the oldest resident of your front yard has stopped starting, call 0434 900 674 — we'll pay cash for it, and we'll take the retired boat and trailer too if you're clearing the whole fleet. One call, whole yard sorted." },
        { slug: "bull-creek", name: "Bull Creek", postcode: "6149", region: "central", wiki: "https://en.wikipedia.org/wiki/Bull_Creek,_Western_Australia",
          note: "Bull Creek centres on its station and shopping centre — a commuter suburb where the station car clocks up the kilometres and the family wagon clocks up the years.",
          contact: "Bull Creek station car finally refused the morning start? We can collect it from home or meet you at the station. Call 0434 900 674, describe the car, take the cash offer, and consider it handled. We're through the southern river suburbs constantly, so it won't be a long wait either way." },
        { slug: "leeming", name: "Leeming", postcode: "6149", region: "central", wiki: "https://en.wikipedia.org/wiki/Leeming,_Western_Australia",
          note: "Leeming is a big, green family suburb near Murdoch — wide streets, busy households, and the full cycle of cars from first P-plater bombs to worn-out family wagons.",
          contact: "From P-plater bombs to the wagon that did a decade of Leeming school runs — when it's done, we're interested. Call 0434 900 674 for a cash offer on the phone. Pickup from anywhere in Leeming is quick to arrange, and we work around family schedules because half our customers have them too." },
        { slug: "murdoch", name: "Murdoch", postcode: "6150", region: "central", wiki: "https://en.wikipedia.org/wiki/Murdoch,_Western_Australia",
          note: "Murdoch is the university and hospital suburb — students, shift workers and share houses, plus the station and park-and-ride where cars occasionally die and stay died.",
          contact: "Student car in Murdoch that's not worth the rego, let alone the repair? Or a car that's died in the station car park? Call 0434 900 674 — we'll give you a cash offer on the phone and collect from wherever it sits. Share-house ownership puzzles are familiar territory; we'll talk you through the paperwork." },
        { slug: "kardinya", name: "Kardinya", postcode: "6163", region: "central", wiki: "https://en.wikipedia.org/wiki/Kardinya,_Western_Australia",
          note: "Kardinya is a settled suburb around its shopping centre on the Freo side of the river suburbs — family homes, long-term owners, and cars kept well past their use-by date.",
          contact: "Kardinya's close to our southern base, so pickups here are fast to arrange — often within a day. If the car at your place is past its use-by date, call 0434 900 674 and turn it into cash instead of a driveway monument. Firm offer, free tow, and we're gone before the neighbours notice." }
      );

      SUBURBS.push(
        /* ---------------- South-East — airport, industrial & hills fringe ---------------- */
        { slug: "huntingdale", name: "Huntingdale", postcode: "6110", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Huntingdale,_Western_Australia",
          note: "Huntingdale sits between Gosnells and Southern River — a settled suburb where the golf course end is leafy and quiet, and the driveways hold the usual mix of family cars at every stage of life.",
          contact: "Huntingdale's practically next door to our southern base, so pickups here are quick — often same or next day. Car reached the end of its stage of life? Call 0434 900 674, tell us what it is, and we'll give you a cash offer on the spot. You pick the time; we bring the truck and the cash." },
        { slug: "roleystone", name: "Roleystone", postcode: "6111", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Roleystone,_Western_Australia",
          note: "Roleystone is orchards and hills — Araluen country, steep winding roads and big bush blocks where vehicles retire among the jarrah trees and stay retired for years.",
          contact: "Roleystone blocks hide retired vehicles the way the bush hides everything — thoroughly. Doing a clean-up among the orchards? Call 0434 900 674 and describe what's on the property. Hills work is about planning: tell us about the slope and the track in, and we'll bring the gear to get it out cleanly, cash paid on the day." },
        { slug: "seville-grove", name: "Seville Grove", postcode: "6112", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Seville_Grove,_Western_Australia",
          note: "Seville Grove is one of Armadale's newer growth suburbs — young families, new estates, and the first wave of cars bought for those estates now reaching the end of the line.",
          contact: "New suburb, first cars dying — it's the Seville Grove stage of life, and we're five minutes away in Cardup terms. Call 0434 900 674 for a cash offer on the phone, and we'll collect from your driveway fast. No listing it, no strangers coming to look, no weekend wasted — just cash and a clear driveway." },
        { slug: "camillo", name: "Camillo", postcode: "6111", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Camillo,_Western_Australia",
          note: "Camillo is a small suburb tucked between Kelmscott and the hills — quiet streets, older homes, and blocks big enough that a spare car can sit undisturbed for a very long time.",
          contact: "Spare car in Camillo that's graduated to permanent resident? We're just down the road — call 0434 900 674 and we'll turn it into cash and space. Tell us where it sits and how the access is; backyard and side-of-house cars are everyday work for us in these older suburbs." },
        { slug: "champion-lakes", name: "Champion Lakes", postcode: "6111", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Champion_Lakes,_Western_Australia",
          note: "Champion Lakes grew up around the regatta centre — lakeside homes and new streets where the rowers train at dawn and the driveways hold family cars in every condition.",
          contact: "Champion Lakes is minutes from our yard, so if there's a vehicle at your place that needs to go, we can usually be there fast. Ring 0434 900 674, tell us the make and the story, and you'll have a cash offer before you've finished your coffee. Rego lapsed, not running, damaged — all fine by us." },
        { slug: "ascot", name: "Ascot", postcode: "6104", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Ascot,_Western_Australia",
          note: "Ascot is the racecourse suburb — leafy river streets around the track, older homes, and race-day traffic that makes a dead car on the street a genuine problem.",
          contact: "Race day in Ascot with a dead car taking up a street spot? Let's move it before the next meeting. Call 0434 900 674 — we'll give you a cash offer straight away and time the pickup for a quiet day, not a race day. River-street access and tight parking are planned for, not discovered on arrival." },
        { slug: "redcliffe", name: "Redcliffe", postcode: "6104", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Redcliffe,_Western_Australia",
          note: "Redcliffe lives in the airport's shadow — planes overhead, older homes beneath, and airport workers' cars doing shift-work kilometres at all hours.",
          contact: "Redcliffe shift workers: we know your hours aren't nine-to-five, because ours aren't either. If the car that's meant to get you to the airport has given up, call 0434 900 674 and tell us when you're actually home and awake — we'll work the pickup around your roster. Cash offer on the phone, towing free." },
        { slug: "cloverdale", name: "Cloverdale", postcode: "6105", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Cloverdale,_Western_Australia",
          note: "Cloverdale is a settled residential pocket by Belmont — older homes, quiet streets, and the steady turnover of cars that comes with an established suburb.",
          contact: "We collect from Cloverdale, so pickups here are easy to arrange. Dead car at your place? Call 0434 900 674, get a firm cash offer in minutes, and pick a day. We pay before we load, and the price we quote is the price you get — no gate-day surprises." },
        { slug: "kewdale", name: "Kewdale", postcode: "6105", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Kewdale,_Western_Australia",
          note: "Kewdale is freight and industry — rail yards, transport depots and warehouses, with a small residential pocket. Dead trucks, forklifts and yard vehicles are the local specialty.",
          contact: "Kewdale businesses: if it's got wheels and it's dead in your yard — truck, forklift, van, the courtesy ute — we want to talk. Call 0434 900 674 with what you've got and we'll assess and offer properly, including on-site looks for the big gear. Residents in the pocket streets get the same service at home." },
        { slug: "welshpool", name: "Welshpool", postcode: "6106", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Welshpool,_Western_Australia",
          note: "Welshpool is Perth's industrial engine room — factories, workshops and warehouses as far as you can see, and a constant churn of work vehicles reaching the end of their service.",
          contact: "Welshpool is clear-out country and we're regulars. Workshop owners with write-offs out the back, warehouses with dead forklifts, fleets retiring vans — call 0434 900 674, list what you've got, and we'll price the lot and clear it on your schedule. Bulk pickups are where we're at our best." },
        { slug: "east-cannington", name: "East Cannington", postcode: "6107", region: "southeast", wiki: "https://en.wikipedia.org/wiki/East_Cannington,_Western_Australia",
          note: "East Cannington is the quieter side of Cannington — residential streets behind the Carousel bustle, where family cars do their years and retire to driveways.",
          contact: "East Cannington's close to our southern base, so your pickup won't wait long. Call 0434 900 674, tell us the car and its condition, and we'll give you a cash offer on the spot. Driveway, carport or garage — we winch from wherever it stopped, and you get paid before it moves." },
        { slug: "queens-park", name: "Queens Park", postcode: "6107", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Queens_Park,_Western_Australia",
          note: "Queens Park is one of the older suburbs along the rail line — character homes, big trees, and a local population of long-serving cars, some served out.",
          contact: "Long-serving Queens Park car finally served out? We'll give it a cash send-off. Ring 0434 900 674, tell us the make and what's failed, and we'll make an offer that treats it as a whole vehicle. Collection's quick from here — we're through the Cannington area constantly." },
        { slug: "langford", name: "Langford", postcode: "6147", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Langford,_Western_Australia",
          note: "Langford sits between Thornlie and the Nicholson Road corridor — a settled seventies suburb of family homes where second cars age quietly in carports.",
          contact: "Langford's close to home ground for us, so pickups here are fast and flexible. If the carport car hasn't turned a wheel since last winter, call 0434 900 674 — cash offer on the phone, winch-out from under the carport, and your space back the same visit. Flat battery, flat tyres, no problem at all." },
        { slug: "lynwood", name: "Lynwood", postcode: "6147", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Lynwood,_Western_Australia",
          note: "Lynwood backs onto Bannister Creek and the Canning River — a leafy, settled suburb where family cars do long service and retire within sight of the river.",
          contact: "Lynwood locals: the car that retired by the river deserves a better end than rusting in the driveway. Call 0434 900 674 for a cash offer — we collect across the southern river suburbs, so collection is prompt. Tell us about the driveway and we'll bring everything needed; you just bring the keys if you can find them." },
        { slug: "parkwood", name: "Parkwood", postcode: "6147", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Parkwood,_Western_Australia",
          note: "Parkwood is a neat family suburb in the Canning Vale orbit — tidy streets, busy households, and cars that get replaced as the family outgrows them.",
          contact: "Outgrown car in Parkwood, or one that's outgrown being fixed? Call 0434 900 674 and turn it into cash without the sales hassle. We're minutes away in southern-suburb terms, pickups are quick to book, and the offer we make on the phone is the cash you count at the gate." },
        { slug: "ferndale", name: "Ferndale", postcode: "6148", region: "southeast", wiki: "https://en.wikipedia.org/wiki/Ferndale,_Western_Australia",
          note: "Ferndale sits on the Canning River between Lynwood and Shelley — a quiet, green suburb of established homes where the boat and the cars share the yard.",
          contact: "Ferndale yards hold boats as often as cars, and we clear both. If you're tidying up — car, boat, trailer, the lot — call 0434 900 674 and we'll price it all in one conversation. River-suburb access is familiar ground for us, and pickups here are quick to arrange — we're in the area all the time." },

        /* ---------------- South — Kwinana & Rockingham additions ---------------- */
        { slug: "warnbro", name: "Warnbro", postcode: "6169", region: "south", wiki: "https://en.wikipedia.org/wiki/Warnbro,_Western_Australia",
          note: "Warnbro fronts Warnbro Sound — beachside streets, the Sound's calm water, and cars that live their whole lives in the salt air a street back from the ocean.",
          contact: "We collect from Warnbro, so a pickup here is easy to arrange. Salt-air car reached the end? Call 0434 900 674 — we'll pay proper cash for it as a complete vehicle, rust and all, and collect it within days. Boats and trailers from the Sound's boat ramps crowd welcome too." },
        { slug: "orelia", name: "Orelia", postcode: "6167", region: "south", wiki: "https://en.wikipedia.org/wiki/Orelia,_Western_Australia",
          note: "Orelia is one of Kwinana's established suburbs — family homes, working households, and cars that get used properly and kept until they stop.",
          contact: "Orelia's practically a local call for us — Kwinana's just up the road from Cardup. When the car stops for good, ring 0434 900 674 and we'll give you a cash offer in minutes and a pickup time that suits a working household. Early, late, around shifts — tell us and we'll fit in." },
        { slug: "leda", name: "Leda", postcode: "6170", region: "south", wiki: "https://en.wikipedia.org/wiki/Leda,_Western_Australia",
          note: "Leda is Kwinana's bush suburb — homes scattered through the banksia woodland, big natural blocks, and vehicles parked up among the trees.",
          contact: "Leda's bush blocks hide dead cars beautifully — until the fire season makes everyone look at their block properly. Clearing up? Call 0434 900 674 and tell us what's among the trees. We'll bring the truck in, winch out what's seized or sunk, and pay you cash for it. Bush blocks are home ground for a Cardup crew." },
        { slug: "cooloongup", name: "Cooloongup", postcode: "6168", region: "south", wiki: "https://en.wikipedia.org/wiki/Cooloongup,_Western_Australia",
          note: "Cooloongup sits around its lake on Rockingham's eastern side — established homes, quiet streets, and the usual collection of second cars ageing in driveways.",
          contact: "We collect in Rockingham, and Cooloongup's right there with it. Second car aged out in the driveway? Call 0434 900 674 for a cash offer on the phone — then we collect, pay, and leave you the space. Same-day is possible more often than not down this way; ask when you call." },
        { slug: "hillman", name: "Hillman", postcode: "6168", region: "south", wiki: "https://en.wikipedia.org/wiki/Hillman,_Western_Australia",
          note: "Hillman is a small, settled Rockingham suburb — family homes where cars are bought to be used, used hard, and eventually replaced.",
          contact: "We collect from Hillman, so a dead car here doesn't wait long. Call 0434 900 674, tell us the make and what's wrong, and you'll have a firm cash offer in a couple of minutes. We collect from the driveway, pay on the spot, and the towing never costs you a cent." },
        { slug: "shoalwater", name: "Shoalwater", postcode: "6169", region: "south", wiki: "https://en.wikipedia.org/wiki/Shoalwater,_Western_Australia",
          note: "Shoalwater is the bay, the islands and the Penguin Island ferry — a boating suburb where the boat, the trailer and the tow car form a set, and sets retire together.",
          contact: "Shoalwater retirements usually come in sets: boat, trailer, and the car that towed them. We take whole sets. Call 0434 900 674, describe what you've got, and we'll price the clear-out in one go and come and collect it." },
        { slug: "peron", name: "Peron", postcode: "6168", region: "south", wiki: "https://en.wikipedia.org/wiki/Peron,_Western_Australia",
          note: "Peron is the Cape Peron pocket — a tiny coastal suburb by the causeway to Garden Island, where the sea air is constant and cars feel every day of it.",
          contact: "Tiny suburb, full service: We collect from Peron, so your pickup is just a phone call away. Car succumbed to the sea air? Ring 0434 900 674 — a complete car is worth real cash to us even out here, and we'll collect it within days. No distance surcharge, ever — the deal's the deal." }
      );

      SUBURBS.push(
        /* ---------------- Peel — Mandurah & surrounds ---------------- */
        { slug: "dawesville", name: "Dawesville", postcode: "6211", region: "peel", wiki: "https://en.wikipedia.org/wiki/Dawesville,_Western_Australia",
          note: "Dawesville sits between the estuary and the ocean, south of the Cut — canal homes, fishing boats, and cars that do the long Forrest Highway commute until they can't.",
          contact: "Dawesville is at the southern end of our Mandurah coverage, and we get down there all the time. Boat, trailer or car past its best? Call 0434 900 674, tell us what you've got, and we'll book in a pickup time that suits you. The cash offer and free towing are exactly the same as they'd be in Cardup — Peel gets the full local deal, not a watered-down version." },
        { slug: "halls-head", name: "Halls Head", postcode: "6210", region: "peel", wiki: "https://en.wikipedia.org/wiki/Halls_Head,_Western_Australia",
          note: "Halls Head is Mandurah's canal suburb — waterways, boats on jetties, and retirees whose second car does fewer kilometres every year until it does none.",
          contact: "Canal homes in Halls Head often come with a boat and a spare car, and both reach retirement together. If you're clearing either — or both — call 0434 900 674. We're in Mandurah constantly, so pickups here are easy to arrange, and we'll happily price a boat-and-car clear-out in one visit." },
        { slug: "erskine", name: "Erskine", postcode: "6210", region: "peel", wiki: "https://en.wikipedia.org/wiki/Erskine,_Western_Australia",
          note: "Erskine fronts the Peel Inlet on Mandurah's eastern shore — a quiet suburb of canals and newer estates where the estuary air keeps cars honest and rust busy.",
          contact: "Erskine's part of our greater Mandurah coverage, so your pickup is a phone call and a booking away. Call 0434 900 674, tell us the vehicle and where it sits — driveway, canal-side, garage — and we'll give you a cash offer and a day. Estuary-side access is familiar work for us." },
        { slug: "falcon", name: "Falcon", postcode: "6210", region: "peel", wiki: "https://en.wikipedia.org/wiki/Falcon,_Western_Australia",
          note: "Falcon is Mandurah's beachside original — older holiday homes turned permanent residences, boats everywhere, and sea air doing its work on every vehicle in the suburb.",
          contact: "Falcon's mix of boats, trailers and beach cars is right in our wheelhouse. Retiring any of them? Call 0434 900 674 and describe the lot — we'll price cars, boats and trailers together and collect the lot in a single visit. Salt damage doesn't scare us; complete vehicles are what we pay for." },
        { slug: "waroona", name: "Waroona", postcode: "6215", region: "peel", wiki: "https://en.wikipedia.org/wiki/Waroona,_Western_Australia",
          note: "Waroona is a farming town under the scarp — dairy country, the dam up the hill, and properties where vehicles and machinery work long lives in the paddock.",
          contact: "Waroona's practically the neighbourhood from Cardup — we're out that way all the time. Farm clean-outs especially: cars, utes, machinery, the scrap pile. Call 0434 900 674, walk us through the property, and we'll price the whole lot in cash and clear the lot." }
      );


      var REGIONS = {
        south:   { name: "South — our home ground", blurb: "Cardup is our base, so the southern suburbs and the rural fringe get our fastest pickups — often the same day you call." },
        southeast: { name: "South-East", blurb: "The corridor from Ascot and Welshpool through Cannington to Armadale's hills suburbs — close to home ground, so pickups out here are quick." },
        central: { name: "Central & West", blurb: "The city, the river suburbs and the coast from Fremantle to Cottesloe — we collect right across the central corridor." },
        northeast: { name: "North-East, the Valley & the Hills", blurb: "Swan Valley acreage, hills driveways and the big north-eastern suburbs — valley and hills clear-outs are some of our favourite work." },
        north:   { name: "North", blurb: "We collect right across the northern suburbs, with the same cash offers and free towing as everyone else." },
        peel: { name: "Peel — Mandurah & surrounds", blurb: "The Peel towns south of Rockingham are part of our southern home ground — same cash offers, same free towing and the same fast pickups as the rest of Perth." }
      };

      /* ============================ Rendering ============================ */
      var app = document.getElementById("app");

      var ICON_PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
      var ICON_MAIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';

      function callBtn(cls, label) {
        return '<a class="btn ' + (cls || "btn-call") + '" href="' + PHONE_TEL + '">' + ICON_PHONE + (label || ("Call " + PHONE_DISPLAY)) + "</a>";
      }
      function formBtn(cls, label) {
        return '<button class="btn ' + (cls || "btn-outline") + '" type="button" data-open-form>' + ICON_MAIL + (label || "Email us for a quote") + "</button>";
      }
      function talkBlock(heading, paragraphs) {
        var ps = paragraphs.map(function (p) { return "<p>" + p + "</p>"; }).join("");
        return '<section class="section"><div class="wrap"><div class="talk"><div><h2>' + heading + "</h2>" + ps +
          '<p class="hours-line">Open Monday to Saturday, 7:00am – 7:00pm. Closed Sundays.</p></div>' +
          '<div class="actions">' + callBtn() + formBtn() + "</div></div></div></section>";
      }
      function suburbChips(list) {
        return '<div class="chips">' + list.map(function (s) {
          return '<a class="chip" href="/area/' + s.slug + '">' + s.name + "<small>" + s.postcode + "</small></a>";
        }).join("") + "</div>";
      }
      function regionBlock(key) {
        var list = SUBURBS.filter(function (s) { return s.region === key; });
        return '<div class="region"><h3>' + REGIONS[key].name + '</h3><p class="rnote">' + REGIONS[key].blurb + "</p>" + suburbChips(list) + "</div>";
      }
      function servicesGrid(list) {
        return '<div class="grid services">' + list.map(function (s) {
          return '<a class="card" href="/service/' + s.slug + '"><h3>' + s.name + "</h3><p>" + s.short + '</p><span class="go">Find out more →</span></a>';
        }).join("") + "</div>";
      }
      function photoFigure(p) {
        return '<figure class="photo"><img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" /><figcaption>' + p.caption + "</figcaption></figure>";
      }

      function viewHome() {
        document.title = "A2Z Wreckers | Scrap Car Removal & Cash for Cars — Cardup, Perth WA";
        var gallery = [PHOTOS[1], PHOTOS[3], PHOTOS[5]].map(function (p) {
          return '<figure><img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" /><figcaption>' + p.caption + "</figcaption></figure>";
        }).join("");
        return "" +
        '<section class="hero"><img class="bg" src="' + PHOTOS[0].src + '" alt="' + PHOTOS[0].alt + '" /><div class="scrim"></div>' +
          '<div class="wrap hero-in"><span class="where">Based in Cardup · Covering all of Perth</span>' +
          "<h1>Cash for Cars Perth</h1>" +
          "<p>Free car removal across Perth &amp; Peel. We buy cars, trucks, 4WDs, vans, buses, boats, caravans and machinery — cash offers based on condition and value, free collection, no hidden towing charges.</p>" +
          '<div class="cta-row">' + callBtn() + '<button class="btn btn-ghost" type="button" data-open-form>' + ICON_MAIL + "Get a quote by email</button></div></div>" +
          '<div class="hero-facts"><div class="wrap">' +
          "<div><strong>Free towing</strong><span>On every vehicle we buy</span></div>" +
          "<div><strong>Cash on pickup</strong><span>Paid before we load up</span></div>" +
          "<div><strong>Any condition</strong><span>Running, damaged or unregistered</span></div>" +
          "<div><strong>Mon–Sat 7–7</strong><span>Based on Norman Rd, Cardup</span></div>" +
          "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="split"><div>' +
          "<h2>South-based, Perth-wide</h2>" +
          "<p>A2Z Wreckers runs out of our yard on Norman Road in Cardup, down in Perth's south. That's our home ground — Byford, Armadale, Kwinana, Rockingham and the rural fringe are same-day country for us. But our trucks run the freeways all week, so whether you're in Fremantle, Midland or Joondalup, you'll get the same deal: a straight cash offer, free towing, and a pickup time that suits you.</p>" +
          "<p>We take vehicles in any condition — accident-damaged, unregistered, not running, or just old and in the way — and we recycle them properly at the yard. Vehicles only, though: we don't sell car parts, so please don't ring us chasing a gearbox.</p>" +
          '<div class="cta-row" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">' + callBtn() + formBtn() + "</div></div>" +
          photoFigure(PHOTOS[6]) + "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>What we remove</h2><p>If it once moved under its own power — or was supposed to — we probably take it. Pick a service to see how it works.</p></div>' +
          servicesGrid(SERVICES) + "</div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>How it works</h2></div><div class="steps">' +
          '<div class="step"><div class="num">1</div><h3>Call or send the form</h3><p>Tell us the make, model, year and condition of the vehicle, and where it is. Two minutes on the phone is all it takes.</p></div>' +
          '<div class="step"><div class="num">2</div><h3>Get your cash offer</h3><p>We give you a firm offer on the spot. No obligation — if it does not work for you, no hard feelings and no follow-up calls.</p></div>' +
          '<div class="step"><div class="num">3</div><h3>We pay &amp; tow it away</h3><p>We come at the agreed time, hand you the cash, load the vehicle onto the tilt tray and take it away. Towing is always free.</p></div>' +
          "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>Straight off our yard &amp; truck</h2><p>Every photo on this site is ours — real pickups and the real Cardup yard, not stock images.</p></div>' +
          '<div class="gallery">' + gallery + "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>Makes we buy</h2><p>All makes and models, in any condition. These are the ones we see most:</p></div>' +
          '<div class="grid makes">' + MAKES.map(function (m) {
            return '<a class="card make-card" href="/make/' + m.slug + '"><span class="mname">' + m.name + '</span><p>Cash for ' + m.name + " vehicles</p></a>";
          }).join("") + "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>Areas we cover</h2><p>Our main hunting ground is the south around Cardup, but we cover the whole Perth metro. Find your suburb for the local details:</p></div>' +
          regionBlock("south") + regionBlock("southeast") + regionBlock("central") + regionBlock("northeast") + regionBlock("north") + regionBlock("peel") +
          "</div></section>" +

        '<section class="section"><div class="wrap"><div class="section-head"><h2>Questions people ask us</h2></div><div class="faq">' +
          "<details><summary>Do you really tow for free?</summary><p>Yes — if we buy your vehicle, towing is on us. The cash offer we make is the amount you receive; there are no towing fees or deductions when we arrive.</p></details>" +
          "<details><summary>My car isn't running and has no rego. Will you still take it?</summary><p>Absolutely. Not running, unregistered, damaged, written off — that's most of what we collect. It doesn't need to start, roll or even have keys for us to winch it onto the tray.</p></details>" +
          "<details><summary>How fast can you pick up?</summary><p>Around Cardup and the southern suburbs we can often pick up the same day. Further out, we'll arrange your pickup — usually within a couple of days.</p></details>" +
          "<details><summary>What paperwork is involved?</summary><p>Very little. You'll need photo ID and to sign a simple transfer/disposal form with us at pickup. If the car isn't in your name or you're dealing with a deceased estate or an abandoned vehicle at a rental, call us first and we'll talk you through it.</p></details>" +
          "<details><summary>Before pickup checklist</summary><p>Remove personal belongings and e-tags, have photo ID (WA driver licence) ready, and ask us about number-plate removal and Department of Transport refund guidance for your situation.</p></details>" +
          "<details><summary>Do you sell car parts?</summary><p>No — we're a removal and wrecking service only. We buy and collect whole vehicles and scrap; we don't sell parts to the public.</p></details>" +
          "</div></div></section>" +

        '<section class="section"><div class="wrap"><div class="heavy"><h2>Heavy &amp; commercial removal</h2><p>Mining machinery, trucks, buses, farm clear-outs and bulk scrap metal — high-value, heavy tilt-tray work is a core part of what we do from our Cardup yard. Fleet managers and site supervisors: one call clears dead assets and puts cash back in the business.</p><div class="cta-row" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:18px"><a class="btn btn-call" href="tel:+61434900674">Call 0434 900 674</a><a class="btn btn-ghost" href="/service/mining-machinery-removal">Mining machinery removal</a></div></div></div></section><section class="section"><div class="wrap"><div class="section-head"><h2>Google reviews</h2></div><div class="review-box"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p><strong>5.0 on Google</strong> — A2Z Wreckers, Cardup WA. Read our Google reviews, or leave one after your pickup and tell Perth how it went.</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=A2Z+Wreckers+Norman+Road+Cardup+WA+6122" target="_blank" rel="noopener">See A2Z Wreckers on Google</a></p></div></div></section><section class="section"><div class="wrap"><div class="section-head"><h2>Before pickup checklist</h2></div><ul class="ticks"><li>Remove personal belongings, e-tags, garage remotes and number-plate covers you want to keep.</li><li>Have photo ID (WA driver licence) ready, plus proof of ownership if you have it.</li><li>Number plates: we will talk you through removal and any Department of Transport registration refund guidance for your situation.</li><li>Clear access if you can — gate open, other cars moved, dogs inside.</li></ul></div></section>' +
        talkBlock("Talk to a human about your vehicle", [
          "No call centres, no scripts — when you ring A2Z Wreckers you talk to the people who'll actually come and get your vehicle. Tell us what you've got, where it is, and what shape it's in, and we'll give you a straight answer on what it's worth to us.",
          "Prefer to write it down? Use the email button and send the quote form instead — same people, same straight answers."
        ]);
      }

      function viewServices() {
        document.title = "Our Services | A2Z Wreckers — Cardup, Perth WA";
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › Services</div>' +
          "<h1>What we remove</h1>" +
          '<p class="lead">Cars, trucks, 4x4s, vans, buses, machinery, boats, caravans and scrap metal — bought for cash and towed away free, anywhere in Perth.</p></div></section>' +
          '<section class="section"><div class="wrap">' + servicesGrid(SERVICES) + "</div></section>" +
          talkBlock("Not sure which one fits?", [
            "Don't worry about picking the right label — if it has wheels (or used to float), just call us and describe it. We'll tell you straight away whether we can take it and what it's worth to us."
          ]);
      }

      function viewService(s) {
        document.title = s.name + " Perth | A2Z Wreckers";
        var others = SERVICES.filter(function (x) { return x.slug !== s.slug; }).slice(0, 4);
        var photo = PHOTOS[(SERVICES.indexOf(s) + 1) % PHOTOS.length];
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › <a href="/services">Services</a> › ' + s.name + "</div>" +
          "<h1>" + s.name + "</h1>" + '<p class="lead">' + s.short + "</p></div></section>" +
          '<figure class="page-photo"><img src="' + photo.src + '" alt="' + photo.alt + '" /></figure>' +
          '<section class="section"><div class="wrap"><div class="split"><div><h2>How it works</h2><p>' + s.body + "</p></div>" +
          '<div><h3 style="margin-bottom:14px">The short version</h3><ul class="ticks">' +
          s.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></div></div></div></section>" +
          '<section class="section"><div class="wrap"><div class="section-head"><h2>Other things we remove</h2></div>' + servicesGrid(others) + "</div></section>" +
          talkBlock("Get an offer for your " + s.name.toLowerCase().replace(" removal", "") + "", [
            "Call us with the details — make, model, year, condition and suburb — and we'll give you a firm cash offer on the spot. If it works for you, we book the pickup and bring the cash with us. Towing is free, every time."
          ]);
      }

      function viewAreas() {
        document.title = "Areas We Cover | A2Z Wreckers — Cardup & All Perth Suburbs";
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › Areas</div>' +
          "<h1>Areas we cover</h1>" +
          '<p class="lead">We\'re based in Cardup, so the south is our main ground — but we collect right across Perth. Every suburb page below is written for that suburb, with its own local contact notes.</p></div></section>' +
          '<section class="section"><div class="wrap">' + regionBlock("south") + regionBlock("southeast") + regionBlock("central") + regionBlock("northeast") + regionBlock("north") + regionBlock("peel") +
          '<p style="color:var(--muted)">Don\'t see your suburb? We almost certainly still cover it — call <a href="' + PHONE_TEL + '">' + PHONE_DISPLAY + "</a> and ask.</p></div></section>";
      }

      function wikiLink(s, text) {
        if (!s.wiki) return text;
        var a = s.slug === "kwinana" ? "Kwinana" : (s.slug === "perth" ? "Perth" : s.name);
        var i = text.indexOf(a);
        if (i < 0) return text;
        return text.slice(0, i) + '<!-- wiki-suburb-link --><a href="' + s.wiki + '" target="_blank" rel="noopener" title="' + a + ' on Wikipedia">' + a + "</a>" + text.slice(i + a.length);
      }

      function viewArea(s) {
        document.title = ({"kelmscott":"Cash for Cars Kelmscott 6111 | Scrap Car Removal, Free Towing | A2Z Wreckers","maddington":"Cash for Cars Maddington 6109 | Scrap Car Removal, Free Towing | A2Z Wreckers"}[s.slug]) || ("Car Removal " + s.name + " " + s.postcode + " | Cash for Cars, Scrap Car Removal — Free Towing | A2Z Wreckers");
        var nearby = SUBURBS.filter(function (x) { return x.region === s.region && x.slug !== s.slug; }).slice(0, 10);
        var photo = PHOTOS[(SUBURBS.indexOf(s) % PHOTOS.length)];
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › <a href="/areas">Areas</a> › ' + s.name + "</div>" +
          "<h1>Car removal in " + s.name + "</h1>" + '<p class="lead">' + wikiLink(s, s.note) + "</p></div></section>" +
          '<figure class="page-photo"><img src="' + photo.src + '" alt="' + photo.alt + '" /></figure>' +
          '<section class="section"><div class="wrap"><div class="split"><div>' +
          "<h2>What we collect in " + s.name + "</h2>" +
          "<p>Scrap and damaged cars, unregistered vehicles, old utes and 4x4s, vans, trucks, buses, machinery, boats, caravans and bulk scrap metal — if it's in " + (wikiLink(s, s.note) === s.note ? wikiLink(s, s.name) : s.name) + " and you want it gone, we'll pay cash for it and tow it away free.</p>" +
          "<p>Every pickup works the same way: you call, we make a firm offer, and at the agreed time we turn up with the tilt tray, pay you, load up and leave your place tidy.</p></div>" +
          '<div><h3 style="margin-bottom:14px">Popular in ' + s.name + '</h3><ul class="ticks">' +
          SERVICES.slice(0, 6).map(function (sv) { return '<li><a href="/service/' + sv.slug + '">' + sv.name + "</a></li>"; }).join("") +
          "</ul></div></div></div></section>" +
          talkBlock("Getting your vehicle removed in " + s.name, [s.contact]) +
          '<section class="section"><div class="wrap"><div class="section-head"><h2>Nearby suburbs we also cover</h2></div>' + suburbChips(nearby) + "</div></section>";
      }

      function viewMakes() {
        document.title = "Makes We Buy | A2Z Wreckers — Perth WA";
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › Makes</div>' +
          "<h1>Makes we buy</h1>" +
          '<p class="lead">All makes and models, any age, any condition. These are the badges we collect most often — if yours isn\'t listed, we almost certainly still want it.</p></div></section>' +
          '<section class="section"><div class="wrap"><div class="grid makes">' +
          MAKES.map(function (m) {
            return '<a class="card make-card" href="/make/' + m.slug + '"><span class="mname">' + m.name + '</span><p>' + m.models + "</p></a>";
          }).join("") + "</div></div></section>" +
          talkBlock("Got a different badge in the driveway?", [
            "European, Korean, American, Japanese — if it's a vehicle, we'll price it. Call with the make, model and year and we'll give you a cash offer on the spot."
          ]);
      }

      function viewMake(m) {
        document.title = "Cash for " + m.name + " Cars Perth | A2Z Wreckers";
        var photo = PHOTOS[(MAKES.indexOf(m) + 2) % PHOTOS.length];
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › <a href="/makes">Makes</a> › ' + m.name + "</div>" +
          "<h1>Cash for " + m.name + " vehicles</h1>" + '<p class="lead">We buy and remove: ' + m.models + " — and every other " + m.name + " besides.</p></div></section>" +
          '<figure class="page-photo"><img src="' + photo.src + '" alt="' + photo.alt + '" /></figure>' +
          '<section class="section"><div class="wrap"><p style="max-width:68ch">' + m.body + "</p>" +
          '<div class="cta-row" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">' + callBtn() + formBtn() + "</div></div></section>" +
          '<section class="section"><div class="wrap"><div class="section-head"><h2>Other makes we buy</h2></div><div class="chips">' +
          MAKES.filter(function (x) { return x.slug !== m.slug; }).map(function (x) {
            return '<a class="chip" href="/make/' + x.slug + '">' + x.name + "</a>";
          }).join("") + "</div></div></section>";
      }

      function viewContact() {
        document.title = "Contact Us | A2Z Wreckers — 0434 900 674, Cardup WA";
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> › Contact</div>' +
          "<h1>Contact A2Z Wreckers</h1>" +
          '<p class="lead">The fastest way to a cash offer is a phone call. Prefer writing? The email button opens our quote form — it never dumps you into your email app.</p></div></section>' +
          '<section class="section"><div class="wrap"><div class="split"><div>' +
          "<h2>Our details</h2>" +
          '<p><strong>Yard:</strong> Norman Road, Cardup WA 6122<br /><strong>Phone:</strong> <a href="' + PHONE_TEL + '">' + PHONE_DISPLAY + '</a><br /><strong>Email:</strong> ' + EMAIL + " (use the quote form below or the email button — it's the quickest way to reach us in writing)</p>" +
          "<p>We're a collection service: we come to you. You don't need to bring the vehicle anywhere — our trucks cover Perth from the yard in Cardup.</p>" +
          '<div class="cta-row" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">' + callBtn() + formBtn("btn-dark", "Open the quote form") + "</div></div>" +
          '<div><h3 style="margin-bottom:12px">Opening hours</h3><table class="hours">' +
          "<tr><th>Monday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Tuesday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Wednesday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Thursday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Friday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Saturday</th><td>7:00am – 7:00pm</td></tr>" +
          "<tr><th>Sunday</th><td>Closed</td></tr></table></div></div></div></section>" +
          '<section class="section"><div class="wrap"><div class="section-head"><h2>Main areas</h2><p>Cardup and the south are home ground; the rest of Perth is a freeway run away.</p></div>' +
          regionBlock("south") + regionBlock("southeast") + regionBlock("central") + regionBlock("northeast") + regionBlock("north") + regionBlock("peel") + "</div></section>";
      }


      function viewSimple(title, h1, bodyHtml) {
        document.title = title;
        return '<section class="page-hero"><div class="wrap"><div class="crumbs"><a href="/">Home</a> \u203a ' + h1 + "</div><h1>" + h1 + '</h1></div></section><section class="section"><div class="wrap"><div style="max-width:72ch">' + bodyHtml + "</div></div></section>" + talkBlock("Talk to A2Z Wreckers", ["Call 0434 900 674, Mon\u2013Sat 7am\u20137pm, or send the quote form and we will call you back with a cash offer."]);
      }
      function viewFaq() {
        return viewSimple("FAQ | A2Z Wreckers \u2014 Cash for Cars Perth", "Frequently asked questions",
          '<div class="faq">' +
          "<details open><summary>Before pickup checklist</summary><p>Remove personal belongings and e-tags, have photo ID (WA driver licence) ready, and ask us about number-plate removal and Department of Transport registration refund guidance.</p></details>" +
          "<details><summary>Do you really tow for free?</summary><p>Yes. If we buy your vehicle, towing is free and nothing is deducted from the cash offer agreed on the phone.</p></details>" +
          "<details><summary>What do you buy?</summary><p>Cars, trucks, 4WDs, vans, buses, boats, caravans, machinery, mining machinery and bulk scrap metal across Perth metro and Peel.</p></details>" +
          "<details><summary>Do you sell car parts?</summary><p>No \u2014 whole vehicles only. We do not sell parts to the public.</p></details>" +
          "<details><summary>What paperwork do I need?</summary><p>Photo ID and proof of ownership if you have it. We sign a simple transfer/disposal form with you at pickup.</p></details></div>");
      }
      function viewNotFound() {
        document.title = "Page not found | A2Z Wreckers";
        return '<section class="page-hero"><div class="wrap"><h1>That page has been towed away</h1>' +
          '<p class="lead">Sorry — we can\'t find that page. Try the <a href="/">home page</a>, our <a href="/services">services</a>, or just call us on <a href="' + PHONE_TEL + '">' + PHONE_DISPLAY + "</a>.</p></div></section>";
      }

      /* ============================ Router ============================ */
      function render() {
        if (location.hash && location.hash.indexOf("#/") === 0) { history.replaceState(null, "", location.hash.slice(1)); }
        var path = location.pathname.replace(/^\//, "");
        var parts = path.split("/").filter(Boolean);
        var html, route = "home";
        if (parts.length === 0) { html = viewHome(); }
        else if (parts[0] === "services") { html = viewServices(); route = "services"; }
        else if (parts[0] === "service" && parts[1]) {
          var sv = SERVICES.filter(function (x) { return x.slug === parts[1]; })[0];
          html = sv ? viewService(sv) : viewNotFound(); route = "services";
        }
        else if (parts[0] === "areas") { html = viewAreas(); route = "areas"; }
        else if (parts[0] === "area" && parts[1]) {
          var sb = SUBURBS.filter(function (x) { return x.slug === parts[1]; })[0];
          html = sb ? viewArea(sb) : viewNotFound(); route = "areas";
        }
        else if (parts[0] === "makes") { html = viewMakes(); route = "makes"; }
        else if (parts[0] === "make" && parts[1]) {
          var mk = MAKES.filter(function (x) { return x.slug === parts[1]; })[0];
          html = mk ? viewMake(mk) : viewNotFound(); route = "makes";
        }
        else if (parts[0] === "contact") { html = viewContact(); route = "contact"; }
        else if (parts[0] === "faq") { html = viewFaq(); route = "faq"; }
        else if (parts[0] === "privacy") { html = viewSimple("Privacy Policy | A2Z Wreckers", "Privacy policy", "<p>A2Z Wreckers (Norman Road, Cardup WA 6122, 0434 900 674, azwreckers@gmail.com) collects only the details you send us \u2014 name, phone, email, suburb and vehicle details \u2014 to give you a quote and arrange pickup. We do not sell your details. Quote forms are processed by Formspree and delivered to our business email. To ask what we hold about you, or to have it deleted, call or email us.</p>"); route = "privacy"; }
        else if (parts[0] === "terms") { html = viewSimple("Terms & Conditions | A2Z Wreckers", "Terms and conditions", "<p>Cash offers are based on the make, model, year, condition and location you describe, and are confirmed when we see the vehicle. Towing is free for vehicles we buy. You must be the owner, or authorised by the owner, to sell the vehicle, and photo ID is required at pickup. Hours Mon\u2013Sat 7am\u20137pm, Sunday closed. Service area Perth metro and Peel.</p>"); route = "terms"; }
        else { html = viewNotFound(); }
        app.innerHTML = html;
        document.querySelectorAll("nav.main a[data-route]").forEach(function (a) {
          if (a.getAttribute("data-route") === route) { a.setAttribute("aria-current", "page"); }
          else { a.removeAttribute("aria-current"); }
        });
        window.scrollTo(0, 0);
      }
      window.addEventListener("popstate", render);

      /* Footer service links */
      document.getElementById("footer-services").innerHTML = SERVICES.slice(0, 8).map(function (s) {
        return '<li><a href="/service/' + s.slug + '">' + s.name + "</a></li>";
      }).join("") + '<li><a href="/services">See all services →</a></li>';

      /* ============================ Quote pop-up ============================ */
      var backdrop = document.getElementById("quote-backdrop");
      var form = document.getElementById("quote-form");
      var statusBox = document.getElementById("quote-status");
      var submitBtn = document.getElementById("quote-submit");
      var lastFocus = null;

      function openForm() {
        lastFocus = document.activeElement;
        backdrop.classList.add("open");
        document.body.style.overflow = "hidden";
        var first = form.querySelector("input[name=name]");
        if (first) { first.focus(); }
      }
      function closeForm() {
        backdrop.classList.remove("open");
        document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
      }
      document.addEventListener("click", function (e) {
        var t = e.target.closest("[data-open-form]");
        if (t) { e.preventDefault(); openForm(); }
      });
      document.getElementById("quote-close").addEventListener("click", closeForm);
      backdrop.addEventListener("click", function (e) { if (e.target === backdrop) { closeForm(); } });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && backdrop.classList.contains("open")) { closeForm(); }
      });

      function showStatus(kind, html) {
        statusBox.className = "form-status show " + kind;
        statusBox.innerHTML = html;
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = form.elements.name.value.trim();
        var phone = form.elements.phone.value.trim();
        var email = form.elements.email.value.trim();
        var vehicle = form.elements.vehicle ? form.elements.vehicle.value.trim() : [form.elements.make && form.elements.make.value, form.elements.model && form.elements.model.value, form.elements.year && form.elements.year.value].filter(Boolean).join(" ").trim();
        if (!name || !phone || !vehicle) {
          showStatus("warn", "We need your name, phone number and the vehicle details to give you an offer — those three are the minimum.");
          return;
        }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showStatus("warn", "Please add a valid email address so we can reply to you by email.");
          form.elements.email.focus();
          return;
        }
        if (FORM_ENDPOINT.indexOf("REPLACE_WITH") !== -1) {
          /* Endpoint not wired yet — be straight with the visitor. */
          showStatus("warn", "Thanks " + name.split(" ")[0] + " — this form isn't connected to our inbox just yet, so your details haven't been sent. Please call us on <a href='" + PHONE_TEL + "'>" + PHONE_DISPLAY + "</a> and we'll give you your offer straight away.");
          return;
        }
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";
        var data = new FormData(form);
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { "Accept": "application/json" } })
          .then(function (res) {
            if (res.ok) {
              form.reset();
              showStatus("ok", "Thanks " + name.split(" ")[0] + " — we've got your details and we'll call you back shortly with your offer. If it's urgent, call us on <a href='" + PHONE_TEL + "'>" + PHONE_DISPLAY + "</a>.");
            } else {
              /* Refused by Formspree: show its real error when it gives one. */
              return res.json().then(function (d) {
                var msg = d && d.errors && d.errors[0] && d.errors[0].message;
                showStatus("warn", (msg ? "Formspree said: " + msg + " - " : "Something went wrong sending that. ") + "Please call us on <a href='" + PHONE_TEL + "'>" + PHONE_DISPLAY + "</a> and we'll sort your quote over the phone.");
              }).catch(function () {
                showStatus("warn", "Something went wrong sending that. Please call us on <a href='" + PHONE_TEL + "'>" + PHONE_DISPLAY + "</a> and we'll sort your quote over the phone.");
              });
            }
          })
          .catch(function () {
            showStatus("warn", "Something went wrong sending that. Please call us on <a href='" + PHONE_TEL + "'>" + PHONE_DISPLAY + "</a> and we'll sort your quote over the phone.");
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send my details";
          });
      });

      /* Footer Maps fallback for older static pages */
      (function(){try{var f=document.querySelector("footer");if(f&&!f.querySelector('a[href*="google.com/maps"]')){var p=document.createElement("p");p.innerHTML='<a href="https://www.google.com/maps/search/?api=1&query=A2Z+Wreckers+Norman+Road+Cardup+WA+6122" target="_blank" rel="noopener" aria-label="Find A2Z Wreckers on Google Maps">Find us on Google Maps</a>';var g=f.querySelector(".footer-grid>div")||f;if(g&&g.appendChild)g.appendChild(p);}}catch(e){}})();
      render();


      document.addEventListener("submit", function (e) {
        var f = e.target.closest(".hero-quote-form"); if (!f) return;
        e.preventDefault();
        var st = f.querySelector(".hero-status"); var btn = f.querySelector("button[type=submit]");
        if (!f.elements.name.value.trim() || !f.elements.phone.value.trim() || !f.elements.vehicle.value.trim()) {
          st.className = "form-status hero-status show warn"; st.textContent = "We need your name, phone and vehicle details to give you an offer."; return;
        }
        btn.disabled = true; btn.textContent = "Sending\u2026";
        fetch(FORM_ENDPOINT, { method: "POST", body: new FormData(f), headers: { "Accept": "application/json" } })
          .then(function (res) { if (!res.ok) throw new Error("send failed");
            f.reset(); st.className = "form-status hero-status show ok";
            st.innerHTML = "Thanks \u2014 we have your details and will call you back shortly with your offer. Urgent? Call <a href='tel:+61434900674'>0434 900 674</a>.";
          }).catch(function () { st.className = "form-status hero-status show warn";
            st.innerHTML = "Something went wrong sending that. Please call <a href='tel:+61434900674'>0434 900 674</a> and we will sort your quote over the phone.";
          }).finally(function () { btn.disabled = false; btn.textContent = "Get my cash offer"; });
      });

/* Christmas closure popup 2026 — auto-expires 6 Jan 2027. Remove after 6 Jan: delete this block (A2Z: end of assets/app.js; Neerabup: inline block in index.html; CBD: /assets/christmas-popup.js + script tag). */
(function(){
  try{
    var now=new Date();
    if(now>=new Date('2027-01-06T00:00:00+08:00'))return;
    if(sessionStorage.getItem('christmas-popup-2026'))return;
    sessionStorage.setItem('christmas-popup-2026','1');
  }catch(e){}
  function show(){
    if(document.getElementById('christmas-popup'))return;
    var accent='#f5c400', dark='#14161a';
    var wrap=document.createElement('div');
    wrap.id='christmas-popup';
    wrap.setAttribute('role','dialog'); wrap.setAttribute('aria-modal','true');
    wrap.setAttribute('aria-label','Christmas closure notice');
    wrap.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(10,10,10,.62);font-family:Arial,Helvetica,sans-serif;box-sizing:border-box';
    wrap.innerHTML=
      '<div style="position:relative;max-width:460px;width:100%;background:#fff;border-radius:24px;padding:30px 26px 26px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.35);box-sizing:border-box;border-top:6px solid '+accent+'">'
      +'<button type="button" aria-label="Close" id="christmas-popup-close" style="position:absolute;top:10px;right:12px;border:0;background:#f1f1f1;color:#333;width:34px;height:34px;border-radius:50%;font-size:19px;line-height:1;cursor:pointer">&times;</button>'
      +'<div style="display:inline-block;background:#14161a;color:#f5c400;font-weight:800;font-size:20px;letter-spacing:1px;padding:8px 18px;border-radius:999px;margin-bottom:4px">A2Z WRECKERS</div>'
      +'<div style="font-size:12px;letter-spacing:2.5px;font-weight:700;color:'+accent+';text-transform:uppercase;margin:6px 0 8px">&#127876; Season&rsquo;s Greetings &#127876;</div>'
      +'<h2 style="margin:0 0 10px;font-size:25px;line-height:1.25;color:'+dark+'">Merry Christmas &amp; Happy New Year<br>from A2Z Wreckers</h2><div style="font-size:17px;font-weight:700;color:'+dark+';margin:0 0 12px">Closed to the public<br>21 December &ndash; 5 January</div>'
      +'<p style="margin:0 0 12px;font-size:16px;line-height:1.55;color:#444">A2Z Wreckers will be closed to the public from <strong>Monday 21 December 2026</strong> and will reopen on <strong>Wednesday 6 January 2027</strong>.</p>'
      +'<p style="margin:0 0 20px;font-size:16px;line-height:1.55;color:#444">We are <strong>still attending calls and collecting cars</strong> throughout the break &mdash; so please don&rsquo;t hesitate to get in touch.</p>'
      +'<a href="tel:+61434900674" style="display:block;background:'+accent+';color:#fff;text-decoration:none;font-weight:700;font-size:17px;padding:14px 18px;border-radius:999px;margin-bottom:10px">Call 0434 900 674</a>'
      +'<a href="/contact" id="christmas-popup-quote" style="display:block;background:#fff;color:'+dark+';text-decoration:none;font-weight:700;font-size:16px;padding:13px 18px;border-radius:999px;border:2px solid '+dark+'">Request a Free Quote</a>'
      +'<p style="margin:16px 0 0;font-size:13px;color:#888">Thank you for your support this year &mdash; we look forward to helping you in 2027!</p>'
      +'</div>';
    document.body.appendChild(wrap);
    function close(){ if(wrap.parentNode)wrap.parentNode.removeChild(wrap); }
    document.getElementById('christmas-popup-close').addEventListener('click',close);
    wrap.addEventListener('click',function(ev){ if(ev.target===wrap)close(); });
    document.addEventListener('keydown',function(ev){ if(ev.key==='Escape')close(); });
    setTimeout(close,15000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(show,600);});
  else setTimeout(show,600);
})();

    