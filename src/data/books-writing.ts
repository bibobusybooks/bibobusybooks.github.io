// Writing Practice Busy Book Level 1. Used by books.ts.
// Facts must match books/writing-practice/book.md (Listing + Files) and output/writing-practice-l1/writing-practice-l1-README.txt.
import type { ImageMetadata } from 'astro';
import type { Book, Preview } from './books';
import krCoverSquare from '~/assets/images/books/kinder-ready/kr-cover-square.webp';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/books/writing-practice-l1/*.webp', { eager: true });
const img = (name: string): ImageMetadata => {
  const f = files[`../assets/images/books/writing-practice-l1/${name}.webp`];
  if (!f) throw new Error(`Missing image writing-practice-l1/${name}.webp`);
  return f.default;
};
const shot = (file: string, caption: string): Preview => ({ image: img(file), alt: `Writing Practice Busy Book Level 1 pages: ${caption}`, caption });

const arrows = shot('start-dot-and-arrows', 'Start dot, arrows, stop square');
const warmups = shot('warm-ups', 'Warm-ups: lines, curves, zigzags');
const recipes = shot('letter-recipes-and-numbers', 'Letter Recipes and numbers 0–10');

export const WRITING_BOOKS: Book[] = [
  {
    slug: 'writing-practice-level-1',
    title: 'Writing Practice Level 1',
    titleAccent: 'Busy Book',
    seoTitle: 'Writing Practice Busy Book Level 1: tracing and first letters, ages 4–6',
    description: 'A reusable tracing and first-letters busy book for ages 4–6: lines, a–z, A–Z, numbers 0–10 and your name.',
    ages: 'Ages 4–6',
    agesLong: 'Ages 4–6 (Pre-K and Kinder)',
    price: '$3.50',
    priceNote: 'one price',
    priceUSD: 3.5,
    pricePHP: 199, // Boss flat price, 2026-12-22
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/writing-practice-busy-book-level-1',
    samplerUrl: 'https://migsbaldemore.gumroad.com/l/writing-practice-level-1-free-sample',
    samplerTitle: 'Writing Practice Level 1 Sample',
    samplerPages: 'tracing lines, round letters, numbers 0–10 and First Sounds with its picture pieces',
    samplerCount: 4,
    samplerCover: img('sampler-square'),
    samplerCoverAlt: 'Writing Practice Busy Book Level 1 free sample cover',
    cover: img('cover'),
    coverAlt: 'Writing Practice Busy Book Level 1 cover: tracing lines and first letters',
    coverSquare: img('cover-square'),
    related: { slug: 'kinder-ready', title: 'Next step after Kinder Ready', text: 'Works as the next step after <b>Kinder Ready</b>.', image: krCoverSquare, link: 'See Kinder Ready' },
    previews: [
      { image: img('cover'), alt: 'Writing Practice Busy Book Level 1 cover', caption: 'Cover' },
      shot('whats-inside', 'All the pages'),
      arrows,
      warmups,
      recipes,
      shot('name-and-first-sounds', 'My Name and First Sounds'),
      shot('word-and-filipino', 'Write a Word + optional Filipino page'),
      shot('cutouts-and-certificate', 'Cut-outs + "I Can Write!" certificate'),
    ],
    featured: [arrows, warmups, recipes],
    meta: ['Ages 4–6', '26-page PDF', 'US Letter + A4'],
    highlights: [
      'Warm-up lines, all 26 lowercase and 26 capital letters, numbers 0–10 and your name',
      'Every letter has a green start dot, numbered arrows and a red stop square',
      '56 cut-out pieces, answer key, progress tracker and certificate',
    ],
    insideLead: 'One ZIP with the same book in two paper sizes, 26 pages each, plus the cut-out sheets and the optional Filipino page as their own PDFs.',
    inside: [
      { n: '19', color: 'var(--mint)', title: 'Activity pages in 3 levels', text: 'Warm-ups (easy), lowercase letters (medium), capitals, numbers, name and first sounds (harder).', levels: true },
      { n: '3', color: 'var(--lavender)', title: 'Cut-out sheets', text: '56 pieces, each 3.5 cm or bigger and tagged with its page. Also as separate PDFs for card stock.' },
      { n: 'F', color: 'var(--pink)', title: 'Optional Filipino page', text: '"Sumulat Tayo!": first letters and words in Filipino. Print it or skip it.' },
      { n: '+', color: '#fff', title: 'Guides, answer key, tracker', text: 'How-to page, grip and sitting guide, answer key, progress tracker and an "I Can Write!" certificate.' },
    ],
    areas: [
      { title: 'Warm-ups', tile: 'cutting', items: ['Down and across lines', 'Curves and loops', 'Slants, zigzags and shapes', 'Letter Recipes: build letters from stroke pieces'] },
      { title: 'Letters', tile: 'letters', items: ['All 26 lowercase letters in easy families', 'All 26 capital letters', 'Pre-K traces; Kinder traces, then writes'] },
      { title: 'Numbers', tile: 'numbers', items: ['Trace numbers 0–10', 'Count the dots'] },
      { title: 'First words', tile: 'sounds', items: ['My Name', 'First Sounds: stick the picture, write the first letter', 'Write a Word (stretch page)'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'of 4–6 year olds getting ready to write.' },
      { art: 'school', title: 'Teachers', text: 'Pre-K and Kinder classes and small groups, for one class.' },
      { art: 'book', title: 'Homeschoolers', text: 'Laminate once, wipe and write again with each child.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape, on white card stock. The writing lines are 2.5 cm (1 inch) tall only at 100%.',
      '<b>Laminate</b> pages 2–18, page F and the cut-out sheets. Do not laminate page 1 and page 19.',
      '<b>An adult cuts</b> the 56 pieces on the dashed lines.',
      '<b>Add dots:</b> velcro dots 1.5–2 cm, 56 soft and 31 rough (one 100-pair pack is enough).',
      '<b>Write and wipe:</b> finger first, then a non-toxic dry-erase marker. Wipe with a dry cloth and go again.',
    ],
    howtoNeed: '<b>Want pencil practice too?</b> Print an extra paper copy of pages 2–18. No laminator? A print shop can print and laminate it for you.',
    safety: '<b>Adult supervision needed.</b> Small pieces and velcro dots are a choking hazard: keep away from children under 3. An adult uses the scissors and the hot laminator and adds the dots. Use non-toxic dry-erase markers only. Count the pieces back after play.',
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 7 MB) with the 26-page book in US Letter and A4 (landscape), the cut-out sheets and the optional Filipino page as separate PDFs, plus a README with printing tips.' },
      { q: 'Is it for Pre-K or Kinder?', a: 'Both. Pre-K kids (age 4) trace. Kinder kids (5–6) trace, then write on their own.' },
      { q: 'Can I use it in my classroom?', a: 'Yes: for one home, or for one classroom (one teacher). Please do not share, upload or sell the files or printed copies.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
    ],
    facts: { bookPages: 19, pdfPages: 26, cutoutSheets: 3, pieces: '56', answerKeyPages: 1, paperSizes: 'US Letter + A4, landscape', zipSize: 'about 7 MB', license: 'one home or one classroom' },
  },
];
