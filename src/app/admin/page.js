import { Suspense } from "react";
import DashboardOverview from "../components/admin/DashboardOverview";
import { buildOverviewStats } from "../../../lib/admin/stats";
import { createClient } from "../../../lib/supabase/server";

const RECENT_BOOK_COUNT = 4;
const ACTIVITY_COUNT = 6;
const MESSAGE_LIMIT = 100;

const dateOnly = (value) => (value ? String(value).slice(0, 10) : "");

function timeAgo(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";

  const minutes = Math.max(0, Math.floor((Date.now() - then) / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function mapBook(row) {
  return {
    id: row.id,
    title: row.title ?? "",
    subtitle: row.subtitle ?? "",
    author: "",
    category: row.category ?? "",
    isbn: row.slug ?? "",
    coverImage: row.cover_image_url || "/placeholder.jpg",
    purchaseLink: "",
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    dateAdded: dateOnly(row.created_at),
    createdAt: row.created_at || null,
  };
}

function mapMessage(row) {
  return {
    id: row.id,
    name: row.name || "Unknown sender",
    email: row.email ?? "",
    subject: row.subject ?? "",
    message: row.message ?? "",
    receivedAt: row.created_at || null,
    isRead: Boolean(row.is_read),
  };
}

function buildActivity(books, messages) {
  const items = [
    ...messages.map((message) => ({
      id: `enquiry-${message.id}`,
      type: "enquiry",
      message: `New message from ${message.name}${message.subject ? ` about “${message.subject}”` : ""}`,
      timestamp: message.receivedAt,
    })),
    ...books.map((book) => ({
      id: `book-${book.id}`,
      type: "book",
      message: `${book.title} was added to the catalogue`,
      timestamp: book.createdAt,
    })),
  ];

  return items
    .filter((item) => item.timestamp)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, ACTIVITY_COUNT)
    .map(({ timestamp, ...item }) => ({ ...item, timeAgo: timeAgo(timestamp) }));
}

async function Dashboard() {
  const supabase = await createClient();

  const [booksResult, messagesResult] = await Promise.all([
    supabase.from("books").select("*").order("created_at", { ascending: false }),
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(MESSAGE_LIMIT),
  ]);

  const books = (booksResult.data || []).map(mapBook);
  const messages = (messagesResult.data || []).map(mapMessage);

  const stats = buildOverviewStats(books, messages);

  const recentBooks = [...books]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, RECENT_BOOK_COUNT)
    .map((book) => ({
      id: book.id,
      title: book.title,
      category: book.category,
      coverImage: book.coverImage,
      isPublished: book.isPublished,
      dateAdded: book.dateAdded,
    }));

  return (
    <DashboardOverview
      stats={stats}
      activity={buildActivity(books, messages)}
      recentBooks={recentBooks}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<main className="admin-loading">Loading dashboard…</main>}>
      <Dashboard />
    </Suspense>
  );
}
