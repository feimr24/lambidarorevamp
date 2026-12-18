import type { ReactNode } from "react";
import { media } from "./content";
import { Icon } from "./Icon";

function Service({
  slug,
  title,
  text,
  children,
}: {
  slug: string;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <a className={"svc svc-" + slug} href="#persyaratan" data-service={slug} data-reveal="">
      <div className="svc-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <span className="svc-go">
        <Icon name="north_east" size={20} />
      </span>
      <div className="svc-art" aria-hidden="true">
        {children}
        <img
          className="svc-icon"
          src={media + "art-" + slug + ".webp"}
          width="224"
          height="224"
          alt=""
          loading="lazy"
        />
      </div>
    </a>
  );
}

const birthFiles = ["Kartu Keluarga", "Buku nikah/akta perkawinan", "Surat keterangan kelahiran"];

export function Services() {
  return (
    <section className="services" id="layanan">
      <div className="services-head">
        <h2>
          Layanan lengkap <span>tanpa ribet</span>
        </h2>
        <p>Pilih layanan untuk melihat persyaratannya.</p>
      </div>
      <div className="svc-grid">
        <Service
          slug="ktp"
          title="KTP-EL"
          text="Untuk perubahan data, KTP-EL rusak, dan KTP-EL hilang. Setelah mendaftar, Anda mendapat jadwal kunjungan untuk pencetakan."
        >
          <div className="chip chip-visit">
            <i className="dot dot-32">
              <Icon name="check" size={18} />
            </i>
            <span>
              Jadwal kunjungan
              <small>Tempat dan waktu pencetakan</small>
            </span>
          </div>
        </Service>
        <Service
          slug="kia"
          title="Kartu Identitas Anak"
          text="Untuk anak usia 0 s.d 17 tahun. Hasil layanan berupa kartu fisik."
        />
        <Service
          slug="kk"
          title="Kartu Keluarga"
          text="Perubahan data, kartu hilang, kartu rusak, dan penambahan anggota keluarga (anak)."
        >
          <div className="iphone">
            <div className="iphone-screen">
              <div className="iphone-status">
                12:30
                <svg viewBox="0 0 70 14" fill="currentColor">
                  <path d="M0 9.5h3V13H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z" />
                  <path d="M33 13l-2.6-3.1a4 4 0 0 1 5.2 0zM28.6 7.8l-1.7-2a9.4 9.4 0 0 1 12.2 0l-1.7 2a6.8 6.8 0 0 0-8.800 0zM25.200 3.800l-1.700-2a14.600 14.600 0 0 1 19 0l-1.700 2a12 12 0 0 0-15.600 0z" />
                  <path
                    d="M50 1.500h14a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H50a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z"
                    fill="none"
                    stroke="currentColor"
                  />
                  <path d="M50.500 3.500h10v7h-10zM68.300 5.200v3.600a2 2 0 0 0 0-3.600z" />
                </svg>
              </div>
              <img
                src={media + "app-journey-select.webp"}
                width="412"
                height="808"
                alt=""
                loading="lazy"
              />
            </div>
            <img
              className="iphone-frame"
              src={media + "iphone-frame.webp"}
              width="799"
              height="1648"
              alt=""
              loading="lazy"
            />
          </div>
        </Service>
        <Service
          slug="pindah"
          title="Pindah-Datang"
          text="Pindah dalam kota, pindah antar kabupaten/kota/provinsi, dan kedatangan."
        >
          <svg className="svc-path" viewBox="0 0 600 260" fill="none">
            <path d="M-10 210C110 70 190 250 300 140S470 20 620 80" />
          </svg>
        </Service>
        <Service
          slug="kelahiran"
          title="Akta Kelahiran"
          text="Untuk anak yang baru lahir atau belum memiliki akta kelahiran."
        >
          <ul className="svc-files">
            {birthFiles.map((name) => (
              <li key={name}>
                <Icon name="check" size={18} />
                {name}
              </li>
            ))}
          </ul>
        </Service>
        <Service
          slug="kematian"
          title="Akta Kematian"
          text="Dokumen resmi yang menyatakan peristiwa kematian seseorang."
        />
      </div>
    </section>
  );
}
