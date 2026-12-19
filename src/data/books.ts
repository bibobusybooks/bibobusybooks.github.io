// All books on the site. Adding book #2 = add one more entry here (and its images in
// src/assets/images/books/<slug>/). The book page is made from this data at /books/<slug>/.
// Facts must match books/<slug>/book.md and output/<slug>/listing.md. No reviews, ratings or claims.
import type { ImageMetadata } from 'astro';

import krCover from '~/assets/images/books/kinder-ready/kr-cover.webp';
import krCoverSquare from '~/assets/images/books/kinder-ready/kr-cover-square.webp';
import krSampler from '~/assets/images/books/kinder-ready/kr-sampler-square.webp';
import krInside from '~/assets/images/books/kinder-ready/kr-whats-inside.webp';
import krP03 from '~/assets/images/books/kinder-ready/kr-p03.webp';
import krP06 from '~/assets/images/books/kinder-ready/kr-p06.webp';
import krP09 from '~/assets/images/books/kinder-ready/kr-p09.webp';
import krP14 from '~/assets/images/books/kinder-ready/kr-p14.webp';
import krP17 from '~/assets/images/books/kinder-ready/kr-p17.webp';
import krP20 from '~/assets/images/books/kinder-ready/kr-p20.webp';

export interface Preview {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export interface Book {
  slug: string;
  title: string; // "Kinder Ready"
  titleAccent: string; // "Busy Book" (coral part of the title)
  seoTitle: string;
  description: string;
  ages: string; // short: "Ages 5–6"
  agesLong: string;
  price: string; // "$9+"
  priceNote: string;
  priceUSD: number; // cart price in USD (Gumroad minimum)
  pricePHP: number; // cart price in pesos for GCash / bank transfer (one QR Ph) (Boss approves)
  gumroadUrl: string; // real Gumroad URL after the Boss publishes the listing
  samplerUrl: string; // free Sampler on Gumroad
  samplerTitle: string;
  samplerPages: string; // what the free Sampler has
  cover: ImageMetadata;
  coverAlt: string;
  coverSquare: ImageMetadata;
  samplerCover: ImageMetadata;
  samplerCoverAlt: string;
  previews: Preview[]; // gallery on the book page (first = cover)
  featured: Preview[]; // 3 small previews on the home page card
  meta: string[]; // chips in the buy box
  highlights: string[]; // tick list on the home page card
  // book page sections (strings may contain simple HTML like <b>)
  insideLead: string;
  inside: { n: string; color: string; title: string; text: string; levels?: boolean }[];
  areas: { title: string; tile: 'letters' | 'numbers' | 'cutting' | 'feelings' | 'sounds'; items: string[] }[];
  who: { art: 'house' | 'school' | 'book'; title: string; text: string }[];
  howto: string[];
  howtoNeed: string;
  safety: string;
  faq: { q: string; a: string }[];
  facts: {
    bookPages: number;
    pdfPages: number;
    cutoutSheets: number;
    pieces: string;
    answerKeyPages: number;
    paperSizes: string;
    zipSize: string;
    license: string;
  };
}

export const BOOKS: Book[] = [
  {
    slug: 'kinder-ready',
    title: 'Kinder Ready',
    titleAccent: 'Busy Book',
    seoTitle: 'Kinder Ready Busy Book: printable pre-K activities, ages 5–6',
    description:
      '20 hands-on, reusable pages to practice letters, sounds, numbers, cutting and feelings before kindergarten.',
    ages: 'Ages 5–6',
    agesLong: 'Ages 5–6 (pre-K to kindergarten)',
    price: '$9+',
    priceNote: 'pay what you want',
    priceUSD: 9,
    pricePHP: 299, // Boss approved 2026-12-19
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/kinder-ready-busy-book',
    samplerUrl: 'https://migsbaldemore.gumroad.com/l/kinder-ready-sampler',
    samplerTitle: 'Kinder Ready Sampler',
    samplerPages: 'checklist, cutting strips, name builder, ten-frame and build a word',
    cover: krCover,
    coverAlt: 'Kinder Ready Busy Book cover: two kids holding a busy book page',
    coverSquare: krCoverSquare,
    samplerCover: krSampler,
    samplerCoverAlt: 'Kinder Ready Sampler cover: 5 free busy book pages',
    previews: [
      { image: krCover, alt: 'Kinder Ready Busy Book cover', caption: 'Cover' },
      { image: krInside, alt: 'All 20 pages at a glance', caption: 'All 20 pages' },
      { image: krP03, alt: 'Page 3: My name builder', caption: 'My name builder' },
      { image: krP06, alt: 'Page 6: Count and match', caption: 'Count and match 1–10' },
      { image: krP09, alt: 'Page 9: Ten-frame, make 10', caption: 'Ten-frame: make 10' },
      { image: krP14, alt: 'Page 14: Build a word', caption: 'Build a word (CVC)' },
      { image: krP17, alt: 'Page 17: Add and take away', caption: 'Add and take away' },
      { image: krP20, alt: 'Page 20: Progress tracker', caption: 'Progress tracker' },
    ],
    featured: [
      { image: krP06, alt: 'Page 6: Count and Match', caption: 'Count and match 1–10' },
      { image: krP09, alt: 'Page 9: Ten-frame, make 10', caption: 'Ten-frame: make 10' },
      { image: krP14, alt: 'Page 14: Build a Word', caption: 'Build a word (CVC)' },
    ],
    meta: ['Ages 5–6', '41-page PDF', 'US Letter + A4'],
    highlights: [
      '20 book pages: checklist, 18 activity pages in 3 levels, progress tracker',
      'About 205 cut-out pieces, each tagged with its page number',
      'Answer key + how-to page, 41-page PDF in US Letter and A4',
    ],
    insideLead: 'One ZIP with the same book in two paper sizes, 41 pages each.',
    inside: [
      { n: '1', color: 'var(--butter)', title: '"Am I Kinder Ready?" checklist', text: '20 can-do skills to see what your child knows and what to practice.' },
      { n: '18', color: 'var(--mint)', title: 'Activity pages in 3 levels', text: 'They go from easy to harder. Two pages are marked "Stretch" for extra challenge.', levels: true },
      { n: '1', color: 'var(--sky)', title: 'My progress tracker', text: '4 weeks: not yet, learning, got it.' },
      { n: '17', color: 'var(--lavender)', title: 'Cut-out sheets', text: 'About 205 pieces, each tagged with its page number so they are easy to sort back.' },
      { n: '2', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover and how-to page', text: 'Printing, laminating, velcro and safety tips.' },
    ],
    areas: [
      { title: 'Letters and words', tile: 'letters', items: ['My name builder (A–Z and a–z tiles) + trace your name', 'Big and little letters A–I', 'First sounds: s, m, t, p, b, c', 'Build a word: CVC words with a picture clue', 'Look-and-know words: I, a, the, my, see, can'] },
      { title: 'Numbers and shapes', tile: 'numbers', items: ['Shape sort: circle, square, triangle, rectangle', 'Count and match 1–10', 'Ten-frame: make 10', 'More, less, same', 'What comes next? (AB, ABB, ABC patterns)', 'Number path 1–20 <span class="tag-s">Stretch</span>', 'Add and take away within 5 <span class="tag-s">Stretch</span>'] },
      { title: 'Hands (fine motor)', tile: 'cutting', items: ['Cutting strips: straight and zigzag', 'Trace lines and letters (dry-erase)', 'Cut and build a turtle (cut-and-glue)'] },
      { title: 'Me and others', tile: 'feelings', items: ['How do they feel? (happy, sad, angry, scared)', 'Wash your hands: first, next, then, last', 'What would I do? (kind choices in everyday moments)'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'of 5–6 year olds getting ready for kindergarten.' },
      { art: 'school', title: 'Teachers', text: 'Pre-K and kindergarten centers, morning work and small groups.' },
      { art: 'book', title: 'Homeschoolers', text: 'Hands-on pages to use again with each child.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape, on card stock or thick paper. Color printing is best.',
      '<b>Laminate</b> the activity pages and cut-out sheets. Do not laminate the checklist, the two cutting pages and the tracker (print extra copies any time).',
      '<b>Cut out</b> the pieces on the dashed lines.',
      "<b>Add velcro dots:</b> soft side on each piece, rough side on each page spot. One 500-pair pack of 1.5–2 cm (about 3/4 in) dots is plenty.",
      "<b>Store</b> each page's pieces in a small zip bag. Use dry-erase markers on the laminated tracing pages.",
    ],
    howtoNeed: '<b>No laminator?</b> A print shop can print and laminate it for you, or use clear contact paper.',
    safety: '<b>Adult supervision needed.</b> Small pieces: keep away from children under 3 (choking hazard). An adult cuts, or watches all cutting; use child-safe scissors. The adult handles the laminator and velcro. Count the pieces back after play.',
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 7 MB) with 2 PDFs: US Letter (11 × 8.5 in) and A4, both landscape, 41 pages each, plus a README with printing and safety tips.' },
      { q: 'Can I use it in my classroom?', a: 'Yes: for one home, or for one classroom (one teacher). Print as many copies as you need for your own children or class. Please do not share, upload, sell or give away the files.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
      { q: 'What else do I need?', a: 'A printer, card stock, a laminator (or clear contact paper), velcro dots, child-safe scissors, a glue stick, dry-erase markers and small zip bags.' },
    ],
    facts: {
      bookPages: 20,
      pdfPages: 41,
      cutoutSheets: 17,
      pieces: 'about 205',
      answerKeyPages: 2,
      paperSizes: 'US Letter + A4, landscape',
      zipSize: 'about 7 MB',
      license: 'one home or one classroom',
    },
  },
];

export const getBook = (slug: string): Book | undefined => BOOKS.find((b) => b.slug === slug);
export const FEATURED_BOOK: Book = BOOKS[0];
