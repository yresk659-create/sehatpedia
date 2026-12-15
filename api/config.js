export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({
      error: "Konfigurasi Supabase belum tersedia."
    });
  }

  res.setHeader("Cache-Control", "no-store");

  return res.status(200).json({
    supabaseUrl,
    supabaseKey
  });
}