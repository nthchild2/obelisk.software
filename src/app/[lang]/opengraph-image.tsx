import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/i18n";

/** The preview shown when a link to the site is shared. Brutal-Glass dark values. */
export const alt = "Obelisk Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : "en").og;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#08080C",
          backgroundImage:
            "radial-gradient(900px 500px at 12% 0%, rgba(198,255,46,0.20), transparent 60%), radial-gradient(800px 600px at 92% 15%, rgba(255,46,136,0.26), transparent 55%), radial-gradient(700px 500px at 50% 115%, rgba(122,16,32,0.45), transparent 60%)",
          color: "#F6F2EA",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: 10 }}>OBELISK</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1.5px solid #2E2E3E",
              padding: "10px 20px",
              fontSize: 20,
              letterSpacing: 4,
              color: "#9B9BB3",
            }}
          >
            <div style={{ display: "flex", width: 12, height: 12, borderRadius: 12, backgroundColor: "#C6FF2E", marginRight: 14 }} />
            {t.tag}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: lang === "es" ? 80 : 96, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>
          <div style={{ display: "flex" }}>{t.line1}</div>
          <div style={{ display: "flex", color: "#FF2E88" }}>{t.line2}</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26, color: "#9B9BB3" }}>
          <div style={{ display: "flex" }}>{t.services}</div>
          <div style={{ display: "flex", color: "#F6F2EA" }}>obelisk.software</div>
        </div>
      </div>
    ),
    size
  );
}
