/*
 * SAMPLE DATA ONLY, for the visual design of the admin dashboard.
 *
 * These exports map to the existing Supabase tables:
 *   SAMPLE_BOOKS              -> books
 *   SAMPLE_AUTHOR_PROFILE     -> author_profile
 *   SAMPLE_ENQUIRIES          -> enquiries
 *   SAMPLE_WEBSITE_SETTINGS   -> (website settings, wherever you store them)
 *   SAMPLE_ACTIVITY           -> (derived from your own activity log)
 *
 * Replace each import with a Supabase query. Field names are camelCase here;
 * map snake_case columns (e.g. publication_date, is_featured) in that query.
 */

export const SAMPLE_BOOKS = [
  {
    id: 'quiet-harbour',
    title: 'The Quiet Harbour',
    subtitle: 'A Novel',
    author: 'Amara Lind',
    description:
      'On the last winter before the ferry route closes, three generations of a fishing family must decide what they are willing to leave behind.',
    category: 'Literary Fiction',
    isbn: '978-0-14-312874-1',
    publicationDate: '2025-09-14',
    price: 18.99,
    coverImage: '/admin/covers/quiet-harbour.png',
    purchaseLink: 'https://example.com/books/the-quiet-harbour',
    isFeatured: true,
    isPublished: true,
    dateAdded: '2025-05-02',
  },
  {
    id: 'ink-and-ember',
    title: 'Ink and Ember',
    subtitle: 'A Historical Novel',
    author: 'Amara Lind',
    description:
      'Paris, 1871. A scribe who copies the letters of the condemned discovers one that was never meant to be read.',
    category: 'Historical Fiction',
    isbn: '978-0-14-312911-3',
    publicationDate: '2024-03-08',
    price: 16.5,
    coverImage: '/admin/covers/ink-and-ember.png',
    purchaseLink: 'https://example.com/books/ink-and-ember',
    isFeatured: false,
    isPublished: true,
    dateAdded: '2025-01-19',
  },
  {
    id: 'slow-cities',
    title: 'Notes on Slow Cities',
    subtitle: 'Essays on Attention and Place',
    author: 'Amara Lind',
    description:
      'Twelve essays written from kitchen tables and station platforms in towns that refuse to hurry.',
    category: 'Non-fiction',
    isbn: '978-0-14-312945-8',
    publicationDate: '',
    price: 14,
    coverImage: '/admin/covers/slow-cities.png',
    purchaseLink: '',
    isFeatured: true,
    isPublished: false,
    dateAdded: '2026-11-18',
  },
  {
    id: 'lighthouse-keeper',
    title: 'The Last Lighthouse Keeper',
    subtitle: 'A Mystery',
    author: 'Amara Lind',
    description:
      'When the beam on Gannet Rock fails for the first time in ninety years, the island keeper is found gone and the logbook is missing three nights.',
    category: 'Mystery & Thriller',
    isbn: '978-0-14-313002-7',
    publicationDate: '2025-02-11',
    price: 19.99,
    coverImage: '/admin/covers/lighthouse-keeper.png',
    purchaseLink: 'https://example.com/books/the-last-lighthouse-keeper',
    isFeatured: true,
    isPublished: true,
    dateAdded: '2024-11-03',
  },
  {
    id: 'salt-and-solitude',
    title: 'Salt and Solitude',
    subtitle: 'Poems',
    author: 'Amara Lind',
    description:
      'A collection of forty poems written across four coastlines, about distance, tide and the company we keep with ourselves.',
    category: 'Poetry',
    isbn: '',
    publicationDate: '',
    price: 12,
    coverImage: '/admin/covers/salt-and-solitude.png',
    purchaseLink: '',
    isFeatured: false,
    isPublished: false,
    dateAdded: '2026-08-07',
  },
  {
    id: 'field-guide-memory',
    title: 'A Field Guide to Memory',
    subtitle: 'A Memoir',
    author: 'Amara Lind',
    description:
      'A daughter, a pressed-fern album and a summer spent cataloguing the plants her mother could name by heart.',
    category: 'Memoir',
    isbn: '978-0-14-312780-5',
    publicationDate: '2023-10-05',
    price: 17,
    coverImage: '/admin/covers/field-guide-memory.png',
    purchaseLink: 'https://example.com/books/a-field-guide-to-memory',
    isFeatured: false,
    isPublished: true,
    dateAdded: '2023-07-14',
  },
];

export const SAMPLE_AUTHOR_PROFILE = {
  fullName: 'Amara Lind',
  tagline: 'Novelist and essayist writing about memory, coastal towns and the people who stay.',
  biography:
    'Amara Lind writes literary fiction and essays from the Atlantic coast. Her work explores how places shape the stories families tell about themselves.',
  education: 'MA in Creative Writing, University of East Anglia\nBA in English Literature, University of Lisbon',
  professionalBackground:
    'Former features editor at a national literary quarterly. Has taught narrative nonfiction workshops for ten years.',
  writingJourney:
    'Started writing in the back room of a harbour bookshop, one page at a time, before the first novel found a publisher in 2019.',
  achievements: 'Longlisted for the Harbour Prize (2022). Winner of the Kessler Essay Award (2024). Translated into six languages.',
  personalPhilosophy:
    'Slowness is not the enemy of ambition. The best sentences are usually the ones that were willing to wait.',
  photo: '/admin/author-portrait.png',
  email: 'hello@amaralind.com',
  phone: '+351 21 000 4471',
  location: 'Lisbon, Portugal',
  website: 'https://www.amaralind.com',
  instagram: 'https://instagram.com/amaralindwrites',
  goodreads: 'https://www.goodreads.com/amaralind',
  linkedin: 'https://www.linkedin.com/in/amaralind',
};

export const SAMPLE_ENQUIRIES = [
  {
    id: 'enq-001',
    name: 'Daniel Ortiz',
    email: 'daniel.ortiz@example.com',
    subject: 'Speaking invitation for the Coastal Writers Festival',
    message:
      'Hello Amara,\n\nWe would be honoured if you could join our panel on place and memory at the Coastal Writers Festival this autumn. The session is 45 minutes and we can cover travel.\n\nCould you let me know your availability?\n\nWarmly,\nDaniel',
    receivedAt: '2026-12-02T09:14:00Z',
    isRead: false,
  },
  {
    id: 'enq-002',
    name: 'Priya Raman',
    email: 'priya.raman@example.com',
    subject: 'Book club discussion questions for The Quiet Harbour',
    message:
      'Our book club would love to read The Quiet Harbour next month. Do you have a set of discussion questions or a reading guide we could use?',
    receivedAt: '2026-12-01T16:40:00Z',
    isRead: false,
  },
  {
    id: 'enq-003',
    name: 'Hannah Whitfield',
    email: 'hannah@whitfieldliterary.co.uk',
    subject: 'Rights enquiry: translation of Ink and Ember',
    message:
      'I represent a publisher in Germany interested in translation rights for Ink and Ember. Would you be open to a short call to discuss terms?',
    receivedAt: '2026-11-29T11:05:00Z',
    isRead: true,
  },
  {
    id: 'enq-004',
    name: 'Samuel Okonkwo',
    email: 'sam.okonkwo@example.com',
    subject: 'Question about signed copies',
    message:
      'Do you sign and ship copies of The Last Lighthouse Keeper internationally? I would like one for a friend in Accra.',
    receivedAt: '2026-11-27T08:22:00Z',
    isRead: true,
  },
  {
    id: 'enq-005',
    name: 'Marta Kowalczyk',
    email: 'marta.k@example.com',
    subject: 'Feedback on Notes on Slow Cities excerpt',
    message:
      'I read the excerpt on your newsletter and wanted to say the essay on railway platforms made me stop and rethink my commute. Thank you for writing it.',
    receivedAt: '2026-11-22T19:48:00Z',
    isRead: true,
  },
  {
    id: 'enq-006',
    name: 'Julien Moreau',
    email: 'julien.moreau@example.com',
    subject: 'Workshop enquiry for spring',
    message:
      'Our writing collective runs a spring residency and we are looking for a narrative nonfiction tutor for a five-day workshop. Would you be interested?',
    receivedAt: '2026-11-18T13:30:00Z',
    isRead: true,
  },
];

export const SAMPLE_ACTIVITY = [
  { id: 'act-1', type: 'enquiry', message: 'New enquiry from Daniel Ortiz about a festival panel', timeAgo: '12 minutes ago' },
  { id: 'act-2', type: 'enquiry', message: 'New enquiry from Priya Raman about reading guides', timeAgo: '3 hours ago' },
  { id: 'act-3', type: 'book', message: 'The Last Lighthouse Keeper was marked as published', timeAgo: 'Yesterday' },
  { id: 'act-4', type: 'book', message: 'Notes on Slow Cities was saved as a draft', timeAgo: '2 days ago' },
  { id: 'act-5', type: 'profile', message: 'Author biography and achievements were updated', timeAgo: '4 days ago' },
  { id: 'act-6', type: 'settings', message: 'Homepage hero content was refreshed', timeAgo: '1 week ago' },
];

export const SAMPLE_WEBSITE_SETTINGS = {
  general: {
    siteName: 'Amara Lind Books',
    siteUrl: 'https://www.amaralind.com',
    tagline: 'Stories shaped by sea, memory and place',
    language: 'English',
  },
  homepage: {
    heroHeading: 'Stories that stay with the tide',
    heroSubheading:
      'Literary fiction, essays and poetry from the Atlantic coast, written slowly and meant to be read the same way.',
    featuredQuote: 'The best sentences are usually the ones that were willing to wait.',
    ctaLabel: 'Explore the books',
    ctaLink: '/books',
  },
  social: {
    instagram: 'https://instagram.com/amaralindwrites',
    goodreads: 'https://www.goodreads.com/amaralind',
    x: 'https://x.com/amaralindwrites',
    linkedin: 'https://www.linkedin.com/in/amaralind',
  },
  contact: {
    contactEmail: 'hello@amaralind.com',
    contactPhone: '+351 21 000 4471',
    mailingAddress: 'Rua do Mar 21, 1200-000 Lisboa, Portugal',
  },
  seo: {
    metaTitle: 'Amara Lind | Literary Fiction and Essays',
    metaDescription:
      'Discover novels, essays and poetry by Amara Lind, exploring memory, coastal towns and the people who stay.',
    keywords: 'Amara Lind, literary fiction, coastal novels, essays, poetry',
  },
};
