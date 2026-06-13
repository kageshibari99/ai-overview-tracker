export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#F8FAFC" }}>

      {/* NAV */}
      <nav style={{ maxWidth: 680, margin: "0 auto", padding: "28px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 15, color: "#2563EB" }}>
          AI Overview Tracker
        </span>
        <a href="#cta" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 500, color: "#2563EB", textDecoration: "none", border: "1px solid #2563EB", borderRadius: 8, padding: "6px 14px" }}>
          Coba Gratis
        </a>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 520, margin: "0 auto", padding: "80px 24px 64px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: "clamp(32px, 6vw, 48px)", fontWeight: 800, color: "#0F172A", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 16 }}>
          Lacak brand klienmu<br />
          <span style={{ color: "#2563EB" }}>di Google AI Overview.</span>
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#64748B", lineHeight: 1.6, marginBottom: 32 }}>
          Data harian. Siap dibawa ke meja pitching.
        </p>
        <a href="#cta" style={{ display: "inline-block", background: "#2563EB", color: "#fff", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 15, padding: "13px 28px", borderRadius: 8, textDecoration: "none" }}>
          Mulai lacak sekarang →
        </a>
      </section>

      {/* MASALAH + SOLUSI */}
      <section style={{ maxWidth: 680, margin: "0 auto", padding: "0 24px 64px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: "#fff", border: "1px solid #E2E8F0", borderRadius: 12, padding: "28px 24px" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#94A3B8", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 14 }}>Masalah</p>
          <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 16, color: "#0F172A", lineHeight: 1.4, marginBottom: 18 }}>
            Calon klien tanya bukti. Kamu belum punya.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 9 }}>
            {["Kamu pakai teori", "Kamu tunjukkan data brand lain", "Tidak ada laporan harian"].map(item => (
              <li key={item} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748B", lineHeight: 1.5 }}>
                <span style={{ color: "#EF4444", fontWeight: 700, flexShrink: 0 }}>✕</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: "#1E3A5F", borderRadius: 12, padding: "28px 24px" }}>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 14 }}>Solusi</p>
          <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 16, color: "#fff", lineHeight: 1.4, marginBottom: 18 }}>
            Data kemunculan brand klienmu, setiap hari.
          </p>
          <div style={{ background: "rgba(255,255,255,0.08)", borderLeft: "3px solid #60A5FA", borderRadius: "0 8px 8px 0", padding: "13px 15px" }}>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", margin: 0, lineHeight: 1.5 }}>
              "Brand kamu muncul{" "}
              <span style={{ color: "#60A5FA" }}>7× minggu ini</span>{" "}
              di keyword ini."
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" style={{ maxWidth: 440, margin: "0 auto", padding: "0 24px 96px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em", color: "#0F172A", marginBottom: 8 }}>
          Coba sekarang — gratis
        </h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748B", marginBottom: 20 }}>
          Ketik nama brand, lihat datanya.
        </p>
        <div style={{ display: "flex", gap: 8 }}>
          <input type="text" placeholder="Nama brand klienmu..." style={{ flex: 1, fontFamily: "Inter, sans-serif", fontSize: 14, padding: "12px 14px", border: "1.5px solid #CBD5E1", borderRadius: 8, outline: "none", color: "#0F172A", background: "#fff" }} />
          <button style={{ background: "#2563EB", color: "#fff", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700, fontSize: 14, padding: "12px 18px", borderRadius: 8, border: "none", cursor: "pointer", whiteSpace: "nowrap" }}>
            Lihat →
          </button>
        </div>
      </section>

      <footer style={{ borderTop: "1px solid #E2E8F0", padding: "20px 24px", textAlign: "center", fontFamily: "Inter, sans-serif", fontSize: 13, color: "#94A3B8" }}>
        © 2025 AI Overview Tracker
      </footer>

    </main>
  );
}
