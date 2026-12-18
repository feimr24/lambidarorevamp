"use client";
import { useEffect, useRef, useState } from "react";
import { login, media, register, sections } from "./content";
import { Icon } from "./Icon";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const close = () => setOpen(false);
    query.addEventListener("change", close);
    return () => query.removeEventListener("change", close);
  }, []);
  return (
    <header
      className="nav"
      data-open={open}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="nav-bar">
        <a href="#beranda" aria-label="LAMBIDARO, beranda" className="nav-logo">
          <img src={media + "logo-nav.webp"} width="104" height="32" alt="" />
        </a>
        <nav id="nav-links" aria-label="Navigasi utama">
          {sections.map(([name, url]) => (
            <a key={url} href={url} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="nav-account">
          <a className="pill nav-login" href={login}>
            Masuk
          </a>
          <a className="pill pill-lime" href={register}>
            Daftar Akun
          </a>
          <button
            className="nav-menu"
            ref={trigger}
            type="button"
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
