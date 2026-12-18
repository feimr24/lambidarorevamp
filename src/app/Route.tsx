import type { CSSProperties } from "react";
import { Icon } from "./Icon";
import { Rider } from "./Rider";

// Name, icon, then x, y and the share of the road already travelled when the scooter gets there.
const stops = [
  ["Lanjut Usia", "elderly", 120, 86, 0.184],
  ["Penyandang Disabilitas", "accessible", 360, 123, 0.343],
  ["Korban Bencana", "flood", 600, 112, 0.5],
  ["Masyarakat Adat Terpencil", "cottage", 840, 81, 0.659],
  ["Orang Terlantar", "volunteer_activism", 1080, 109, 0.817],
] as const;
// Keep in step with offset-path in .rider.
const road =
  "M-160 108C-40 72 120 78 240 102C360 126 440 141 560 120C680 99 760 69 880 84C1000 99 1120 132 1360 90";
const at = (share: number) => ({ "--at": share }) as CSSProperties;

/** GLADIATOR HULUBALANG: an officer rides out and delivers documents to each group. */
export function Route() {
  return (
    <section className="route" id="inovasi" data-reveal="">
      <div className="route-head">
        <h2>Layanan adminduk di atas motor</h2>
        <div>
          <p>
            <strong>GLADIATOR HULUBALANG</strong> adalah inovasi pelayanan pendataan dan penerbitan
            dokumen administrasi kependudukan bagi penduduk rentan di Kota Palembang.
          </p>
          <a className="pill pill-lime" href="#persyaratan" data-service="gladiator">
            Lihat Persyaratan
          </a>
        </div>
      </div>
      <div className="route-map">
        <svg viewBox="0 -60 1200 250" fill="none" aria-hidden="true">
          {stops.map(([name, , x, y]) => (
            <path className="stem" key={name} d={`M${x} ${y + 28}V190`} />
          ))}
          <path className="road" d={road} />
          <path className="road-line" d={road} />
          <path className="road-done" d={road} pathLength="1" />
          {stops.map(([name, , x, y, share]) => (
            <g key={name} transform={`translate(${x} ${y})`}>
              <g className="parcel" style={at(share)}>
                <path d="M-15-20H7L15-12V20H-15Z" fill="#fff" />
                <path d="M-8-5H8M-8 3H8M-8 11H2" stroke="#7a27e6" strokeWidth="3" />
              </g>
            </g>
          ))}
          <Rider />
        </svg>
        <ul>
          {stops.map(([name, icon, , , share]) => (
            <li key={name} style={at(share)}>
              <i>
                <Icon name={icon} size={28} />
              </i>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
