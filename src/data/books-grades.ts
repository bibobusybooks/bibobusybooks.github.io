// Grades 1–3 busy books: each grade has 2 editions (2 Filipino bonus pages, or all in English). Used by books.ts.
// Facts must match output/grade-N/listing.md and output/grade-N-en/listing.md.
import type { ImageMetadata } from 'astro';
import type { Book, Preview } from './books';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/images/books/grade-*/*.webp', { eager: true });
const img = (dir: string, name: string): ImageMetadata => {
  const f = files[`../assets/images/books/${dir}/${name}.webp`];
  if (!f) throw new Error(`Missing image ${dir}/${name}.webp`);
  return f.default;
};

interface Grade {
  n: number;
  theme: string;
  ages: string;
  pieces: number;
  dots: string;
  fastener: boolean;
  zip: string;
  skillsShort: string;
  highlight: string;
  shots: [string, string][]; // preview file, caption
  math: string[];
  reading: string[];
  thinking: string[];
  filipino: string[];
  english: string[];
}

const GRADES: Grade[] = [
  {
    n: 1, theme: 'Neighborhood Helpers', ages: '6–7', pieces: 40, dots: 'about 40 soft and 40 rough', fastener: true, zip: 'about 4.5 MB',
    skillsShort: 'tens and ones, telling time, money, word families, a short story and a maze',
    highlight: 'Tens and ones, time, money, word families, a story and a maze',
    shots: [['tens-and-time', 'Tens and time'], ['whats-inside', 'All the pages'], ['sentences-and-phonics', 'Sentences and phonics'], ['story', 'Story: Where is Biscuit?'], ['money', 'Money in pesos or cents'], ['science-and-graphs', 'Senses and weather chart'], ['fractions-and-maze', 'Fair shares and maze']],
    math: ['Two-digit numbers with trays of 10 and single buns', 'Count forward, backward and by tens', 'Add and subtract within 20', 'Tell time to the hour and half hour, plus one quarter-hour challenge', 'Count money and find how much is left', 'Halves and quarters'],
    reading: ['Word families: -en, -ug, -ot', 'Build a sentence, then write one', 'Read a short story, answer questions and put it in order'],
    thinking: ['Match the five senses', 'Read a weather chart', 'Match helpers and tools, solve a maze, look and find'],
    filipino: ['Buuin ang Salita: put syllables together', 'Tao, Hayop, Bagay, Lugar: sort naming words by color'],
    english: ['Build the Word: pen + cil = pencil', 'Person, Animal, Thing, Place: sort naming words by color'],
  },
  {
    n: 2, theme: 'Island Explorers', ages: '7–8', pieces: 36, dots: 'about 36 soft and 36 rough', fastener: true, zip: 'about 4 MB',
    skillsShort: 'three-digit numbers, telling time, money, magic e, a short story, a secret code and a treasure map',
    highlight: 'Hundreds, time, money, magic e, a story, a secret code and a map',
    shots: [['hundreds-and-time', 'Hundreds and time'], ['whats-inside', 'All the pages'], ['words-and-phonics', 'Magic e and word baskets'], ['story', 'Story: The upside-down map'], ['money', 'Money in pesos or dollars'], ['science-and-graphs', 'Life cycle and bar graph'], ['code-and-map', 'Secret code and map']],
    math: ['Skip count by 2s, 5s, 10s and 100s', 'Three-digit numbers with chests, bags and coins', 'Odd or even', 'Add and subtract two-digit numbers to crack a code', 'Equal rows, a first step to multiplication', 'Tell time to 5 minutes, with a.m. and p.m.', 'Money problems, including one with two steps', 'Halves, thirds and quarters'],
    reading: ['Magic e words: cap → cape, kit → kite', 'Sort naming, action and describing words', 'Read a short story and find the clues', 'Match what happened with why it happened'],
    thinking: ["Put a sea turtle's life cycle in order", 'Make and read a bar graph', 'Follow directions on a map', 'Two 4 × 4 sudoku puzzles'],
    filipino: ['Ano ang Ginagawa?: action words (pandiwa)', 'Tiyak na Ngalan: common and proper nouns (pambalana at pantangi)'],
    english: ['What Are They Doing?: action words', 'Special Names: match naming words to special names'],
  },
  {
    n: 3, theme: 'Mystery Solvers Club', ages: '8–9', pieces: 39, dots: 'about 39 soft and 39 rough', fastener: false, zip: 'about 4 MB',
    skillsShort: 'times tables, equal fractions, elapsed time, money and change, a short mystery, a logic grid and a secret code',
    highlight: 'Times tables, fractions, time, money, a mystery story and a secret code',
    shots: [['math', 'Times tables and more math'], ['whats-inside', 'All the pages'], ['words-and-punctuation', 'Words and punctuation'], ['story', 'Story: The missing bell'], ['money', 'Money in pesos or dollars'], ['science-and-charts', 'Body and clue chart'], ['logic-and-code', 'Logic grid and secret code']],
    math: ['Multiply with the times tables', 'Divide by sharing equally', 'Round to the nearest 10 and 100', 'Find how much time has passed', 'Match equal fractions, like 1/2 and 2/4', 'Totals and change, including problems with two steps', 'Count area and perimeter on a floor plan'],
    reading: ['Same or opposite meaning', 'End sentences with . ? or !', 'Join sentences with and, but, so', 'Read a short mystery, find the clues, put five events in order'],
    thinking: ['What the brain, lungs, heart, stomach and bones do', 'Read a chart where one picture means 2', 'Solve a logic grid', 'Decode two secret messages'],
    filipino: ['Ano ang Katangian?: describing words (pang-uri)', 'Buuin ang Pangungusap: build a sentence'],
    english: ['What Is It Like?: describing words', 'Build the Sentence: put word cards in order'],
  },
];

function gradeBook(g: Grade, english: boolean): Book {
  const slug = `grade-${g.n}-busy-book${english ? '-english' : ''}`;
  const dir = `grade-${g.n}${english ? '-en' : ''}`;
  const other = `grade-${g.n}${english ? '' : '-en'}`;
  const name = `Grade ${g.n} Busy Book${english ? ', English Edition' : ''}`;
  const cover = img(dir, 'cover');
  const shot = ([file, caption]: [string, string]): Preview => ({ image: img(dir, file), alt: `Grade ${g.n} Busy Book pages: ${caption}`, caption });
  const bonus: Preview = { image: img(dir, 'bonus'), alt: english ? '2 bonus language pages' : '2 bonus pages in Filipino', caption: english ? 'Bonus language pages' : 'Filipino bonus pages' };
  const shots = g.shots.map(shot);
  const bonusLine = english ? '2 bonus language pages, all in English' : '2 bonus pages in Filipino';
  const small = g.fastener ? 'Small pieces, dots and the fastener' : 'Small pieces and dots';
  return {
    slug,
    title: english ? `Grade ${g.n} Busy Book` : `Grade ${g.n}`,
    titleAccent: english ? 'English Edition' : 'Busy Book',
    seoTitle: `${name}: ${g.theme}, ages ${g.ages}`,
    description: `${g.theme}: 16 hands-on math, reading and science pages, plus ${bonusLine}.`,
    ages: `Ages ${g.ages}`,
    agesLong: `Ages ${g.ages} (Grade ${g.n})`,
    price: '$5+',
    priceNote: 'pay what you want',
    priceUSD: 5,
    pricePHP: 199, // Boss approved 2026-12-21
    gumroadUrl: `https://migsbaldemore.gumroad.com/l/${slug}`,
    cover,
    coverAlt: `${name} cover: ${g.theme}`,
    coverSquare: img(dir, 'cover-square'),
    related: english
      ? { slug: `grade-${g.n}-busy-book`, title: 'Want Filipino practice, too?', text: 'The other edition has <b>2 bonus pages in Filipino</b>. The other 16 pages are the same, so you need only one.', image: img(other, 'cover-square'), link: 'See the edition with Filipino pages' }
      : { slug: `grade-${g.n}-busy-book-english`, title: 'Want every page in English?', text: 'The <b>English Edition</b> has 2 bonus language pages in English. The other 16 pages are the same, so you need only one.', image: img(other, 'cover-square'), link: 'See the English Edition' },
    previews: [{ image: cover, alt: `${name} cover`, caption: 'Cover' }, ...(english ? [...shots, bonus] : [shots[0], bonus, ...shots.slice(1)])],
    featured: [shots[0], shots[2], shots[3]],
    meta: [`Ages ${g.ages}`, '27-page PDF', 'US Letter + A4'],
    highlights: [`16 activity pages in 3 levels, plus ${bonusLine}`, g.highlight, 'Answer key, how-to page and certificate'],
    insideLead: 'One ZIP with the same book in two paper sizes, 27 pages each.',
    inside: [
      { n: '16', color: 'var(--mint)', title: 'Activity pages in 3 levels', text: 'Easy (1–5), medium (6–11) and harder (12–16). Most pages are ready to write on.', levels: true },
      { n: '2', color: 'var(--butter)', title: english ? 'Bonus language pages' : 'Bonus pages in Filipino', text: `${(english ? g.english : g.filipino).join('. ')}.` },
      { n: '4', color: 'var(--lavender)', title: 'Cut-out sheets', text: `${g.pieces} pieces, each tagged with its page. Only 6 pages need them.` },
      { n: '1', color: 'var(--pink)', title: 'Answer key', text: 'For grown-ups.' },
      { n: '+', color: '#fff', title: 'Cover, how-to page and certificate', text: `The money page comes in 2 versions: Philippine pesos, or US ${g.n === 1 ? 'cents' : 'dollars and cents'}.` },
    ],
    areas: [
      { title: 'Math', tile: 'numbers', items: g.math },
      { title: g.n === 1 ? 'Reading and writing' : 'Reading and language', tile: 'letters', items: g.reading },
      { title: 'Science and thinking', tile: 'feelings', items: g.thinking },
      { title: english ? 'Bonus: language' : 'Bonus: Filipino', tile: 'sounds', items: english ? g.english : g.filipino },
    ],
    who: [
      { art: 'house', title: 'Parents', text: `of Grade ${g.n} kids, ages ${g.ages}: practice after school, weekends and breaks.` },
      { art: 'school', title: 'Teachers', text: 'Early finishers, small groups and review, for one class.' },
      { art: 'book', title: 'Homeschoolers', text: 'Laminated pages to use again with each child.' },
    ],
    howto: [
      '<b>Print</b> at "Actual size" (100%), landscape, on white card stock. Print the money page you use.',
      '<b>Laminate</b> the pages and cut-out sheets.',
      `<b>An adult cuts</b> the ${g.pieces} pieces on the dashed lines.`,
      `<b>Add dots:</b> rough side on each page spot, soft side on each piece (${g.dots}, up to 2 cm wide).${g.fastener ? ' Join the clock hands with a paper fastener, or use dots.' : ''}`,
      '<b>Write and wipe:</b> use a fine-tip, non-toxic dry-erase marker, wipe with a cloth, and play again.',
    ],
    howtoNeed: '<b>No laminator?</b> A print shop can print and laminate it for you, or print on plain paper and use pencil, crayons and a glue stick.',
    safety: `<b>Adult supervision needed.</b> ${small} are a choking hazard: keep away from children under 3. An adult cuts, laminates and adds the dots${g.fastener ? ' and fastener' : ''}. Count the pieces back after play.`,
    faq: [
      { q: 'What file do I get?', a: `1 ZIP (${g.zip}) with 2 PDFs: US Letter and A4, both landscape, 27 pages each, plus a README with printing tips.` },
      english
        ? { q: 'Is it the same as the other edition?', a: 'Yes, except for the 2 bonus pages: here they are in English, in the other edition they are in Filipino. You need only one.' }
        : { q: 'Is the whole book in Filipino?', a: 'No. The 16 activity pages are in English and the 2 bonus pages are in Filipino. There is also an English Edition. You need only one.' },
      { q: 'Can I use it in my classroom?', a: 'Yes: for one home, or for one classroom (one teacher). Please do not share, upload or sell the files or printed copies.' },
      { q: 'Will anything be shipped?', a: 'No, this is a digital download. All sales are final. If a file will not open or something is missing, message us and we will fix it.' },
    ],
    facts: { bookPages: 18, pdfPages: 27, cutoutSheets: 4, pieces: String(g.pieces), answerKeyPages: 1, paperSizes: 'US Letter + A4, landscape', zipSize: g.zip, license: 'one home or one classroom' },
  };
}

export const GRADE_BOOKS: Book[] = GRADES.flatMap((g) => [gradeBook(g, false), gradeBook(g, true)]);
