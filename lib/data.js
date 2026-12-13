import { createPublicClient } from "../lib/supabase/public";

export async function getAuthor() {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("author_profile")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (error) {
    console.error("Author fetch error:", error, "with parameters:", { limit: 1 });
    return null;
  }

  console.log('Fetched author profile:', data);
  console.log('Author profile_image_url:', data?.profile_image_url);

  return data;
}

export async function getBooks({ featured = false, limit } = {}) {
  const supabase = createPublicClient();

  let query = supabase
    .from("books")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (featured) {
    query = query.eq("is_featured", true);
  }

  if (limit) {
    query = query.limit(limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Books fetch failed:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });

    return [];
  }

  console.log('Fetched books:', data?.length, 'books');
  if (data && data.length > 0) {
    console.log('First book cover_image_url:', data[0].cover_image_url);
  }

  return data && data.length > 0 ? data : [];
}

export async function getBookBySlug(slug) {
  const supabase = createPublicClient();

  const { data, error } = await supabase
    .from("books")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Book fetch failed:", {
      message: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint,
    });

    return null;
  }

  return data;
}