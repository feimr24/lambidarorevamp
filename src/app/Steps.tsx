import { media, steps } from "./content";

const art = ["penduduk", "sipil", "kelahiran"];

export function Steps() {
  return (
    <section className="steps wrap" id="langkah">
      <h2 data-reveal="">
        Beberapa langkah <span>dokumen selesai</span>
      </h2>
      <ol>
        {steps.map(([name, text, screen, alt, width, height], i) => (
          <li key={name} style={{ "--i": i } as React.CSSProperties}>
            <div className="step-copy">
              <span className="step-number" aria-hidden="true">
                {i + 1}
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
            <div className="step-art" data-reveal="">
              <img
                className="step-screen"
                src={media + "app-" + screen + ".webp"}
                width={width}
                height={height}
                alt={alt}
                loading="lazy"
              />
              <img
                className="step-icon"
                src={media + "art-" + art[i] + ".webp"}
                width="512"
                height="512"
                alt=""
                loading="lazy"
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
