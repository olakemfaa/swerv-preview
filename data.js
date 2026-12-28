// Facts from his Booksy page and Instagram, read December 28, 2026
export const CUTS = [
  { id: 'fade', name: 'Fade with beard', price: 55, min: 40, img: 'c-fade', say: 'Any fade that goes all the way around, your choice of height, with the beard cleaned up.' },
  { id: 'taper', name: 'Taper with beard', price: 50, min: 30, img: 'c-taper', say: 'Sides and back tapered, length left how you like it, beard cleaned up.' },
  { id: 'line', name: 'Shape up', price: 35, min: 20, img: 'c-line', say: 'Crisp lines, nothing else touched.' },
  { id: 'kids', name: 'Kids cut', price: 35, min: 30, img: 'c-kids', say: 'For ages 11 and under.' },
  { id: 'two', name: 'Two people or more', price: 70, min: 60, img: 'c-two', say: 'The holiday deal. Fades and beards for two, one visit.' },
  { id: 'shave', name: 'Beard and clean shave', price: 45, min: 25, img: 'c-shave', say: 'Beard work and a clean shave. No hot towel with this one.' },
  { id: 'towel', name: 'Beard with hot towel', price: 55, min: 30, img: 'c-towel', say: 'The full facial treatment with a clean shave. Have a microwave he can use.' },
  { id: 'scissor', name: 'One length scissor cut', price: 65, min: 55, img: 'c-scissor', say: 'Longer hair or added styling can cost more.', from: 1 },
  { id: 'senior', name: 'Senior cut', price: 40, min: 40, img: 'c-senior', say: 'A fixed price. Only distance can change it.' },
];
export const REELS = [
  { id: 'midlow', name: 'Mid or low?', cut: 'taper', tag: 'tapers', say: 'Two tapers, two heights. Which one are you?' },
  { id: 'anyplace', name: 'Any place, any time', cut: 'fade', tag: 'road', say: 'Tents, hotels, hallways, kitchens.' },
  { id: 'bigchop', name: 'All of it, off', cut: 'fade', tag: 'fades', say: 'From a full head of curls to a low cut.' },
  { id: 'locs', name: 'Locs and a round out', cut: 'taper', tag: 'locs', say: 'Hands in the locs, then a fresh shape.' },
  { id: 'tapers', name: 'Highly requested tapers', cut: 'taper', tag: 'tapers', say: 'The ones people keep asking for.' },
  { id: 'curly', name: 'Taper on curls', cut: 'taper', tag: 'tapers', say: 'Tight on the sides, curls left alone.' },
  { id: 'doors', name: 'Where precision meets convenience', cut: 'taper', tag: 'road', say: 'Living rooms and a basement, same finish.' },
  { id: 'halloween', name: '4 pm at the shop', cut: 'taper', tag: 'locs', say: 'Line, taper and beard on a head of locs.' },
  { id: 'room', name: 'House call, Trenton', cut: 'line', tag: 'road', say: 'He pulled up in Trenton.' },
  { id: 'files', name: 'Old files', cut: 'fade', tag: 'fades', say: 'Mid drop fade, mid fade, low taper.' },
];
export const TAGS = [['all', 'Everything'], ['fades', 'Fades'], ['tapers', 'Tapers'], ['locs', 'Locs'], ['road', 'On the road']];
// minutes after midnight, Sunday first
export const HOURS = [[915, 1200], [1080, 1320], [1080, 1320], [1080, 1320], [900, 1320], [1080, 1380], [1080, 1260]];
export const BASE = [40.4862, -74.4518];
export const TOWNS = { 'New Brunswick': [40.4862, -74.4518], 'Edison': [40.5187, -74.4121], 'North Brunswick': [40.454, -74.4821], 'Trenton': [40.2206, -74.7597], 'Newark': [40.7357, -74.1724], 'Princeton': [40.3573, -74.6672], 'Wayne': [40.9254, -74.2765], 'Piscataway': [40.5549, -74.4643], 'Somerset': [40.4976, -74.4885], 'Highland Park': [40.4959, -74.4243], 'East Brunswick': [40.4279, -74.416], 'South Brunswick': [40.3818, -74.5254], 'Metuchen': [40.5432, -74.3632], 'Woodbridge': [40.5576, -74.2846], 'Perth Amboy': [40.5068, -74.2654], 'South Plainfield': [40.5793, -74.4115], 'Plainfield': [40.6337, -74.4074], 'Old Bridge': [40.4148, -74.3654], 'Sayreville': [40.4594, -74.361], 'South River': [40.4465, -74.386], 'Monroe': [40.3179, -74.4283], 'Rahway': [40.6082, -74.2776], 'Linden': [40.622, -74.2446], 'Elizabeth': [40.664, -74.2107], 'Union': [40.6976, -74.2632], 'Irvington': [40.7324, -74.2349], 'East Orange': [40.7673, -74.2049], 'Jersey City': [40.7178, -74.0431], 'Bayonne': [40.6687, -74.1143], 'Hoboken': [40.744, -74.0324], 'Paterson': [40.9168, -74.1718], 'Somerville': [40.5743, -74.6099], 'Bridgewater': [40.6008, -74.6482], 'Hillsborough': [40.4776, -74.6268], 'Franklin Park': [40.4390, -74.5352], 'Hamilton': [40.2115, -74.6796], 'Ewing': [40.2698, -74.7999], 'Hightstown': [40.2696, -74.5232], 'East Windsor': [40.268, -74.5404], 'Freehold': [40.2601, -74.2738], 'Red Bank': [40.3471, -74.0643], 'Morristown': [40.7968, -74.4815] };
export const miles = t => { const a = TOWNS[t]; if (!a) return null; const k = Math.PI / 180, x = (a[1] - BASE[1]) * k * Math.cos(BASE[0] * k), y = (a[0] - BASE[0]) * k; return Math.round(Math.hypot(x, y) * 3959); };
export const findTown = s => { const q = s.trim().toLowerCase().replace(/,?\s*(nj|new jersey)$/, ''); return q && Object.keys(TOWNS).find(t => t.toLowerCase() === q); };
export const IG = 'https://www.instagram.com/swervcutsbrand/', DM = 'https://ig.me/m/swervcutsbrand', BOOKSY = 'https://gcuts81.booksy.com/';
export const clock = m => { const h = Math.floor(m / 60) % 24, x = m % 60; return `${h % 12 || 12}${x ? ':' + String(x).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; };
export const span = d => { const [a, b] = HOURS[d]; return `${clock(a).replace(' pm', '')} to ${clock(b)}`; };
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// What time it is for Gabe, wherever the visitor is
export const now = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, +x.value])), d = new Date(Date.UTC(p.year, p.month - 1, p.day)); return { d, day: d.getUTCDay(), min: p.hour * 60 + p.minute }; };
export const tonight = () => { const n = now(), h = HOURS[n.day]; if (n.min < h[1] - 40) return n.min >= h[0] ? `He’s on the road right now, until ${clock(h[1])}.` : `Today he’s on the road ${span(n.day)}.`; const t = (n.day + 1) % 7; return `Next up: tomorrow, ${span(t)}.`; };
