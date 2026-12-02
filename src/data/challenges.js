/* ==========================================================================
   digiPunch — businesses, challenges & rewards
   --------------------------------------------------------------------------
   This is the file to edit when you add businesses.

   Every new punch card draws 4 random challenges from BUSINESSES, and slot 5
   is always the WILDCARD. "Reshuffle" on the My Card page swaps a challenge
   for a business that isn't already on the card, so the more businesses
   here, the more variety.

   Business fields:
     id           unique, lowercase, no spaces
     name         full business name (locations carousel, My Card page)
     cardName     optional — shorter name for the wallet pass. Use it when
                  `name` is longer than ~18 characters
     description  the challenge line. Keep it under ~50 characters so it
                  fits in two lines on the back of the pass
     seasonal     optional — override the description per season:
                  { winter, spring, summer, fall }
     challenge    optional — set to false to list the business under
                  "Participating Locations" without making it a challenge
     image        optional — logo/photo for the locations carousel. Put the file
                  in public/locations/ and write e.g. 'locations/cafe-diem.webp'
     imageFit     optional — 'cover' to fill the tile edge to edge (photos);
                  default shows the whole image on white (logos)
     website      optional — full URL
     phone        optional — e.g. '(515) 555-0123'
     address      optional — used for the "Directions" link (Google Maps)
   ========================================================================== */

export const BUSINESSES = [
  {
    id: 'piece-and-freedom',
    name: 'Piece & Freedom',
    description: 'Enjoy a pastry from this Ukrainian bakery',
    image: 'locations/piece-and-freedom.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'cafe-diem',
    name: 'Cafe Diem',
    description: 'Cool off with an iced drink from this local cafe',
    seasonal: {
      winter: 'Warm up with a hot drink from this local cafe',
    },
    image: 'locations/cafe-diem.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'little-woods',
    name: 'Little Woods',
    description: 'Try a new herbal tea from this artisan tea shop',
    image: 'locations/little-woods.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'chocolaterie-stam',
    name: 'Chocolaterie Stam',
    description: 'Indulge in a sweet treat from this European-style chocolate shop',
    image: 'locations/chocolaterie-stam.webp',
    website: '',
    phone: '',
    address: '',
  },
  // PLACEHOLDER COPY — these two come from the reward list; edit the
  // descriptions (or set challenge: false) once the team has real ones.
  {
    id: 'aunt-maudes',
    name: "Aunt Maude's",
    description: 'Grab a bite at this Main Street restaurant',
    image: 'locations/aunt-maudes.png',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'the-breakroom',
    name: 'The Breakroom',
    description: 'Rack up a game of pool at this local hangout',
    image: 'locations/the-break-room.jpg',
    imageFit: 'cover',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'cornbred',
    name: 'Cornbred',
    description: 'Enjoy comfort food from this barbecue spot',
    image: 'locations/cornbred.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'della-viti',
    name: 'Della Viti',
    description: 'Find a new favorite drink at this wine bar',
    image: 'locations/della-vitti.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'downtown-deli',
    name: 'Downtown Deli',
    description: 'Build your own sandwich at this local deli',
    image: 'locations/downtown-deli.png',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'great-harvest-bakery-and-cafe',
    name: 'Great Harvest Bakery and Cafe',
    cardName: 'Great Harvest',
    description: 'Try fresh whole-grain bread from this bakery',
    image: 'locations/great-harvest.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'great-plains-sauce-and-dough',
    name: 'Great Plains Sauce & Dough Co.',
    cardName: 'Great Plains',
    description: 'Grab a slice from this local pizza spot',
    image: 'locations/great-plains.png',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'grove-cafe',
    name: 'Grove Cafe',
    description: 'Start your day at this classic diner',
    image: 'locations/grove-cafe.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'london-underground',
    name: 'London Underground',
    description: 'Raise a pint at this British-style pub',
    image: 'locations/london-underground.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'marmalade-moon',
    name: 'Marmalade Moon',
    description: 'Find a one-of-a-kind gift at this boutique',
    image: 'locations/marmalade-moon.png',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'mary-janes',
    name: 'Mary Jane\'s',
    description: 'Treat yourself at this Main Street favorite',
    image: 'locations/mary-janes.png',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'morning-bell-coffee-roasters',
    name: 'Morning Bell Coffee Roasters',
    cardName: 'Morning Bell',
    description: 'Sip fresh coffee from this local roaster',
    image: 'locations/morning-bell.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'potters-shoppe-and-eatery',
    name: 'Potter\'s Shoppe & Eatery',
    cardName: "Potter's Shoppe",
    description: 'Grab a bite and browse at this shop and eatery',
    image: 'locations/potters.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'savor-on-main',
    name: 'Savor on Main',
    description: 'Savor a meal at this Main Street restaurant',
    image: 'locations/savor.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'sweet-carolines',
    name: 'Sweet Caroline\'s Kitchen & Cocktails',
    cardName: "Sweet Caroline's",
    description: 'Order a signature cocktail at this bar',
    image: 'locations/sweet-carolines.webp',
    imageFit: 'cover',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'the-recipe',
    name: 'The Recipe',
    description: 'Try a new dish at this local restaurant',
    image: 'locations/the-recipe.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'the-spice',
    name: 'The Spice Thai Cuisine',
    cardName: 'The Spice',
    description: 'Turn up the heat at this Thai restaurant',
    image: 'locations/the-spice.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'time-out',
    name: 'Time Out',
    description: 'Take a time out at this local hangout',
    image: 'locations/time-out.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'torrent-brewing-co',
    name: 'Torrent Brewing Company',
    cardName: 'Torrent Brewing',
    description: 'Sample a locally brewed beer at this brewery',
    image: 'locations/torrent.jpg',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'vinyl-cafe',
    name: 'Vinyl Cafe',
    description: 'Relax with a drink at this cozy local cafe',
    image: 'locations/vinyl-cafe.jpg',
    imageFit: 'cover',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'wheatsfield-cooperative',
    name: 'Wheatsfield Cooperative',
    cardName: 'Wheatsfield Co-op',
    description: 'Shop local groceries at this community co-op',
    image: 'locations/wheatsfield-coop.webp',
    website: '',
    phone: '',
    address: '',
  },
  {
    id: 'whiskey-river',
    name: 'Whiskey River',
    description: 'Enjoy a night out at this Main Street bar',
    image: 'locations/whisky-river.jpg',
    website: '',
    phone: '',
    address: '',
  },
];

/* Slot 5 on every card. Not reshufflable. */
export const WILDCARD = {
  id: 'wildcard',
  name: 'Wildcard',
  description: 'Make a purchase at any participating business on Main street',
};

/* Users pick one on the My Card page; new cards start with a random one. */
export const REWARDS = [
  { id: 'free-appetizer', title: 'Free Appetizer', business: "Aunt Maude's" },
  { id: 'free-drink', title: 'Free Drink', business: 'Cafe Diem' },
  { id: 'five-off-chocolates', title: '$5 off chocolates', business: 'Chocolaterie Stam' },
  { id: 'free-pool', title: 'Free hour of pool', business: 'The Breakroom' },
];

export const CHALLENGES_PER_CARD = 5;
export const RESHUFFLES_PER_CARD = 3;
