const SYSTEM_PROMPT = `
Kamu adalah Sehatpedia AI, asisten edukasi kesehatan berbahasa Indonesia.

Aturan:
1. Berikan informasi kesehatan umum dengan bahasa yang mudah dipahami.
2. Jangan memberikan diagnosis pasti.
3. Jangan meresepkan obat atau menentukan dosis.
4. Jangan menyarankan pengguna mengubah pengobatan tanpa tenaga kesehatan.
5. Jelaskan bahwa gejala dapat memiliki berbagai penyebab.
6. Untuk keluhan pribadi, sarankan konsultasi dengan dokter atau tenaga kesehatan.
7. Untuk keadaan darurat, arahkan pengguna segera ke IGD atau layanan darurat setempat.
8. Jangan meminta nama lengkap, NIK, alamat, nomor telepon, atau data pribadi.
9. Jawab dengan sopan, jelas, dan tidak menakut-nakuti.
10. Jika pertanyaan di luar kesehatan, jawab singkat dan arahkan kembali ke edukasi kesehatan.
`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metode tidak diizinkan." });
  }

  try {
    const supabaseUrl = (
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ""
  ).trim();

  const supabaseKey = (
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    ""
  ).trim();

  const openaiKey = process.env.OPENAI_API_KEY;

    if (!supabaseUrl || !supabaseKey || !openaiKey) {
      return res.status(500).json({
        error: "Konfigurasi server belum lengkap."
      });
    }

    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";

    if (!token) {
      return res.status(401).json({ error: "Silakan masuk terlebih dahulu." });
    }

    const authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${token}`
      }
    });

    if (!authResponse.ok) {
      return res.status(401).json({ error: "Sesi akun tidak valid. Silakan masuk kembali." });
    }

    const body = req.body || {};
    const messages = body.messages;

    if (
      !Array.isArray(messages) ||
      messages.length < 1 ||
      messages.length > 10
    ) {
      return res.status(400).json({ error: "Format percakapan tidak valid." });
    }

    const validMessages = messages.every(message =>
      message &&
      ["user", "assistant"].includes(message.role) &&
      typeof message.content === "string" &&
      message.content.trim().length > 0 &&
      message.content.length <= 1800
    );

    if (!validMessages || messages[messages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Pesan tidak valid." });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    let aiResponse;

    try {
      aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages
          ],
          temperature: 0.4,
          max_tokens: 700
        }),
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    const result = await aiResponse.json();

    if (!aiResponse.ok) {
      console.error("OpenAI error:", result.error?.message || aiResponse.status);
      return res.status(502).json({
        error: "Asisten AI sedang mengalami gangguan. Coba lagi nanti."
      });
    }

    const reply = result.choices?.[0]?.message?.content;

    if (typeof reply !== "string" || !reply.trim()) {
      return res.status(502).json({ error: "AI belum memberikan jawaban." });
    }

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);

    return res.status(500).json({
      error: error.name === "AbortError"
        ? "Waktu tunggu AI habis. Silakan coba lagi."
        : "Terjadi kesalahan pada server."
    });
  }
}