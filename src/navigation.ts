import { getPermalink } from './utils/permalinks';
import { BOOKS } from './data/books';

// Shop goes straight to the first book until there are 2+ books (then make a /shop/ page).
const shopHref = BOOKS.length === 1 ? getPermalink(`/books/${BOOKS[0].slug}/`) : getPermalink('/shop/');

export const headerLinks = [
  { text: 'Shop', href: shopHref, match: '/books/' },
  { text: 'Free Sampler', href: getPermalink('/free-sampler/'), match: '/free-sampler/' },
  { text: 'About', href: getPermalink('/about/'), match: '/about/' },
];

export const footerLinks = [
  { text: 'Shop', href: shopHref },
  { text: 'Free Sampler', href: getPermalink('/free-sampler/') },
  { text: 'About', href: getPermalink('/about/') },
  { text: 'Contact', href: getPermalink('/contact/') },
  { text: 'Feedback', href: getPermalink('/feedback/') },
  { text: 'Privacy', href: getPermalink('/privacy/') },
];
