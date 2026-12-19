import Link from "next/link";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WhatsAppFloat from "@/components/site/WhatsAppFloat";
import "./(site)/site.css";

export default function NotFound() {
  return (
    <div className="site">
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Pinyon+Script&display=swap"
        precedence="default"
      />
      <Header />
      <main>
        <section className="sec" style={{ padding: "90px 0 100px", textAlign: "center" }}>
          <div className="w">
            <p style={{ fontFamily: "var(--font-script), cursive", fontSize: 64, color: "var(--olive)", margin: 0 }}>
              ops...
            </p>
            <h1 style={{ fontSize: "clamp(36px,6vw,64px)", margin: "10px 0 16px" }}>
              Essa página não existe
            </h1>
            <p style={{ color: "var(--mute)", fontSize: 18, maxWidth: "52ch", margin: "0 auto 36px" }}>
              Mas o presente perfeito existe — e a gente faz para você, com foto, nome ou frase.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link className="btn pill" href="/produtos">
                Ver produtos
              </Link>
              <Link
                className="btn pill"
                href="/"
                style={{ background: "var(--soft)", color: "var(--olive-d)" }}
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
