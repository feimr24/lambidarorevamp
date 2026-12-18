import { description, help, media, register } from "./content";
import { Icon } from "./Icon";

// Bar heights come from the Figma illustration. They are not service statistics.
const months = [
  ["Jul", 32],
  ["Agu", 64],
  ["Sep", 40],
  ["Okt", 56],
  ["Nov", 48],
  ["Des", 64],
] as const;

const docs = ["kk", "ktp", "sipil", "kia", "pindah", "penduduk"];

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-docs" aria-hidden="true">
        {docs.map((name) => (
          <div className={"doc doc-" + name} key={name}>
            <img src={media + "art-" + name + ".webp"} width="224" height="224" alt="" />
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <h1>
          Layanan Adminduk <span>Berbasis Pendaftaran Online</span>
        </h1>
        <p>{description}</p>
        <div className="hero-actions">
          <a className="pill pill-ink" href={register}>
            Ajukan Dokumen
          </a>
          <a className="pill pill-line" href="#layanan">
            Pelajari Layanan
          </a>
        </div>
      </div>
      <div className="hero-preview">
        <img
          className="hero-phone"
          src={media + "hero-phone.webp"}
          width="1066"
          height="2198"
          alt="Beranda aplikasi LAMBIDARO dengan pilihan buat dokumen baru dan status dokumen"
          fetchPriority="high"
        />
        <div className="float float-free">
          <i className="dot dot-28">
            <Icon name="verified" size={16} />
          </i>
          100% Online &amp; Gratis
        </div>
        <div className="float float-office">
          <i className="dot">
            <Icon name="account_balance" size={20} />
          </i>
          <p>
            <strong>Disdukcapil</strong>
            <small>Resmi Pemkot Palembang</small>
          </p>
        </div>
        <div className="float float-ktp">
          <div>
            <i className="dot dot-48">
              <Icon name="badge" size={22} />
            </i>
            <p>
              <strong>KTP-el &amp; KK</strong>
              <small>Pendaftaran Penduduk</small>
            </p>
          </div>
          <a href={register}>
            <i className="dot dot-28">
              <Icon name="north_east" size={15} />
            </i>
            Buat Dokumen <span>DUKCAPIL</span>
          </a>
        </div>
        <div className="float float-chart" role="img" aria-label="Ilustrasi grafik dokumen selesai">
          <i className="dot dot-32">
            <Icon name="description" size={16} />
          </i>
          <p>Dokumen selesai 6 bulan</p>
          <div>
            {months.map(([month, height]) => (
              <span key={month}>
                <b style={{ height }} />
                {month}
              </span>
            ))}
          </div>
        </div>
        <div className="float float-chat">
          <div>
            <i className="dot dot-32">
              <Icon name="smart_toy" size={16} />
            </i>
            <p>
              <strong>MangCek AI</strong>
              <small>WA 0811 7873 8880</small>
            </p>
          </div>
          <a href={help} aria-label="Butuh bantuan? Hubungi WhatsApp LAMBIDARO">
            Butuh bantuan?
            <i className="dot dot-32">
              <Icon name="chat" size={16} />
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}
