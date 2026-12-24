// My Daily Routine Kit. Used by books.ts.
// Facts must match books/routine-kit/book.md and output/routine-kit/README.txt.
// The title must not have a comma: the order form joins titles with commas and Code.gs splits on them.
import type { ImageMetadata } from 'astro';
import type { Book, Preview } from './books';
import fmCoverSquare from '~/assets/images/books/feelings-manners/cover-square.webp';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/books/routine-kit/*.webp', {
  eager: true,
});
const img = (file: string): ImageMetadata => {
  const f = files[`../assets/images/books/routine-kit/${file}.webp`];
  if (!f) throw new Error(`Missing image routine-kit/${file}.webp`);
  return f.default;
};
const rk = (file: string, caption: string): Preview => ({
  image: img(file),
  alt: `My Daily Routine Kit pages: ${caption}`,
  caption,
});

const cards = rk('cards', '96 cut-out cards');
const levels = rk('two-levels', 'Two levels: ages 3–5 and 6–8');
const how = rk('how-it-works', 'How it works');

export const ROUTINE_BOOKS: Book[] = [
  {
    slug: 'my-daily-routine-kit',
    title: 'My Daily Routine',
    titleAccent: 'Kit',
    seoTitle: 'My Daily Routine Kit: printable routine charts and 96 cards, ages 3–8',
    description:
      'Same reminders every morning and every night? Put the steps where your child can see them. 50 pages with charts and 96 cut-out cards, for ages 3–8.',
    ages: 'Ages 3–8',
    agesLong: 'Ages 3–8, in two levels (3–5 and 6–8)',
    price: '$3.50',
    priceNote: 'one price',
    priceUSD: 3.5,
    pricePHP: 199, // Boss flat price, 2026-12-22
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/my-daily-routine-kit',
    cover: img('cover'),
    coverAlt: 'My Daily Routine Kit cover: three kids building a day with picture cards',
    coverSquare: img('cover-square'),
    related: {
      slug: 'feelings-good-manners-worksheets',
      title: 'Big feelings at home?',
      text: 'Pair it with <b>Feelings & Good Manners</b>: calm-down steps and polite words for ages 4–6.',
      image: fmCoverSquare,
      link: 'See Feelings & Good Manners',
    },
    previews: [
      { image: img('cover'), alt: 'My Daily Routine Kit cover', caption: 'Cover' },
      how,
      cards,
      levels,
      rk('family', 'Pages for the whole family'),
      rk('inside', "What's inside"),
    ],
    featured: [cards, levels, how],
    meta: ['Ages 3–8', '96 cut-out cards', 'US Letter + A4'],
    highlights: [
      'Morning, after-school and bedtime charts in two levels',
      '96 cards and a "Build My Own Day" board',
      'Filipino words on some cards, like Ligo, Merienda and Mano po',
    ],
    insideLead:
      'One ZIP with the same 50 pages in US Letter and A4. In English, with Filipino words on some cards. Use only the pages you need.',
    inside: [
      {
        n: '38',
        color: 'var(--mint)',
        title: 'Charts and activity pages',
        text: 'Morning, after school, bedtime, helper jobs, habits, week and month planners with no printed dates.',
      },
      {
        n: '96',
        color: 'var(--lavender)',
        title: 'Cut-out cards',
        text: '72 picture cards, 12 finish-the-card and 12 blank, on 8 sheets. Each card is 5 x 5 cm.',
      },
      {
        n: '2',
        color: 'var(--pink)',
        title: 'Levels',
        text: 'Mostly pictures for ages 3–5, reading and writing for ages 6–8, and family pages for everyone.',
      },
      {
        n: '3',
        color: '#fff',
        title: 'Grown-up pages',
        text: 'How to use the kit, gentle routines and safety, and safe jobs by age.',
      },
    ],
    areas: [
      {
        title: 'Every day',
        tile: 'numbers',
        items: ['Morning and door check', 'Coming home and homework', 'Bedtime and toothbrush week'],
      },
      {
        title: 'Helping at home',
        tile: 'cutting',
        items: ['My helper jobs', 'Family job board', 'Table, pet and plant helper'],
      },
      {
        title: 'Trying and habits',
        tile: 'feelings',
        items: ['My trying path and habit tracker', 'Family kindness jar', '"I Kept Trying!" certificate'],
      },
      {
        title: 'Planning together',
        tile: 'letters',
        items: ['Build My Own Day board', 'Week and month planners', 'Family check-in'],
      },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'tired of repeating the same reminders.' },
      { art: 'book', title: 'Siblings', text: 'of different ages who can share one kit.' },
      { art: 'school', title: 'Teachers', text: 'who want picture cards for one class.' },
    ],
    howto: [
      '<b>Pick</b> one time of day, like bedtime.',
      '<b>Print</b> those pages and one card sheet at "Actual size" (100%), portrait.',
      '<b>Cut:</b> a grown-up cuts the cards.',
      '<b>Build:</b> your child chooses 2 or 3 cards for the board.',
      '<b>Use it</b> every day: point, do, turn the card. Change cards anytime.',
    ],
    howtoNeed:
      '<b>No laminator needed:</b> plain paper and a pencil are enough. Laminating is optional, and a grown-up does it.',
    safety:
      '<b>An adult cuts the cards</b> and stays with the child while using them. Keep cards, scraps and small pieces away from children under 3 (choking hazard).',
    faq: [
      {
        q: 'What file do I get?',
        a: '1 ZIP (about 3 MB) with 2 PDFs: US Letter and A4, 50 pages each. A README with printing and cutting tips is included.',
      },
      {
        q: 'Is it in Filipino?',
        a: 'It is in English, with Filipino words on some cards: Ligo, Merienda, Mano po, Tulog, Lola, Lolo, Ate, Kuya, Tita and Tito. It is not a full Filipino edition.',
      },
      {
        q: 'Can I add our own steps?',
        a: 'Yes. There are 12 blank cards and 12 finish-the-card cards to write or draw on. The PDF itself is for printing only, not for typing or editing.',
      },
      {
        q: 'Will it change how my child behaves?',
        a: "We cannot promise that. It is an everyday family tool, and it does not replace advice from your child's teacher or doctor.",
      },
      {
        q: 'Can I use it in my classroom?',
        a: 'Yes: for one home, or for one classroom (one teacher). Print as many copies as you need. Please do not share, upload or sell the files or printed copies.',
      },
      {
        q: 'Will anything be shipped?',
        a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.',
      },
    ],
    facts: {
      bookPages: 50,
      pdfPages: 50,
      cutoutSheets: 8,
      pieces: '96',
      answerKeyPages: 0,
      paperSizes: 'US Letter + A4, portrait',
      zipSize: 'about 3 MB',
      license: 'one home or one classroom',
    },
  },
];
