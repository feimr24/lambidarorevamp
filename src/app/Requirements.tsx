"use client";
import { useEffect, useState } from "react";
import groups from "./catalogue.json";
import { media, register } from "./content";
import { Icon } from "./Icon";

type Service = {
  sub_category_name: string;
  description: string | null;
  regulation: string[];
  optional_sub_category: Service[];
};
const slugs = ["ktp", "kia", "kk", "pindah", "kelahiran", "kematian", "gladiator"];
const services = groups.flatMap((group) =>
  (group.sub_category as Service[]).map((service) => ({ ...service, group: group.category_name })),
);

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="rules">
      {items.map((line) => (
        <li key={line}>
          <Icon name="check" size={18} />
          {line}
        </li>
      ))}
    </ul>
  );
}

export function Requirements() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    // Service cards link here and name the service to open.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-service]");
      const index = slugs.indexOf(link?.dataset.service ?? "");
      if (index >= 0) setActive(index);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return (
    <section className="requirements wrap" id="persyaratan">
      <div className="picker">
        <h2 data-reveal="">
          Siapkan <span>persyaratannya</span>
        </h2>
        <div className="picker-list" role="group" aria-label="Pilih layanan">
          {services.map((service, i) => (
            <button
              type="button"
              key={service.sub_category_name}
              aria-pressed={active === i}
              aria-controls={"rules-" + slugs[i]}
              onClick={() => setActive(i)}
            >
              {service.sub_category_name}
            </button>
          ))}
        </div>
      </div>
      <div>
        {services.map((service, i) => (
          <article
            className="panel"
            id={"rules-" + slugs[i]}
            key={service.sub_category_name}
            hidden={active !== i}
          >
            <img
              className="panel-icon"
              src={media + "art-" + slugs[i] + ".webp"}
              alt=""
              width="224"
              height="224"
              loading="lazy"
            />
            <p className="panel-group">{service.group}</p>
            <h3>{service.sub_category_name}</h3>
            <p>{service.description}</p>
            {service.regulation.length > 0 && <Rules items={service.regulation} />}
            {service.optional_sub_category.map((variant, index) => (
              <details
                className="fold"
                key={variant.sub_category_name}
                name={slugs[i]}
                open={index === 0}
              >
                <summary>
                  {variant.sub_category_name}
                  <i className="dot">
                    <Icon name="add" size={22} />
                  </i>
                </summary>
                <p>{variant.description}</p>
                <Rules items={variant.regulation} />
              </details>
            ))}
            <a className="pill pill-ink" href={register}>
              Ajukan Dokumen
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
