import "./globals.css";
import Nav, { Logo } from "@/components/Nav";
import Tracking from "@/components/Tracking";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a className="sr-only focus:not-sr-only" href="#utama">
          Ke konten
        </a>
        <Nav />
        <main id="utama">{children}</main>
        <footer>
          <div className="wrap foot">
            <div>
              <Logo />
              <p>
                MAXY Artificial Intelligence One Person Company. Belajar memulai
                bisnis dengan AI dan jaringan industri.
              </p>
            </div>
            <div>
              <strong>Program</strong>
              <a href="/program">Tentang program</a>
              <a href="/#kurikulum">Kurikulum</a>
              <a href="/assessment">Tes potensi</a>
              <a href="/registration">Daftar minat</a>
            </div>
            <div>
              <strong>Jalur bisnis</strong>
              <a href="/physical-commerce">Physical Commerce</a>
              <a href="/digital-business">Digital Business</a>
              <a href="/opportunities">Katalog peluang</a>
              <a href="/partnership">Kemitraan</a>
            </div>
            <div>
              <strong>Informasi</strong>
              <a href="/#tentang-maxy">Tentang MAXY</a>
              <a href="/faq">FAQ</a>
              <a href="/privacy">Privasi</a>
              <a href="/terms">Ketentuan</a>
              <a href="https://www.linkedin.com/company/maxyacademy/">
                LinkedIn MAXY
              </a>
              <a href="https://wa.me/628113955599">WhatsApp MAXY Academy</a>
            </div>
          </div>
        </footer>
        <Tracking enabled={process.env.ANALYTICS === "1"} />
      </body>
    </html>
  );
}
