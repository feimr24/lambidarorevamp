import type { Metadata } from "next";
import {
  address,
  description,
  help,
  media,
  questions,
  register,
  sections,
  stores,
} from "./content";
import { Hero } from "./Hero";
import { Icon } from "./Icon";
import { Motion } from "./Motion";
import { Navigation } from "./Navigation";
import { Requirements } from "./Requirements";
import { Route } from "./Route";
import { Services } from "./Services";
import { Steps } from "./Steps";
import { Support } from "./Support";
import "./lambidaro.css";

const title = "LAMBIDARO — Layanan Adminduk Berbasis Pendaftaran Online";
export const metadata: Metadata = {
  title,
  description,
  icons: { icon: media + "mark.png" },
  openGraph: { title, description },
};

export default function Lambidaro() {
  return (
    <div className="page" id="beranda">
      <a className="skip" href="#utama">
        Lewati ke konten
      </a>
      <Motion />
      <Navigation />
      <main id="utama">
        <div className="opening">
          <Hero />
          <Services />
        </div>
        <Steps />
        <Requirements />
        <Route />
        <section className="help wrap" id="bantuan">
          <div className="help-side">
            <h2 data-reveal="">
              Pertanyaan yang <span>sering diajukan</span>
            </h2>
            <div className="help-card">
              <img src={media + "mangcek.webp"} width="96" height="113" alt="" loading="lazy" />
              <h3>Butuh bantuan?</h3>
              <p>WhatsApp LAMBIDARO 0811&nbsp;7873&nbsp;8880</p>
              <div>
                <a className="pill pill-ink" href={help}>
                  Kirim WhatsApp
                </a>
                <Support />
              </div>
            </div>
          </div>
          <div className="faq">
            {questions.map(([q, a], i) => (
              <details className="fold" name="faq" key={q} open={i === 0}>
                <summary>
                  {q}
                  <i className="dot">
                    <Icon name="add" size={22} />
                  </i>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing">
          <div className="closing-copy" data-reveal="">
            <h2>
              Urus administrasi tanpa ribet. <span>Gunakan LAMBIDARO sekarang!</span>
            </h2>
            <a className="pill pill-ink" href={register}>
              Daftar Sekarang
            </a>
            <div className="stores">
              {stores.map(([name, file, url]) => (
                <a key={name} href={url} aria-label={"Unduh LAMBIDARO di " + name}>
                  <img
                    width="360"
                    height="107"
                    loading="lazy"
                    src={media + file + ".webp"}
                    alt=""
                  />
                </a>
              ))}
            </div>
          </div>
          <img
            className="closing-mockup"
            src={media + "mockup-penutup.webp"}
            width="1334"
            height="1170"
            alt="Aplikasi LAMBIDARO: status Akta Kelahiran selesai dan formulir Kartu Keluarga Baru"
            loading="lazy"
            data-reveal=""
          />
        </section>
      </main>
      <footer>
        <div className="wrap foot-grid">
          <div>
            <h2>Alamat</h2>
            <address>{address}</address>
          </div>
          <nav aria-label="Navigasi footer">
            {sections.map(([name, url]) => (
              <a key={url} href={url}>
                {name}
              </a>
            ))}
          </nav>
          <div className="foot-end">
            <a href="https://palembang.go.id/">
              Website Kota Palembang <Icon name="north_east" size={16} />
            </a>
            <a href="#beranda">
              Kembali ke atas <Icon name="arrow_upward" size={16} />
            </a>
          </div>
        </div>
        <img
          className="foot-mark"
          src={media + "logo-putih.webp"}
          width="1600"
          height="494"
          alt="LAMBIDARO"
          loading="lazy"
        />
      </footer>
    </div>
  );
}
