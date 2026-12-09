const toPercent = (part, total) => (total === 0 ? 0 : Math.round((part / total) * 100));

export function buildOverviewStats(books, messages) {
  const totalBooks = books.length;
  const publishedBooks = books.filter((book) => book.isPublished).length;
  const draftBooks = totalBooks - publishedBooks;
  const featuredBooks = books.filter((book) => book.isFeatured).length;
  const totalMessages = messages.length;
  const unreadMessages = messages.filter((message) => !message.isRead).length;

  return {
    totalBooks,
    publishedBooks,
    draftBooks,
    featuredBooks,
    totalMessages,
    unreadMessages,
    publishedPercent: toPercent(publishedBooks, totalBooks),
    draftPercent: toPercent(draftBooks, totalBooks),
    featuredPercent: toPercent(featuredBooks, totalBooks),
    unreadPercent: toPercent(unreadMessages, totalMessages),
  };
}
