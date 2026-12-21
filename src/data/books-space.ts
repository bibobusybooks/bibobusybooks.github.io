// My First Space Busy Book (full + mini). Used by books.ts.
// Facts must match output/space-solar-system/listing.md.
import type { ImageMetadata } from 'astro';
import type { Book, Preview } from './books';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/books/space/*.webp', { eager: true });
const img = (name: string): ImageMetadata => {
  const f = files[`../assets/images/books/space/${name}.webp`];
  if (!f) throw new Error(`Missing image space/${name}.webp`);
  return f.default;
};
const shot = (file: string, caption: string): Preview => ({ image: img(file), alt: `Space Busy Book pages: ${caption}`, caption });

const planets = shot('planets', 'Meet and line up the planets');
const moon = shot('moon-and-orbits', 'Moon phases and orbits');
const counting = shot('day-night-and-counting', 'Day or night, count the stars');
const maze = shot('rocket-and-maze', 'Rocket shapes and Moon maze');

const who: Book['who'] = [
  { art: 'house', title: 'Parents', text: 'of 4–6 year olds who love planets and rockets.' },
  { art: 'school', title: 'Teachers', text: 'Preschool and kindergarten centers and small groups, for one class.' },
  { art: 'book', title: 'Homeschoolers', text: 'Hands-on space pages to use again with each child.' },
];
const howto = (pieces: number, dots: string): string[] => [
  '<b>Print</b> at "Actual size" (100%), landscape, on white card stock.',
  '<b>Laminate</b> the activity pages and cut-out sheets.',
  `<b>An adult cuts</b> the ${pieces} pieces on the dashed lines.`,
  `<b>Add dots:</b> rough side on each page spot, soft side on each piece (${dots}, up to 2 cm wide).`,
  '<b>Write and wipe:</b> use a non-toxic dry-erase marker, wipe with a cloth, and play again.',
];
const howtoNeed = '<b>No laminator?</b> A print shop can print and laminate it for you, or print on plain paper and use crayons and a glue stick. Print the planet sheet once for each planet page.';
const safety = '<b>Adult supervision needed.</b> Small pieces and dots are a choking hazard: keep away from children under 3. An adult cuts, laminates and adds the dots. Never look straight at the Sun. Count the pieces back after play.';
const classroom = { q: 'Can I use it in my classroom?', a: 'Yes: for one home, or for one classroom (one teacher). Please do not share, upload or sell the files or printed copies.' };
const shipped = { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' };
const scale = { q: 'Are the planets shown to scale?', a: 'No, pictures are not to scale. The Moon page shows the view from the northern half of the world.' };

export const SPACE_BOOKS: Book[] = [
  {
    slug: 'space-busy-book',
    title: 'My First Space',
    titleAccent: 'Busy Book',
    seoTitle: 'My First Space Busy Book: planets, Moon and stars, ages 4–6',
    description: '18 hands-on space pages for ages 4–6: planets, the Moon, stars, counting, shapes, a maze and more.',
    ages: 'Ages 4–6',
    agesLong: 'Ages 4–6 (preschool to kindergarten)',
    price: '$7+',
    priceNote: 'pay what you want',
    priceUSD: 7,
    pricePHP: 299, // Boss approved 2026-12-21
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/space-busy-book',
    cover: img('cover'),
    coverAlt: 'My First Space Busy Book cover: a rocket, planets, two kid astronauts and a robot',
    coverSquare: img('cover-square'),
    related: { slug: 'space-mini-busy-book', title: 'Just want to try?', text: 'The <b>Space Mini Busy Book</b> has 8 of these pages for ₱149 / $2.50+.', image: img('mini-cover-square') },
    previews: [
      { image: img('cover'), alt: 'My First Space Busy Book cover', caption: 'Cover' },
      planets,
      shot('whats-inside', 'All 18 pages'),
      moon,
      maze,
      shot('address-and-galaxy', 'My address in space, look and find'),
      counting,
      shot('cutouts-and-answer-key', 'Cut-outs + answer key'),
    ],
    featured: [planets, moon, maze],
    meta: ['Ages 4–6', '24-page PDF', 'US Letter + A4'],
    highlights: [
      '18 activity pages in 3 levels: planets, Moon, stars, counting, shapes, patterns and a maze',
      'Only 35 cut-out pieces, all 4 cm or bigger, each tagged with its page',
      'Answer key + how-to page, 24-page PDF in US Letter and A4',
    ],
    insideLead: 'One ZIP with the same book in two paper sizes, 24 pages each.',
    inside: [
      { n: '18', color: 'var(--mint)', title: 'Activity pages in 3 levels', text: 'Easy (1–6), medium (7–12) and harder (13–18).', levels: true },
      { n: '3', color: 'var(--lavender)', title: 'Cut-out sheets', text: '35 pieces, all 4 cm (about 1.5 in) or bigger, each tagged with its page. Cut the 8 planets once and use them on three pages.' },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover and how-to page', text: 'Printing, laminating, dots and safety tips.' },
    ],
    areas: [
      { title: 'Space', tile: 'feelings', items: ['Match the 8 planets and put them in order from the Sun', 'Order four Moon phases', 'Trace how Earth goes around the Sun, and the Moon around Earth', 'My Address in Space: from home to the universe', 'Listen to clues and guess the planet'] },
      { title: 'Numbers', tile: 'numbers', items: ['Count up to 10 stars', 'Connect the Big Dipper from 1 to 7', 'Color by number', 'Look and find in a galaxy, then write how many'] },
      { title: 'Thinking', tile: 'letters', items: ['Sort day and night', 'Finish the pattern', 'Find which one is bigger', 'Choose what an astronaut wears on a spacewalk'] },
      { title: 'Hands', tile: 'cutting', items: ['Trace rocket trails', 'Build a rocket from shapes', "Help Luna's rocket reach the Moon", 'Draw and name your own planet'] },
    ],
    who,
    howto: howto(35, '35 soft and 51 rough; one 100-pair pack is enough'),
    howtoNeed,
    safety,
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 4 MB) with 2 PDFs: US Letter and A4, both landscape, 24 pages each, plus a README with printing tips.' },
      { q: 'Is there a smaller version?', a: 'Yes: the Space Mini Busy Book has 8 of these pages (18 pieces) for ₱149 / $2.50+.' },
      scale,
      classroom,
      shipped,
    ],
    facts: { bookPages: 18, pdfPages: 24, cutoutSheets: 3, pieces: '35', answerKeyPages: 1, paperSizes: 'US Letter + A4, landscape', zipSize: 'about 4 MB', license: 'one home or one classroom' },
  },
  {
    slug: 'space-mini-busy-book',
    title: 'My First Space Mini',
    titleAccent: 'Busy Book',
    seoTitle: 'My First Space Mini Busy Book: 8 printable pages, ages 4–6',
    description: '8 hands-on space pages for ages 4–6: the starter version of My First Space Busy Book.',
    ages: 'Ages 4–6',
    agesLong: 'Ages 4–6 (preschool to kindergarten)',
    price: '$2.50+',
    priceNote: 'pay what you want',
    priceUSD: 2.5,
    pricePHP: 149, // Boss approved 2026-12-21
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/space-mini-busy-book',
    cover: img('mini-cover'),
    coverAlt: 'My First Space Mini Busy Book cover',
    coverSquare: img('mini-cover-square'),
    related: { slug: 'space-busy-book', title: 'Want more pages?', text: 'The full <b>My First Space Busy Book</b> has 18 pages and 35 pieces for ₱299 / $7+.', image: img('cover-square') },
    previews: [{ image: img('mini-cover'), alt: 'Space Mini Busy Book cover', caption: 'Cover' }, shot('mini-book', 'All 8 pages'), planets, moon, counting],
    featured: [planets, moon, counting],
    meta: ['Ages 4–6', '13-page PDF', 'US Letter + A4'],
    highlights: ['8 activity pages: planets, day and night, counting, the Moon and a maze', '18 cut-out pieces, all 4 cm or bigger', 'Answer key + how-to page, 13-page PDF in US Letter and A4'],
    insideLead: 'One ZIP with the same mini book in two paper sizes, 13 pages each.',
    inside: [
      { n: '8', color: 'var(--mint)', title: 'Activity pages', text: 'Match and line up the planets, day or night, count the stars, the Moon changes, what goes around, a Moon maze and draw your own planet.' },
      { n: '2', color: 'var(--lavender)', title: 'Cut-out sheets', text: '18 pieces, all 4 cm (about 1.5 in) or bigger.' },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover and how-to page', text: 'Printing, laminating, dots and safety tips.' },
    ],
    areas: [
      { title: 'Space', tile: 'feelings', items: ['Match the 8 planets', 'Line them up from the Sun', 'Order four Moon phases', 'Trace what goes around what'] },
      { title: 'Numbers', tile: 'numbers', items: ['Count up to 10 stars'] },
      { title: 'Thinking', tile: 'letters', items: ['Sort day and night'] },
      { title: 'Hands', tile: 'cutting', items: ["Help Luna's rocket reach the Moon", 'Draw and name your own planet'] },
    ],
    who,
    howto: howto(18, '18 soft and 26 rough'),
    howtoNeed,
    safety,
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 2 MB) with 2 PDFs: US Letter and A4, both landscape, 13 pages each, plus a README.' },
      { q: 'How is it different from the full Space book?', a: 'The mini has 8 of the 18 pages and 18 of the 35 pieces.' },
      scale,
      classroom,
      shipped,
    ],
    facts: { bookPages: 8, pdfPages: 13, cutoutSheets: 2, pieces: '18', answerKeyPages: 1, paperSizes: 'US Letter + A4, landscape', zipSize: 'about 2 MB', license: 'one home or one classroom' },
  },
];
