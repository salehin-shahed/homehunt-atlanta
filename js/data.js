/* HomeHunt — sample listing data (DEMO ONLY).
   These are fictional sample homes used to demonstrate the app.
   Photos are real free stock photos from Unsplash (images.unsplash.com) for illustration only — not the actual fictional homes.
   Street numbers/names are invented; neighbourhood names are real
   Atlanta-area neighbourhoods. Never present them as real listings. */

const LISTINGS = [
  {
    id: 1, photo: "images/1600596542815-ffad4c1539a9.jpg", title: "Modern Craftsman on a Quiet Cul-de-Sac",
    address: "1284 Willow Creek Ln", neighborhood: "Buckhead",
    price: 1250000, oldPrice: null, beds: 5, baths: 5, sqft: 4200, lotSqft: 17424,
    type: "House", status: "New", yearBuilt: 2019, parking: 2, hoa: 0,
    daysOnMarket: 4,
    features: ["Chef's kitchen", "Quartz counters", "Home office", "Finished basement", "Pool", "Smart home", "Fireplace", "Walk-in closets"],
    desc: "A light-filled modern Craftsman with a double-height great room, a chef's kitchen that opens to the terrace, and a primary suite with a spa bath. The finished terrace level works as a guest suite or home theatre."
  },
  {
    id: 2, photo: "images/1522708323590-d24dbb6b0267.jpg", title: "Skyline Corner Condo with Floor-to-Ceiling Glass",
    address: "912 Juniper Walk NE, Unit 1804", neighborhood: "Midtown",
    price: 485000, oldPrice: null, beds: 2, baths: 2, sqft: 1150, lotSqft: 0,
    type: "Condo", status: "Open House", yearBuilt: 2021, parking: 1, hoa: 410,
    daysOnMarket: 11,
    features: ["Floor-to-ceiling windows", "Stainless appliances", "Community gym", "Walk to MARTA", "Concierge", "Rooftop deck"],
    desc: "Corner unit with skyline views from every room, an open living plan, and a building full of amenities — gym, rooftop deck and concierge. Steps to Piedmont Park and the BeltLine."
  },
  {
    id: 3, photo: "images/1570129477492-45c003edd2be.jpg", title: "Renovated 1960s Ranch near Downtown Decatur",
    address: "47 Magnolia Grove Dr", neighborhood: "Decatur",
    price: 675000, oldPrice: 715000, beds: 4, baths: 3, sqft: 2400, lotSqft: 13068,
    type: "House", status: "Price Drop", yearBuilt: 1962, parking: 2, hoa: 0,
    daysOnMarket: 32,
    features: ["Renovated kitchen", "Hardwood floors", "Screened porch", "Fenced yard", "New roof", "Home office"],
    desc: "Fully renovated ranch on a flat, fenced lot: new kitchen with island, refinished hardwoods throughout, and a screened porch made for long evenings. Walk to the square."
  },
  {
    id: 4, photo: "images/1568605114967-8130f3a36994.jpg", title: "Charming Bungalow with a Big Front Porch",
    address: "208 Hazelwood Ave SE", neighborhood: "East Atlanta",
    price: 429000, oldPrice: null, beds: 3, baths: 2, sqft: 1680, lotSqft: 8712,
    type: "House", status: "For Sale", yearBuilt: 2018, parking: 1, hoa: 0,
    daysOnMarket: 18,
    features: ["Front porch", "Hardwood floors", "Fenced yard", "Fireplace", "Stainless appliances", "Walk-in closets"],
    desc: "A storybook bungalow with a deep front porch, open living and dining, and a fenced backyard with a deck. One of the friendliest streets in the village."
  },
  {
    id: 5, photo: "images/1600047509807-ba8f99d2cdde.jpg", title: "End-Unit Townhome with Rooftop Terrace",
    address: "315 Paces Mill Ct NW", neighborhood: "Vinings",
    price: 559000, oldPrice: null, beds: 3, baths: 3, sqft: 1980, lotSqft: 2178,
    type: "Townhouse", status: "New", yearBuilt: 2020, parking: 2, hoa: 285,
    daysOnMarket: 6,
    features: ["Rooftop terrace", "Chef's kitchen", "Quartz counters", "Home office", "Walk-in closets", "EV charger"],
    desc: "Bright end-unit townhome with three finished levels, a rooftop terrace for sunset dinners, and a two-car garage with EV charging. Low-maintenance living near the river trails."
  },
  {
    id: 6, photo: "images/1512917774080-9991f1c4c750.jpg", title: "Estate-Style Home on a Wooded Acre",
    address: "770 Glenridge Oaks Dr", neighborhood: "Sandy Springs",
    price: 895000, oldPrice: null, beds: 5, baths: 4, sqft: 3600, lotSqft: 43560,
    type: "House", status: "For Sale", yearBuilt: 2005, parking: 3, hoa: 0,
    daysOnMarket: 24,
    features: ["Pool", "Finished basement", "Home office", "Fireplace", "Walk-in closets", "Three-car garage", "Fenced yard"],
    desc: "A wooded acre of privacy with a pool, a terrace-level suite, and a kitchen built for hosting. Top-rated schools and quick access to GA-400."
  },
  {
    id: 7, photo: "images/1580587771525-78b9dba3b914.jpg", title: "Solid 4-Bedroom with a Finished Basement",
    address: "1560 Cedar Bluff Way", neighborhood: "Marietta",
    price: 385000, oldPrice: null, beds: 4, baths: 2, sqft: 1950, lotSqft: 10890,
    type: "House", status: "For Sale", yearBuilt: 1998, parking: 2, hoa: 45,
    daysOnMarket: 15,
    features: ["Finished basement", "Fenced yard", "Fireplace", "New roof", "Stainless appliances", "Home office"],
    desc: "A well-kept family home with a finished basement, a big fenced yard, and a swim/tennis community. Great starter-to-forever value."
  },
  {
    id: 8, photo: "images/1560448204-e02f11c3d0e2.jpg", title: "Updated Condo Minutes from the Village",
    address: "1405 Dresden Row NE, Unit 204", neighborhood: "Brookhaven",
    price: 329000, oldPrice: null, beds: 2, baths: 2, sqft: 1080, lotSqft: 0,
    type: "Condo", status: "For Sale", yearBuilt: 2016, parking: 1, hoa: 340,
    daysOnMarket: 21,
    features: ["Updated kitchen", "Hardwood floors", "Community gym", "Pool", "Walk-in closets", "Balcony"],
    desc: "Updated two-bedroom with an open kitchen, balcony, and a pool and gym downstairs. Walk to Town Brookhaven's restaurants and shops."
  },
  {
    id: 9, photo: "images/1449844908441-8829872d2607.jpg", title: "1925 Craftsman, Fully Restored in 2023",
    address: "63 Ormewood Park SE", neighborhood: "Grant Park",
    price: 749000, oldPrice: null, beds: 4, baths: 3, sqft: 2650, lotSqft: 10890,
    type: "House", status: "For Sale", yearBuilt: 1925, parking: 2, hoa: 0,
    daysOnMarket: 27,
    features: ["Restored original details", "Chef's kitchen", "Hardwood floors", "Screened porch", "Fenced yard", "Fireplace"],
    desc: "A 1925 Craftsman brought back to life: original hardwoods and built-ins, a brand-new chef's kitchen, and a screened porch over a deep fenced garden."
  },
  {
    id: 10, photo: "images/1576941089067-2de3c901e126.jpg", title: "Kirkwood Cottage with a Studio Shed",
    address: "219 Howard St NE", neighborhood: "Kirkwood",
    price: 545000, oldPrice: null, beds: 3, baths: 2, sqft: 1750, lotSqft: 8712,
    type: "House", status: "For Sale", yearBuilt: 1940, parking: 1, hoa: 0,
    daysOnMarket: 13,
    features: ["Studio shed", "Hardwood floors", "Fenced yard", "Fireplace", "Home office", "Front porch"],
    desc: "A classic Kirkwood cottage with a detached studio shed — perfect office or art room — plus a shady front porch and a fenced garden."
  },
  {
    id: 11, photo: "images/1605146769289-440113cc3d00.jpg", title: "Druid Hills Classic on a Tree-Lined Street",
    address: "88 Oakdale Ridge NE", neighborhood: "Druid Hills",
    price: 985000, oldPrice: null, beds: 5, baths: 4, sqft: 3900, lotSqft: 21780,
    type: "House", status: "For Sale", yearBuilt: 1938, parking: 2, hoa: 0,
    daysOnMarket: 41,
    features: ["Original details", "Chef's kitchen", "Fireplace", "Home office", "Walk-in closets", "Screened porch", "Fenced yard"],
    desc: "A gracious 1938 classic with a sunroom, a library, and a kitchen that keeps the home's soul while cooking like new. One of the prettiest streets in Druid Hills."
  },
  {
    id: 12, photo: "images/1605276374104-dee2a0ed3cd6.jpg", title: "Like-New Townhome near the Rail Trail",
    address: "4100 Chamblee Tucker Rd, Unit 12", neighborhood: "Chamblee",
    price: 449000, oldPrice: null, beds: 3, baths: 2, sqft: 1520, lotSqft: 1307,
    type: "Townhouse", status: "For Sale", yearBuilt: 2022, parking: 2, hoa: 240,
    daysOnMarket: 9,
    features: ["Like-new condition", "Quartz counters", "Stainless appliances", "Home office", "Balcony", "Walk-in closets"],
    desc: "Barely-lived-in townhome with a bright open main level, a primary suite with a walk-in closet, and the rail trail at the end of the street."
  },
  {
    id: 13, photo: "images/1502672260266-1c1ef2d93688.jpg", title: "High-Rise Two-Bedroom with a View Corridor",
    address: "1080 Peachtree Walk NE, Unit 2209", neighborhood: "Midtown",
    price: 620000, oldPrice: null, beds: 2, baths: 2, sqft: 1340, lotSqft: 0,
    type: "Condo", status: "Open House", yearBuilt: 2023, parking: 2, hoa: 465,
    daysOnMarket: 8,
    features: ["Floor-to-ceiling windows", "Chef's kitchen", "Community gym", "Rooftop deck", "Concierge", "Smart home"],
    desc: "A 22nd-floor two-bedroom with a view corridor over the skyline, a chef's kitchen, and full-service amenities. Live above it all."
  },
  {
    id: 14, photo: "images/1613490493576-7fde63acd811.jpg", title: "New-Build Luxury in the Heart of Buckhead",
    address: "520 Habersham Mill Rd NW", neighborhood: "Buckhead",
    price: 1095000, oldPrice: null, beds: 5, baths: 4, sqft: 3800, lotSqft: 13068,
    type: "House", status: "For Sale", yearBuilt: 2015, parking: 3, hoa: 0,
    daysOnMarket: 36,
    features: ["Chef's kitchen", "Pool", "Smart home", "Home office", "Fireplace", "Three-car garage", "Walk-in closets"],
    desc: "A 2015 luxury build with a resort-style pool, a main-level primary suite, and smart-home systems throughout. Minutes to Lenox and Phipps."
  },
  {
    id: 15, photo: "images/1583608205776-bfd35f0d9f83.jpg", title: "Affordable Brick Ranch with a Big Yard",
    address: "1732 Ben Hill Rd", neighborhood: "East Point",
    price: 289000, oldPrice: null, beds: 3, baths: 2, sqft: 1420, lotSqft: 13068,
    type: "House", status: "For Sale", yearBuilt: 1975, parking: 1, hoa: 0,
    daysOnMarket: 19,
    features: ["Brick exterior", "Fenced yard", "Fireplace", "New roof", "Hardwood floors", "Storage shed"],
    desc: "An honest brick ranch on a big flat lot — fresh paint, new roof, and room to grow. One of the best values inside the perimeter."
  },
  {
    id: 16, photo: "images/1493809842364-78817add7ffb.jpg", title: "Walkable Decatur Condo with a Patio",
    address: "250 Church St, Unit 3B", neighborhood: "Decatur",
    price: 395000, oldPrice: null, beds: 2, baths: 1, sqft: 980, lotSqft: 0,
    type: "Condo", status: "For Sale", yearBuilt: 2019, parking: 1, hoa: 310,
    daysOnMarket: 14,
    features: ["Private patio", "Updated kitchen", "Hardwood floors", "Walk to MARTA", "Community gym", "Stainless appliances"],
    desc: "A sunny two-bedroom with a private patio, steps to the Decatur square, MARTA, and the farmers market. Lock-and-leave living."
  },
  {
    id: 17, photo: "images/1564013799919-ab600027ffc6.jpg", title: "Four-Bedroom in a Swim Community",
    address: "4420 Nickajack Creek Dr SE", neighborhood: "Smyrna",
    price: 465000, oldPrice: null, beds: 4, baths: 3, sqft: 2100, lotSqft: 10019,
    type: "House", status: "For Sale", yearBuilt: 2001, parking: 2, hoa: 120,
    daysOnMarket: 22,
    features: ["Swim community", "Fenced yard", "Fireplace", "Home office", "Stainless appliances", "Walk-in closets"],
    desc: "A comfortable four-bedroom in a swim/tennis community, with a vaulted great room and a level backyard made for summer."
  },
  {
    id: 18, photo: "images/1536376072261-38c75010e6c9.jpg", title: "Starter One-Bedroom with City Views",
    address: "855 Juniper St NE, Unit 512", neighborhood: "Midtown",
    price: 299000, oldPrice: null, beds: 1, baths: 1, sqft: 760, lotSqft: 0,
    type: "Condo", status: "For Sale", yearBuilt: 2010, parking: 1, hoa: 365,
    daysOnMarket: 29,
    features: ["City views", "Updated kitchen", "Community gym", "Pool", "Walk to MARTA", "Balcony"],
    desc: "The smartest first home in Midtown: a bright one-bedroom with city views, a pool and gym downstairs, and MARTA around the corner."
  },
  {
    id: 19, photo: "images/1600047509358-9dc75507daeb.jpg", title: "Brand-New Townhome with a Chef's Kitchen",
    address: "2710 Brookhaven Walk NE", neighborhood: "Brookhaven",
    price: 585000, oldPrice: null, beds: 3, baths: 3, sqft: 1870, lotSqft: 1742,
    type: "Townhouse", status: "New", yearBuilt: 2024, parking: 2, hoa: 275,
    daysOnMarket: 3,
    features: ["Chef's kitchen", "Quartz counters", "Rooftop terrace", "Home office", "Walk-in closets", "EV charger"],
    desc: "A 2024-built townhome with a chef's kitchen, a rooftop terrace, and a primary suite that feels like a hotel. Walk to the village."
  },
  {
    id: 20, photo: "images/1600585154340-be6161a56a0c.jpg", title: "Roswell Family Home near the River",
    address: "102 Riverbend Chase", neighborhood: "Roswell",
    price: 720000, oldPrice: null, beds: 4, baths: 3, sqft: 2900, lotSqft: 17424,
    type: "House", status: "For Sale", yearBuilt: 1995, parking: 2, hoa: 85,
    daysOnMarket: 17,
    features: ["Finished basement", "Fenced yard", "Fireplace", "Home office", "Walk-in closets", "Screened porch"],
    desc: "A classic Roswell family home with a finished basement, a screened porch, and the Chattahoochee river trails five minutes away."
  },
  {
    id: 21, photo: "images/1592595896551-12b371d546d5.jpg", title: "1950s Ranch, Updated Top to Bottom",
    address: "74 Avondale Lake Dr", neighborhood: "Avondale Estates",
    price: 610000, oldPrice: null, beds: 3, baths: 2, sqft: 1980, lotSqft: 15246,
    type: "House", status: "For Sale", yearBuilt: 1952, parking: 2, hoa: 0,
    daysOnMarket: 26,
    features: ["Updated kitchen", "Hardwood floors", "Fenced yard", "Fireplace", "Home office", "New roof"],
    desc: "A 1952 ranch updated top to bottom — new kitchen and baths, refinished floors, and a wide flat yard under old oaks."
  },
  {
    id: 22, photo: "images/1484154218962-a197022b5858.jpg", title: "Sandy Springs Condo with a Garden Balcony",
    address: "6300 Roswell Rd NE, Unit 708", neighborhood: "Sandy Springs",
    price: 415000, oldPrice: null, beds: 2, baths: 2, sqft: 1210, lotSqft: 0,
    type: "Condo", status: "For Sale", yearBuilt: 2018, parking: 2, hoa: 395,
    daysOnMarket: 12,
    features: ["Garden balcony", "Updated kitchen", "Community gym", "Pool", "Walk-in closets", "Stainless appliances"],
    desc: "A quiet seventh-floor two-bedroom with a garden balcony, a pool and gym, and two parking spaces. Easy commute in every direction."
  },
  {
    id: 23, photo: "images/1523217582562-09d0def993a6.jpg", title: "Mableton Ranch with Room to Breathe",
    address: "1290 Veterans Memorial Hwy SW", neighborhood: "Mableton",
    price: 345000, oldPrice: null, beds: 3, baths: 2, sqft: 1560, lotSqft: 21780,
    type: "House", status: "For Sale", yearBuilt: 1988, parking: 2, hoa: 0,
    daysOnMarket: 31,
    features: ["Half-acre lot", "Fenced yard", "Fireplace", "New roof", "Home office", "Storage shed"],
    desc: "A half-acre of breathing room with a solid ranch, a big fenced yard, and a new roof. Ten minutes to the Silver Comet Trail."
  },
  {
    id: 24, photo: "images/1600607687939-ce8a6c25118c.jpg", title: "Buckhead High-Rise with a Private Terrace",
    address: "3650 Peachtree Rd NE, Unit 2901", neighborhood: "Buckhead",
    price: 875000, oldPrice: 925000, beds: 3, baths: 3, sqft: 2100, lotSqft: 0,
    type: "Condo", status: "Price Drop", yearBuilt: 2022, parking: 2, hoa: 720,
    daysOnMarket: 44,
    features: ["Private terrace", "Chef's kitchen", "Floor-to-ceiling windows", "Concierge", "Community gym", "Smart home"],
    desc: "A 29th-floor three-bedroom with a private terrace over Peachtree, a chef's kitchen, and full-service amenities. Priced to move."
  }
];

const NEIGHBORHOODS = [...new Set(LISTINGS.map(l => l.neighborhood))].sort();
const TYPES = ["House", "Condo", "Townhouse"];
