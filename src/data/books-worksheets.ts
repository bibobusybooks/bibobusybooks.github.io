// Feelings & Good Manners worksheets and the Tutor Starter Kit. Used by books.ts.
// Facts must match books/<slug>/book.md (Listing + Files) and output/<slug>/README.txt.
// Titles must not have a comma: the order form joins titles with commas and Code.gs splits on them.
import type { ImageMetadata } from 'astro';
import type { Book, Preview } from './books';
import krCoverSquare from '~/assets/images/books/kinder-ready/kr-cover-square.webp';
import wpCoverSquare from '~/assets/images/books/writing-practice-l1/cover-square.webp';

const files = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/images/books/feelings-manners/*.webp', '../assets/images/books/tutor-starter-kit/*.webp'],
  { eager: true }
);
const img = (path: string): ImageMetadata => {
  const f = files[`../assets/images/books/${path}.webp`];
  if (!f) throw new Error(`Missing image ${path}.webp`);
  return f.default;
};
const fm = (file: string, caption: string): Preview => ({
  image: img(`feelings-manners/${file}`),
  alt: `Feelings & Good Manners Worksheets pages: ${caption}`,
  caption,
});
const tk = (file: string, caption: string): Preview => ({
  image: img(`tutor-starter-kit/${file}`),
  alt: `Tutor Starter Kit pages: ${caption}`,
  caption,
});

const feelings = fm('feelings', 'Naming my feelings');
const calm = fm('calm-down', 'My calm-down steps');
const po = fm('po-at-opo', 'Po, opo and mano po');
const startup = tk('startup', 'Start-up forms');
const assessment = tk('assessment', 'Reading check and progress report');
const sessions = tk('sessions', 'Session forms');

export const WORKSHEET_BOOKS: Book[] = [
  {
    slug: 'feelings-good-manners-worksheets',
    title: 'Feelings & Good Manners',
    titleAccent: 'Worksheets',
    seoTitle: 'Feelings & Good Manners Worksheets in English + Filipino, ages 4–6',
    description:
      'Name big feelings, calm down and use kind, polite words. 50 pages in English and the same 50 in Filipino, for ages 4–6.',
    ages: 'Ages 4–6',
    agesLong: 'Ages 4–6 (Pre-K and Kinder)',
    price: '$3.50',
    priceNote: 'one price',
    priceUSD: 3.5,
    pricePHP: 199, // Boss flat price, 2026-12-22
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/feelings-good-manners-worksheets',
    samplerUrl: 'https://migsbaldemore.gumroad.com/l/feelings-good-manners-free-sampler',
    samplerTitle: 'Feelings & Good Manners Sampler',
    samplerPages: '2 feelings pages, BREATHE, Opo and Hindi Po, and My Morning, in English and in Filipino',
    samplerCover: img('feelings-manners/sampler-square'),
    samplerCoverAlt: 'Feelings & Good Manners free sampler cover: 5 pages in English and 5 in Filipino',
    cover: img('feelings-manners/cover'),
    coverAlt: 'Feelings & Good Manners Worksheets covers: the English edition and the Filipino edition',
    coverSquare: img('feelings-manners/cover-square'),
    related: {
      slug: 'kinder-ready',
      title: 'Getting ready for school?',
      text: 'Pair it with <b>Kinder Ready</b>: letters, sounds, numbers and cutting for ages 5–6.',
      image: krCoverSquare,
      link: 'See Kinder Ready',
    },
    previews: [
      {
        image: img('feelings-manners/cover'),
        alt: 'Feelings & Good Manners Worksheets covers, English and Filipino',
        caption: 'Covers',
      },
      fm('en-and-fil', 'English and Filipino'),
      feelings,
      calm,
      po,
      fm('routines', 'My day'),
      fm('whats-inside', "What's inside"),
    ],
    featured: [feelings, calm, po],
    meta: ['Ages 4–6', 'English + Filipino', 'US Letter + A4'],
    highlights: [
      '8 feelings, with the same face and color on every page',
      'Four calm-down steps: STOP, BREATHE, CALM THING, ASK',
      'Po and opo, mano po, thank you, sorry, taking turns and daily routines',
    ],
    insideLead:
      'One ZIP with two editions of the same pack: English, and Filipino ("Po at Opo: Damdamin at Magandang Asal"). Each edition has 50 pages, plus a cover and a 2-page key.',
    inside: [
      {
        n: '47',
        color: 'var(--mint)',
        title: 'Activity worksheets',
        text: 'Color, circle, match and trace. Every page has one skill, a short instruction and a ★ challenge for Kinder.',
      },
      {
        n: '2',
        color: 'var(--lavender)',
        title: 'Languages',
        text: 'The full pack in English and in Filipino. Print the one you need, or both.',
      },
      {
        n: '1',
        color: 'var(--pink)',
        title: 'Parent guide',
        text: 'How to use the pages, talking tips and safety. Each worksheet also has an "Adult says" line to start a talk.',
      },
      {
        n: '+',
        color: '#fff',
        title: 'Tracker, certificate, key',
        text: 'A progress tracker, a certificate and a 2-page answer and talk-about key.',
      },
    ],
    areas: [
      {
        title: 'Feelings',
        tile: 'feelings',
        items: ['Naming my feelings (9 pages)', 'What makes me feel...? (7 pages)'],
      },
      { title: 'Calming down', tile: 'sounds', items: ['My calm-down steps (7 pages)', 'A poster to color'] },
      {
        title: 'Good manners',
        tile: 'letters',
        items: ['Po and opo, mano po', 'Thank you, sorry, please, excuse me', 'Taking turns and table manners'],
      },
      {
        title: 'My day and kindness',
        tile: 'numbers',
        items: [
          'Morning, hand washing, brushing teeth, bedtime',
          'Helping, inviting a friend, telling the truth, kind words',
        ],
      },
    ],
    who: [
      { art: 'house', title: 'Parents', text: 'of 4–6 year olds learning to talk about feelings.' },
      { art: 'school', title: 'Teachers', text: 'Pre-K and Kinder, for one class.' },
      { art: 'book', title: 'Homeschoolers', text: 'One simple page at a time, in English or Filipino.' },
    ],
    howto: [
      '<b>Pick</b> the language (English or Filipino) and the paper size (US Letter or A4).',
      '<b>Print</b> at "Actual size" (100%), portrait. Plain paper and black-and-white are fine.',
      '<b>Do one page</b> with crayons and a pencil. No cutting, no glue.',
      '<b>Talk about it:</b> read the "Adult says" line and let your child answer.',
      '<b>Color the tracker</b> and give the certificate at the end.',
    ],
    howtoNeed: '<b>Pre-K friendly:</b> a few pages ask for numbers 1–4. An adult can point and help.',
    safety:
      '<b>An adult stays nearby</b> while young children use crayons and pencils. Keep small crayons, caps and sharp pencils away from children under 3. If you cut out the poster or certificate, an adult uses the scissors.',
    faq: [
      {
        q: 'What file do I get?',
        a: '1 ZIP (about 24 MB) with 4 PDFs: English and Filipino, each in US Letter and A4, 53 pages per PDF. A README with printing tips is included.',
      },
      {
        q: 'Do I need to buy the Filipino edition separately?',
        a: 'No. Both editions are in the same ZIP for one price.',
      },
      {
        q: 'Is this therapy?',
        a: 'No. It is a learning and practice book, not therapy or medical advice. If your child often has big feelings that do not go away, talk to their teacher or a child doctor.',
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
      pdfPages: 53,
      cutoutSheets: 0,
      pieces: '0',
      answerKeyPages: 2,
      paperSizes: 'US Letter + A4, portrait',
      zipSize: 'about 24 MB',
      license: 'one home or one classroom',
    },
  },
  {
    slug: 'tutor-starter-kit',
    title: 'Tutor Starter',
    titleAccent: 'Kit',
    seoTitle: 'Tutor Starter Kit: forms, logs and progress reports for tutors',
    description:
      '50 pages of forms, logs and progress reports for home and online tutors of Kinder to Grade 6. Print them, or type in the fillable PDF.',
    ages: 'For tutors',
    agesLong: 'Tutors of Kinder to Grade 6 (reading and math)',
    price: '$3.50',
    priceNote: 'one price',
    priceUSD: 3.5,
    pricePHP: 199, // Boss flat price, 2026-12-22
    gumroadUrl: 'https://migsbaldemore.gumroad.com/l/tutor-starter-kit',
    cover: img('tutor-starter-kit/cover'),
    coverAlt: 'Tutor Starter Kit cover: forms, logs and progress reports for home and online tutors',
    coverSquare: img('tutor-starter-kit/cover-square'),
    related: {
      slug: 'writing-practice-level-1',
      title: 'Teaching a beginner?',
      text: 'Try the <b>Writing Practice Level 1 Busy Book</b>: tracing and first letters for ages 4–6.',
      image: wpCoverSquare,
      link: 'See Writing Practice',
    },
    previews: [
      { image: img('tutor-starter-kit/cover'), alt: 'Tutor Starter Kit cover', caption: 'Cover' },
      tk('inside', "What's inside"),
      startup,
      assessment,
      sessions,
      tk('parents', 'Parent communication'),
    ],
    featured: [startup, assessment, sessions],
    meta: ['For tutors, K–Grade 6', 'Printable + fillable', 'US Letter + A4'],
    highlights: [
      'Start-up, enrollment, session, assessment, parent and admin forms',
      'Printable PDF to write on, and a fillable PDF to type in',
      'Blank currency boxes, so it works in pesos or any currency',
    ],
    insideLead:
      'One ZIP with the same 50 pages as a printable PDF and a fillable PDF, each in US Letter and A4. In English.',
    inside: [
      {
        n: '14',
        color: 'var(--mint)',
        title: 'Start-up and enrollment pages',
        text: 'First-week checklist, services menu, rate card, policies, student information, weekly schedule, and sample agreement and consent forms.',
      },
      {
        n: '10',
        color: 'var(--lavender)',
        title: 'Session pages',
        text: 'Lesson plans, session log and notes, attendance, homework, reading log, payment log, receipts and make-up classes.',
      },
      {
        n: '12',
        color: 'var(--pink)',
        title: 'Assessment pages',
        text: 'Reading and math starting-point checks, goals, skills tracker, monthly progress report and end-of-term summary.',
      },
      {
        n: '11',
        color: '#fff',
        title: 'Parent and admin pages',
        text: 'Weekly update, note slips, chat message templates, certificate, award slips, student roster, calendar, and income and expense tracker.',
      },
    ],
    areas: [
      {
        title: 'Start and enroll',
        tile: 'letters',
        items: [
          'Tutor profile and rate card',
          'Policies and set-up checklists',
          'Student information and parent contact',
        ],
      },
      {
        title: 'Teach',
        tile: 'cutting',
        items: ['Session and weekly lesson plans', 'Attendance and homework trackers', 'Payment log and receipts'],
      },
      {
        title: 'Check progress',
        tile: 'numbers',
        items: [
          'Reading and math checks for K–1, Grades 2–3 and Grades 4–6',
          'Kind scale: On their own, With help, Not yet',
          'Monthly and end-of-term reports',
        ],
      },
      {
        title: 'Talk with parents',
        tile: 'feelings',
        items: ['Weekly update and quick notes', 'Chat message templates', 'Certificate and mini awards'],
      },
    ],
    who: [
      { art: 'house', title: 'Home tutors', text: 'starting out, or tired of notes on scrap paper.' },
      { art: 'book', title: 'Online tutors', text: 'who want to type, save and send forms as PDFs.' },
      { art: 'school', title: 'Teachers', text: 'who tutor students after class.' },
    ],
    howto: [
      '<b>Pick</b> the printable or the fillable PDF, in US Letter or A4.',
      '<b>To write by hand:</b> print at "Actual size" (100%), portrait. Black-and-white is fine.',
      '<b>To type:</b> open the fillable PDF in a free reader such as Adobe Acrobat Reader.',
      '<b>Save a copy</b> for each student before you fill it in.',
      '<b>Print or send</b> the filled page to the parent.',
    ],
    howtoNeed:
      '<b>Please note:</b> the agreement and consent pages are sample wording only, not legal advice. The money pages are simple records, not tax advice. These are not official school or government forms.',
    safety:
      '<b>For adult use.</b> The tutor cuts the receipts, note slips and award slips; keep scissors away from young students. Keep student information private and safe.',
    faq: [
      {
        q: 'What file do I get?',
        a: '1 ZIP (about 6 MB) with 4 PDFs: printable and fillable, each in US Letter and A4, 50 pages per PDF. A README with tips is included.',
      },
      {
        q: 'Can I type in the forms on my phone?',
        a: 'Yes, with a PDF reader that saves form fields, such as Adobe Acrobat Reader. Some browsers and simple preview apps do not save what you type.',
      },
      {
        q: 'Can I edit the design in Canva or Word?',
        a: 'No. You can fill in the boxes, but the kit is a PDF, not an editable template.',
      },
      {
        q: 'Can I use it with all my students?',
        a: 'Yes: for one tutor or one tutoring business, with your own students and their parents. Please do not share, upload or resell the files or printed copies.',
      },
      {
        q: 'Will anything be shipped?',
        a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.',
      },
    ],
    facts: {
      bookPages: 50,
      pdfPages: 50,
      cutoutSheets: 0,
      pieces: '0',
      answerKeyPages: 0,
      paperSizes: 'US Letter + A4, portrait',
      zipSize: 'about 6 MB',
      license: 'one tutor or one tutoring business',
    },
  },
];
