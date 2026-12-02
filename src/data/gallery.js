/* ==========================================================================
   Gallery — marketing pieces shown on the Gallery tab
   --------------------------------------------------------------------------
   Put image files in public/gallery/ and add an entry here. Items appear in
   this order. `width` / `height` are the file's pixel size (keeps the grid
   from jumping while images load).

     category   one of the CATEGORIES ids below
     framed     true for artwork with transparent/white edges (stickers,
                logos) — shows it on a white tile with padding
   ========================================================================== */

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'digital', label: 'Digital' },
  { id: 'print', label: 'Print' },
  { id: 'in-the-wild', label: 'In the wild' },
];

export const GALLERY = [
  {
    file: 'gallery/punch-reader.webp',
    width: 2000,
    height: 1500,
    category: 'in-the-wild',
    title: 'Punch reader at checkout',
    caption: 'Hold the pass near the reader by the register to earn a punch.',
  },
  {
    file: 'gallery/poster.png',
    width: 1061,
    height: 1591,
    category: 'print',
    title: 'Campaign poster',
    caption: '“Your usual can wait.” How it works in three steps, with a QR code to join.',
  },
  {
    file: 'gallery/wallet-front.webp',
    width: 1107,
    height: 2000,
    category: 'digital',
    title: 'Wallet pass: front',
    caption: 'Punches, the next challenge and the reward, right in Apple Wallet.',
  },
  {
    file: 'gallery/a-frame-sign.webp',
    width: 1500,
    height: 2000,
    category: 'in-the-wild',
    title: 'Sidewalk sign on Main Street',
    caption: 'The campaign poster on an A-frame outside participating shops.',
  },
  {
    file: 'gallery/participating-sticker.png',
    width: 1204,
    height: 570,
    category: 'print',
    framed: true,
    title: 'Participating Business sticker',
    caption: 'Window cling that shows customers where they can earn punches.',
  },
  {
    file: 'gallery/wallet-back.webp',
    width: 1154,
    height: 2000,
    category: 'digital',
    title: 'Wallet pass: back',
    caption: 'Flip the pass to see all five challenges and which are punched.',
  },
  {
    file: 'gallery/window-decal.webp',
    width: 1601,
    height: 2000,
    category: 'in-the-wild',
    title: 'Sticker in a storefront',
    caption: 'The participating-business sticker beside a shop’s hours and payment decals.',
  },
  {
    file: 'gallery/instagram.webp',
    width: 1006,
    height: 2000,
    category: 'digital',
    title: 'Instagram profile',
    caption: '@digipunch with seasonal highlights and campaign posts.',
  },
  {
    file: 'gallery/coffee.webp',
    width: 1387,
    height: 1846,
    category: 'in-the-wild',
    title: 'Coffee on Main',
    caption: 'Lifestyle photography for social posts.',
  },
];
