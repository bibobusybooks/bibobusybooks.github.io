// All books on the site. Adding book #2 = add one more entry here (and its images in
// src/assets/images/books/<slug>/). The book page is made from this data at /books/<slug>/.
// Facts must match books/<slug>/book.md and output/<slug>/listing.md. No reviews, ratings or claims.
import type { ImageMetadata } from 'astro';

import { GRADE_BOOKS } from './books-grades';
import { SPACE_BOOKS } from './books-space';
import { WORKSHEET_BOOKS } from './books-worksheets';
import { ROUTINE_BOOKS } from './books-routine';
import { WRITING_BOOKS } from './books-writing';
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
import xmCover from '~/assets/images/books/christmas-bundle/xmas-cover.webp';
import xmCoverSquare from '~/assets/images/books/christmas-bundle/xmas-cover-square.webp';
import xmCards from '~/assets/images/books/christmas-bundle/xmas-gift-cards.webp';
import xpCover from '~/assets/images/books/christmas-pack/xpack-cover.webp';
import xpCoverSquare from '~/assets/images/books/christmas-pack/xpack-cover-square.webp';
import xpInside from '~/assets/images/books/christmas-pack/xpack-whats-inside.webp';
import xpCount from '~/assets/images/books/christmas-pack/xpack-count-patterns.webp';
import xpMaze from '~/assets/images/books/christmas-pack/xpack-maze-match.webp';
import xpDots from '~/assets/images/books/christmas-pack/xpack-dots-letter.webp';
import dnCover from '~/assets/images/books/dino-3-4/dino-cover.webp';
import dnCoverSquare from '~/assets/images/books/dino-3-4/dino-cover-square.webp';
import dnMiniCover from '~/assets/images/books/dino-3-4/dino-mini-cover.webp';
import dnMiniCoverSquare from '~/assets/images/books/dino-3-4/dino-mini-cover-square.webp';
import dnInside from '~/assets/images/books/dino-3-4/dino-whats-inside.webp';
import dnMiniInside from '~/assets/images/books/dino-3-4/dino-mini-inside.webp';
import dnCutouts from '~/assets/images/books/dino-3-4/dino-cutouts.webp';
import dnP01 from '~/assets/images/books/dino-3-4/dino-p01.webp';
import dnP06 from '~/assets/images/books/dino-3-4/dino-p06.webp';
import dnP07 from '~/assets/images/books/dino-3-4/dino-p07.webp';
import dnP08 from '~/assets/images/books/dino-3-4/dino-p08.webp';
import dnP10 from '~/assets/images/books/dino-3-4/dino-p10.webp';
import dnP11 from '~/assets/images/books/dino-3-4/dino-p11.webp';
import dnP15 from '~/assets/images/books/dino-3-4/dino-p15.webp';
import dnP16 from '~/assets/images/books/dino-3-4/dino-p16.webp';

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
  samplerUrl?: string; // free Sampler on Gumroad
  samplerTitle?: string;
  samplerPages?: string; // what the free Sampler has
  samplerCount?: number; // activity pages in the free Sampler (default 5)
  cover: ImageMetadata;
  coverAlt: string;
  coverSquare: ImageMetadata;
  samplerCover?: ImageMetadata;
  samplerCoverAlt?: string;
  related?: { slug: string; title: string; text: string; image: ImageMetadata; link?: string }; // cross-sell band (books without a sampler)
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
  {
    slug: 'christmas-gift-bundle',
    title: 'Christmas Gift',
    titleAccent: 'Bundle',
    seoTitle: 'Christmas Gift Bundle: 3 printable busy books, ages 3–6',
    description: 'Three printable busy books and a page of gift cards: Kinder Ready, My First Dino and the Christmas Break Busy Pack, for ages 3–6.',
    ages: 'Ages 3–6',
    agesLong: 'Ages 3–6 (preschool to kindergarten)',
    price: '$15+',
    priceNote: 'pay what you want',
    priceUSD: 15,
    pricePHP: 599, // Boss approved 2026-12-21, 3 books (separate: $20 / ₱727)
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/christmas-gift-bundle',
    cover: xmCover,
    coverAlt: 'Christmas Gift Bundle cover: Kinder Ready, My First Dino Busy Book and the Christmas Break Busy Pack',
    coverSquare: xmCoverSquare,
    related: { slug: 'christmas-break-busy-pack', title: 'Just want the Christmas pages?', text: 'The <b>Christmas Break Busy Pack</b> on its own is ₱179 / $4+.', image: xpCoverSquare },
    previews: [
      { image: xmCover, alt: 'Christmas Gift Bundle cover', caption: 'Cover' },
      { image: xmCards, alt: 'Two gift cards: Merry Christmas! and Maligayang Pasko!', caption: 'Gift cards' },
      { image: dnInside, alt: 'My First Dino Busy Book: all 18 pages at a glance', caption: 'Dino: all 18 pages' },
      { image: krInside, alt: 'Kinder Ready: all 20 pages at a glance', caption: 'Kinder Ready: all 20 pages' },
      { image: xpInside, alt: 'Christmas Break Busy Pack: all 13 pages at a glance', caption: 'Christmas pack: all pages' },
      { image: dnP11, alt: 'Dino book page 11: What comes next?', caption: 'What comes next?' },
      { image: krP09, alt: 'Kinder Ready page 9: Ten-frame, make 10', caption: 'Ten-frame: make 10' },
      { image: krP14, alt: 'Kinder Ready page 14: Build a word', caption: 'Build a word (CVC)' },
    ],
    featured: [
      { image: xmCards, alt: 'Two printable gift cards', caption: 'Gift cards' },
      { image: xpMaze, alt: 'Maze and Noche Buena matching pages', caption: 'Christmas maze and match' },
      { image: krP14, alt: 'Build a word', caption: 'Build a word (CVC)' },
    ],
    meta: ['Ages 3–6', '3 books + gift cards', 'US Letter + A4'],
    highlights: [
      'My First Dino Busy Book (ages 3–4): 18 activity pages',
      'Kinder Ready Busy Book (ages 5–6): 20 book pages',
      'Christmas Break Busy Pack (ages 3–6): 10 no-cut activity pages',
      '2 printable gift cards: Merry Christmas! and Maligayang Pasko!',
    ],
    insideLead: 'Four ZIP files: the three books and the gift cards. Bought separately, the books are ₱727 / $20.',
    inside: [
      { n: '18', color: 'var(--mint)', title: 'My First Dino Busy Book', text: 'Ages 3–4. Activity pages for colors, counting, shapes, matching, patterns and tracing. 81 cut-out pieces.' },
      { n: '20', color: 'var(--butter)', title: 'Kinder Ready Busy Book', text: 'Ages 5–6. Letters, sounds, numbers, cutting and feelings, with a skills checklist and a progress tracker. About 205 pieces.' },
      { n: '10', color: '#fff', title: 'Christmas Break Busy Pack', text: 'Ages 3–6. No-cut pages: count the lights, parol patterns, a maze, a dot-to-dot, a Christmas letter and New Year goals.' },
      { n: '2', color: 'var(--pink)', title: 'Gift cards', text: 'Merry Christmas! and Maligayang Pasko! Write the names, then give one with the printed book.' },
      { n: '+', color: '#fff', title: 'How-to pages and answer keys', text: 'In all three books: printing, laminating and safety tips.' },
    ],
    areas: [
      { title: 'Letters and words', tile: 'letters', items: ['Big and little letters A–I and first sounds', 'Name builder and look-and-know words', 'Build a word: CVC words with a picture clue'] },
      { title: 'Numbers and shapes', tile: 'numbers', items: ['Counting 1–5, then 1–10 and ten-frames', 'Circle, square, triangle, rectangle', 'More, less, same, and patterns'] },
      { title: 'Colors and matching', tile: 'feelings', items: ['Color nests and egg match', 'Shadow match', 'Find my mama'] },
      { title: 'Hands (fine motor)', tile: 'cutting', items: ['Tracing lines, waves, zigzags and loops', 'Cutting strips: straight and zigzag', 'Cut and build a turtle'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'who need a gift they can print at home, even at the last minute.' },
      { art: 'book', title: 'Titos, titas, lolos and lolas', text: 'Print a book and write the name on the gift card.' },
      { art: 'school', title: 'Teachers', text: 'Printed gifts for the children in one class.' },
    ],
    howto: [
      '<b>Pick the book</b> that fits the child: Dino for ages 3–4, Kinder Ready for ages 5–6, and the Christmas pack for ages 3–6.',
      '<b>Print</b> at "Actual size" (100%), landscape, on card stock. Print the gift card page too.',
      '<b>An adult cuts</b> the gift cards on the dashed lines and writes the names.',
      '<b>Laminate and add dots</b> with the how-to page in the Dino and Kinder Ready books.',
      '<b>Short on time?</b> Give the gift card first, then print the book during the break. The Christmas pack needs no cutting: just print it and grab a crayon.',
    ],
    howtoNeed: '<b>No laminator?</b> A print shop can print and laminate it for you, or use clear contact paper.',
    safety: '<b>Adult supervision needed.</b> Small pieces and dots: keep away from children under 3 (choking hazard). An adult cuts, laminates and adds the dots. Use non-toxic dry-erase markers. Count the pieces back after play.',
    faq: [
      { q: 'What files do I get?', a: '4 ZIP files (about 14 MB in all): My First Dino Busy Book, Kinder Ready Busy Book, the Christmas Break Busy Pack and the gift cards. Every PDF comes in US Letter and A4, landscape.' },
      { q: 'Can I give the printed books as gifts?', a: 'Yes. With this bundle you may give printed copies to children in your family or class. Please do not share, upload or sell the PDF files, and do not sell printed copies.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
      { q: 'I already have one of the books. Should I buy this?', a: 'No, the bundle has the same books. Buy the other books on their own.' },
    ],
    facts: {
      bookPages: 48,
      pdfPages: 85,
      cutoutSheets: 26,
      pieces: 'about 285',
      answerKeyPages: 4,
      paperSizes: 'US Letter + A4, landscape',
      zipSize: 'about 14 MB',
      license: 'one home or one classroom; printed copies may be given as gifts to children in the family or class',
    },
  },
  {
    slug: 'christmas-break-busy-pack',
    title: 'Christmas Break',
    titleAccent: 'Busy Pack',
    seoTitle: 'Christmas Break Busy Pack: 10 no-cut printable pages, ages 3–6',
    description: '10 no-cut Christmas activity pages for ages 3–6: counting, patterns, a maze, a dot-to-dot, drawing and first writing. Print and grab a crayon.',
    ages: 'Ages 3–6',
    agesLong: 'Ages 3–6 (preschool to kindergarten)',
    price: '$4+',
    priceNote: 'pay what you want',
    priceUSD: 4,
    pricePHP: 179, // Boss approved 2026-12-21
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/christmas-break-busy-pack',
    cover: xpCover,
    coverAlt: 'Christmas Break Busy Pack cover: dinos in Santa hats and a red parol',
    coverSquare: xpCoverSquare,
    related: { slug: 'christmas-gift-bundle', title: 'Need a gift?', text: 'The <b>Christmas Gift Bundle</b> has this pack, two busy books and gift cards for ₱599 / $15+.', image: xmCoverSquare },
    previews: [
      { image: xpCover, alt: 'Christmas Break Busy Pack cover', caption: 'Cover' },
      { image: xpInside, alt: 'All 13 pages at a glance', caption: 'What’s inside' },
      { image: xpCount, alt: 'Count the lights and parol patterns pages', caption: 'Count and patterns' },
      { image: xpMaze, alt: 'Maze and Noche Buena matching pages', caption: 'Maze and match' },
      { image: xpDots, alt: 'Dot-to-dot parol and My Christmas letter pages', caption: 'Dot-to-dot and letter' },
    ],
    featured: [
      { image: xpCount, alt: 'Count the lights and parol patterns pages', caption: 'Count and patterns' },
      { image: xpMaze, alt: 'Maze and Noche Buena matching pages', caption: 'Maze and match' },
      { image: xpDots, alt: 'Dot-to-dot parol and My Christmas letter pages', caption: 'Dot-to-dot and letter' },
    ],
    meta: ['Ages 3–6', '10 no-cut pages', 'US Letter + A4'],
    highlights: ['10 activity pages: no scissors, no glue', 'Counting, patterns, a maze, matching and first writing', 'Filipino Christmas touches, with English words'],
    insideLead: 'One ZIP file with the same pack in US Letter and A4.',
    inside: [
      { n: '10', color: 'var(--mint)', title: 'Activity pages', text: 'Count the lights, parol patterns, nine nights, food match, dot-to-dot, maze, compare gifts, draw and write, a letter and New Year goals.' },
      { n: '1', color: 'var(--butter)', title: 'How-to page', text: 'Printing tips, safety, ideas for ages 3–4 and 5–6, and what the Filipino words mean.' },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'Quick answers for the counting, pattern, matching, dot-to-dot and maze pages.' },
    ],
    areas: [
      { title: 'Numbers and patterns', tile: 'numbers', items: ['Count 1–10 and write the number', 'Dot-to-dot 1–20', 'What comes next? and which has more?'] },
      { title: 'Look and think', tile: 'feelings', items: ['Help Rory find the tree (maze)', 'Match the food to its shadow', 'Color one star each night'] },
      { title: 'Draw and write', tile: 'letters', items: ['Draw your Christmas, then write', 'A letter to someone you love', 'Three New Year goals'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'who want a quiet, screen-free activity during the break.' },
      { art: 'school', title: 'Teachers', text: 'Easy pages for the last days before the break, for one class.' },
      { art: 'book', title: 'Families outside the Philippines', text: 'A fun way to share parol, Simbang Gabi and Noche Buena.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape. Plain paper is fine.',
      '<b>Grab</b> crayons and a pencil. No cutting needed.',
      '<b>Pick one or two pages</b> a day, in any order.',
      '<b>Want to reuse a page?</b> An adult laminates it, then use a non-toxic dry-erase marker.',
    ],
    howtoNeed: '<b>Save ink:</b> skip the cover and print only the pages you want.',
    safety: '<b>Adult supervision needed.</b> Keep small crayons, marker caps and sharp pencils away from children under 3. An adult does the laminating.',
    faq: [
      { q: 'What files do I get?', a: 'One ZIP file (about 2 MB) with 2 PDFs: US Letter and A4, landscape, 13 pages each.' },
      { q: 'Do I need scissors, glue or a laminator?', a: 'No. Print the pages and use crayons and a pencil. Laminating is optional.' },
      { q: 'Can we use it after Christmas?', a: 'Yes. No year or dates are printed, and there is a New Year goals page. You can print it again next year.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
    ],
    facts: {
      bookPages: 10,
      pdfPages: 13,
      cutoutSheets: 0,
      pieces: 'none',
      answerKeyPages: 1,
      paperSizes: 'US Letter + A4, landscape',
      zipSize: 'about 2 MB',
      license: 'one home or one classroom',
    },
  },
  ...SPACE_BOOKS,
  ...WRITING_BOOKS,
  ...WORKSHEET_BOOKS,
  ...ROUTINE_BOOKS,
  ...GRADE_BOOKS,
  {
    slug: 'dino-busy-book',
    title: 'My First Dino',
    titleAccent: 'Busy Book',
    seoTitle: 'My First Dino Busy Book: colors, counting and shapes, ages 3–4',
    description:
      '18 hands-on, reusable dino pages for ages 3–4: colors, counting, shapes, matching, patterns and tracing.',
    ages: 'Ages 3–4',
    agesLong: 'Ages 3–4 (preschool)',
    price: '$7+',
    priceNote: 'pay what you want',
    priceUSD: 7,
    pricePHP: 249, // Boss approved 2026-12-19
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/dino-busy-book',
    cover: dnCover,
    coverAlt: 'My First Dino Busy Book cover: friendly cartoon dinos and a busy book page',
    coverSquare: dnCoverSquare,
    related: { slug: 'dino-mini-busy-book', title: 'Just want to try?', text: 'The <b>Dino Mini Busy Book</b> has 8 of these pages for ₱149 / $2.50+.', image: dnMiniCoverSquare },
    previews: [
      { image: dnCover, alt: 'My First Dino Busy Book cover', caption: 'Cover' },
      { image: dnInside, alt: 'All pages at a glance', caption: 'All 18 pages' },
      { image: dnP01, alt: 'Page 1: Color nests', caption: 'Color nests' },
      { image: dnP07, alt: 'Page 7: Count the eggs 1–5', caption: 'Count the eggs 1–5' },
      { image: dnP06, alt: 'Page 6: Shapes on dino backs', caption: 'Shapes on dino backs' },
      { image: dnP08, alt: 'Page 8: Shadow match', caption: 'Shadow match' },
      { image: dnP11, alt: 'Page 11: What comes next?', caption: 'What comes next?' },
      { image: dnP16, alt: 'Page 16: Egg to baby story cards', caption: 'Egg to baby' },
      { image: dnCutouts, alt: 'A cut-out sheet and the answer key', caption: 'Cut-outs + answer key' },
    ],
    featured: [
      { image: dnP01, alt: 'Page 1: Color nests', caption: 'Color nests' },
      { image: dnP07, alt: 'Page 7: Count the eggs 1–5', caption: 'Count the eggs 1–5' },
      { image: dnP15, alt: 'Page 15: Plants or meat?', caption: 'Plants or meat?' },
    ],
    meta: ['Ages 3–4', '30-page PDF', 'US Letter + A4'],
    highlights: [
      '18 activity pages in 3 levels: colors, counting, shapes, patterns, tracing',
      '81 cut-out pieces, all 4 cm or bigger, each tagged with its page number',
      'Answer key + how-to page, 30-page PDF in US Letter and A4',
    ],
    insideLead: 'One ZIP with the same book in two paper sizes, 30 pages each.',
    inside: [
      { n: '18', color: 'var(--mint)', title: 'Activity pages in 3 levels', text: 'They go from easy to harder. Two pages are marked "Stretch" and one letter page is optional.', levels: true },
      { n: '9', color: 'var(--lavender)', title: 'Cut-out sheets', text: '81 pieces, all 4 cm (about 1.5 in) or bigger, each tagged with its page number.' },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover and how-to page', text: 'Printing, laminating, dots and safety tips.' },
    ],
    areas: [
      { title: 'Colors and matching', tile: 'feelings', items: ['Color nests: put each baby dino in its color nest', 'Egg match: find the egg that looks the same', 'Shadow match: which shadow fits?', 'Find my mama: match each baby to its mama'] },
      { title: 'Numbers, size and shapes', tile: 'numbers', items: ['Count the eggs 1, 2, 3 and 1–5', 'Count the eggs 6–10 in ten-frames <span class="tag-s">Stretch</span>', 'Big and small; small, medium, big', 'Shapes on dino backs: circle, square, triangle'] },
      { title: 'Thinking (sort, patterns, order)', tile: 'letters', items: ['What comes next? AB patterns, and AAB patterns <span class="tag-s">Stretch</span>', 'Plants or meat? Sort plant-eaters and meat-eaters', 'Egg to baby: first, next, last story cards', 'D is for dinosaur: find every D, trace a big D (optional)'] },
      { title: 'Hands (pre-writing)', tile: 'cutting', items: ['Dino trails: straight lines', 'Hills and mountains: waves, zigzags and loops', 'Help Pip get home: follow the footprint path'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'of 3–4 year olds: preschool practice, quiet time and travel.' },
      { art: 'school', title: 'Teachers', text: 'Preschool and daycare centers and small groups.' },
      { art: 'book', title: 'Homeschoolers', text: 'Hands-on pages to use again with each child.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape. Cut-out sheets are last, so you can print them on card stock.',
      '<b>Laminate</b> the activity pages and cut-out sheets.',
      '<b>An adult cuts</b> the pieces on the dashed lines and rounds the corners.',
      '<b>Add dots:</b> rough side on each page spot, soft side on the back of each piece. 162 dots: one 200-pair pack of 1.5–2 cm hook-and-loop dots.',
      "<b>Store</b> each page's pieces in a small bag labeled with the page number. Tracing pages: finger first, then a dry-erase marker.",
    ],
    howtoNeed: '<b>No laminator?</b> A print shop can print and laminate it for you, or use clear contact paper.',
    safety: '<b>Adult supervision needed.</b> Small pieces and dots: keep away from children under 3 (choking hazard). An adult cuts, laminates and adds the dots. Use non-toxic dry-erase markers. Count the pieces back after play.',
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 5 MB) with 2 PDFs: US Letter (11 × 8.5 in) and A4, both landscape, 30 pages each, plus a README with printing and safety tips.' },
      { q: 'Can I use it in my classroom?', a: 'Yes: for one home, or for one classroom (one teacher). Print as many copies as you need for your own children or class. Please do not share, upload, sell or give away the files.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
      { q: 'Is there a smaller version?', a: 'Yes: the Dino Mini Busy Book has 8 of these pages (41 pieces) for ₱149 / $2.50+.' },
    ],
    facts: {
      bookPages: 18,
      pdfPages: 30,
      cutoutSheets: 9,
      pieces: '81',
      answerKeyPages: 1,
      paperSizes: 'US Letter + A4, landscape',
      zipSize: 'about 5 MB',
      license: 'one home or one classroom',
    },
  },
  {
    slug: 'dino-mini-busy-book',
    title: 'My First Dino Mini',
    titleAccent: 'Busy Book',
    seoTitle: 'My First Dino Mini Busy Book: 8 printable pages, ages 3–4',
    description: '8 hands-on dino pages for ages 3–4: the starter version of My First Dino Busy Book.',
    ages: 'Ages 3–4',
    agesLong: 'Ages 3–4 (preschool)',
    price: '$2.50+',
    priceNote: 'pay what you want',
    priceUSD: 2.5,
    pricePHP: 149, // Boss approved 2026-12-19
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/dino-mini-busy-book',
    cover: dnMiniCover,
    coverAlt: 'My First Dino Mini Busy Book cover',
    coverSquare: dnMiniCoverSquare,
    related: { slug: 'dino-busy-book', title: 'Want more pages?', text: 'The full <b>My First Dino Busy Book</b> has 18 pages and 81 pieces for ₱249 / $7+.', image: dnCoverSquare },
    previews: [
      { image: dnMiniCover, alt: 'Dino Mini Busy Book cover', caption: 'Cover' },
      { image: dnMiniInside, alt: 'All 8 mini pages at a glance', caption: 'All 8 pages' },
      { image: dnP01, alt: 'Color nests', caption: 'Color nests' },
      { image: dnP07, alt: 'Count the eggs 1–5', caption: 'Count the eggs 1–5' },
      { image: dnP06, alt: 'Shapes on dino backs', caption: 'Shapes on dino backs' },
      { image: dnP08, alt: 'Shadow match', caption: 'Shadow match' },
      { image: dnP11, alt: 'What comes next?', caption: 'What comes next?' },
      { image: dnP15, alt: 'Plants or meat?', caption: 'Plants or meat?' },
    ],
    featured: [
      { image: dnP01, alt: 'Color nests', caption: 'Color nests' },
      { image: dnP06, alt: 'Shapes on dino backs', caption: 'Shapes' },
      { image: dnP11, alt: 'What comes next?', caption: 'Patterns' },
    ],
    meta: ['Ages 3–4', '16-page PDF', 'US Letter + A4'],
    highlights: [
      '8 activity pages: colors, size, shapes, counting 1–5, shadows, tracing, patterns, sorting',
      '41 cut-out pieces, all 4 cm or bigger',
      'Answer key + how-to page, 16-page PDF in US Letter and A4',
    ],
    insideLead: 'One ZIP with the same mini book in two paper sizes, 16 pages each.',
    inside: [
      { n: '8', color: 'var(--mint)', title: 'Activity pages', text: 'Easy (M1–M3), medium (M4–M7) and harder (M8).' },
      { n: '5', color: 'var(--lavender)', title: 'Cut-out sheets', text: '41 pieces, all 4 cm or bigger, each tagged with its page (M1–M8).' },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover and how-to page', text: 'Printing, laminating, dots and safety tips.' },
    ],
    areas: [
      { title: 'Colors and matching', tile: 'feelings', items: ['Color nests', 'Shadow match'] },
      { title: 'Numbers, size and shapes', tile: 'numbers', items: ['Big and small', 'Shapes on dino backs: circle, square, triangle', 'Count the eggs 1–5'] },
      { title: 'Thinking', tile: 'letters', items: ['What comes next? AB patterns', 'Plants or meat? Sorting'] },
      { title: 'Hands (pre-writing)', tile: 'cutting', items: ['Hills and mountains: tracing waves, zigzags and loops'] },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'of 3–4 year olds: preschool practice, quiet time and travel.' },
      { art: 'school', title: 'Teachers', text: 'Preschool and daycare centers and small groups.' },
      { art: 'book', title: 'Homeschoolers', text: 'Hands-on pages to use again with each child.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape, on card stock.',
      '<b>Laminate</b> the activity pages and cut-out sheets.',
      '<b>An adult cuts</b> the pieces on the dashed lines.',
      '<b>Add dots:</b> rough side on each page spot, soft side on each piece. 82 dots: one 100-pair pack of 1.5–2 cm hook-and-loop dots.',
      "<b>Store</b> each page's pieces in a small labeled bag.",
    ],
    howtoNeed: '<b>No laminator?</b> A print shop can print and laminate it for you, or use clear contact paper.',
    safety: '<b>Adult supervision needed.</b> Small pieces and dots: keep away from children under 3 (choking hazard). An adult cuts, laminates and adds the dots. Use non-toxic dry-erase markers. Count the pieces back after play.',
    faq: [
      { q: 'What file do I get?', a: '1 ZIP (about 3 MB) with 2 PDFs: US Letter and A4, both landscape, 16 pages each, plus a README.' },
      { q: 'How is it different from the full Dino book?', a: 'The mini has 8 of the 18 pages and 41 of the 81 pieces. Same dinos and art.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
    ],
    facts: {
      bookPages: 8,
      pdfPages: 16,
      cutoutSheets: 5,
      pieces: '41',
      answerKeyPages: 1,
      paperSizes: 'US Letter + A4, landscape',
      zipSize: 'about 3 MB',
      license: 'one home or one classroom',
    },
  },
];

export const getBook = (slug: string): Book | undefined => BOOKS.find((b) => b.slug === slug);
export const FEATURED_BOOK: Book = BOOKS[0];
