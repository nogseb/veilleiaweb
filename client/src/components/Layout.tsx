import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Menu, X, ChevronDown } from "lucide-react";

const navigation = [{ href: "/", label: "La veille", page: "home" }, { href: "/archives", label: "Archives", page: "archives" }, { href: "/timeline", label: "Timeline", page: "timeline" }, { href: "/about", label: "Méthode", page: "about" }];
const family = [{ label: "Marque & Com", href: "https://nogues.app/veille-cm/" }, { label: "ESR", href: "https://nogues.app/veille-esr/" }, { label: "IA & Web", href: "/" }, { label: "Robotique", href: "https://nogues.app/robotique/" }, { label: "Présidentielle", href: "https://nogues.app/presidentielle/" }];

export function FamilyNavigation({ onNavigate }: { onNavigate?: () => void }) {
  return <div className="bento-family-nav"><span>La famille des veilles</span><nav aria-label="Nos veilles">{family.map(link => <a key={link.label} href={link.href} onClick={onNavigate} aria-current={link.href === "/" ? "page" : undefined} target={link.href === "/" ? undefined : "_blank"} rel={link.href === "/" ? undefined : "noopener noreferrer"}>{link.label}{link.href !== "/" && <span aria-hidden="true"> ↗</span>}</a>)}</nav></div>;
}
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  if (!toggleTheme) return null;
  return <button onClick={toggleTheme} className="bento-icon-button" title={theme === "light" ? "Mode sombre" : "Mode clair"} aria-label={theme === "light" ? "Activer le mode sombre" : "Activer le mode clair"}>{theme === "light" ? <Moon size={19} /> : <Sun size={19} />}</button>;
}
export function Header({ activePage = "home" }: { activePage?: "home" | "archives" | "about" | "timeline" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [familyOpen, setFamilyOpen] = useState(false);
  const [familyMotion, setFamilyMotion] = useState<"pointer" | "keyboard">("keyboard");
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const familyTrigger = useRef<HTMLButtonElement>(null);
  const familyPanel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!familyOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setFamilyOpen(false);
      familyTrigger.current?.focus();
    };
    const onOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setFamilyOpen(false);
    };
    const onFocus = (event: FocusEvent) => {
      if (!header.current?.contains(event.target as Node)) setFamilyOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onFocus);
    };
  }, [familyOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key === "Tab") {
        const nodes = Array.from(menu.current?.querySelectorAll<HTMLElement>("a[href], button") || []);
        const first = nodes[0], last = nodes.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", handler);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", handler); trigger.current?.focus(); };
  }, [menuOpen]);
  return <>
    <a className="bento-skip-link" href="#main-content">Aller au contenu</a>
    <header ref={header} className="bento-header"><div className="container bento-header-inner">
      <a href="/" className="bento-logo" aria-label="Veille IA & Web — accueil"><span className="bento-logo-mark" aria-hidden="true"><span /><span /><span /></span><span><strong>VEILLE</strong><small>IA & WEB</small></span></a>
      <nav className="bento-desktop-nav" aria-label="Navigation principale">{navigation.map(link => <a key={link.page} href={link.href} aria-current={activePage === link.page ? "page" : undefined}>{link.label}</a>)}</nav>
      <div className="bento-header-tools"><button ref={familyTrigger} className="bento-family-button bento-family-trigger" aria-expanded={familyOpen} aria-controls="bento-header-family" onClick={event => { setFamilyMotion(event.detail === 0 ? "keyboard" : "pointer"); setFamilyOpen(open => !open); }} onKeyDown={event => { if (event.key === "ArrowDown") { event.preventDefault(); setFamilyMotion("keyboard"); setFamilyOpen(true); requestAnimationFrame(() => familyPanel.current?.querySelector<HTMLAnchorElement>("a")?.focus()); } }}>Nos veilles<ChevronDown size={14} aria-hidden="true" /></button><ThemeToggle /><button ref={trigger} className="bento-icon-button bento-menu-button" onClick={() => { setFamilyOpen(false); setMenuOpen(true); }} aria-label="Ouvrir le menu" aria-expanded={menuOpen} aria-controls="bento-mobile-menu"><Menu size={21} /></button></div>
    </div><div ref={familyPanel} id="bento-header-family" className="bento-header-family" data-motion={familyMotion} hidden={!familyOpen}><div className="container"><FamilyNavigation onNavigate={() => { setFamilyOpen(false); familyTrigger.current?.focus(); }} /></div></div></header>
    {menuOpen && <div ref={menu} id="bento-mobile-menu" className="bento-mobile-menu" role="dialog" aria-modal="true" aria-label="Menu de navigation"><div className="bento-mobile-menu-top"><span>Veille IA & Web</span><button className="bento-icon-button" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"><X size={22} /></button></div><nav aria-label="Navigation mobile">{navigation.map(link => <a key={link.page} href={link.href} aria-current={activePage === link.page ? "page" : undefined}>{link.label}</a>)}</nav><div className="bento-mobile-family"><p className="bento-eyebrow">Les autres veilles</p>{family.filter(link => link.href !== "/").map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</div></div>}
  </>;
}
export function Footer() {
  return <footer className="bento-footer" id="nos-veilles"><div className="container"><FamilyNavigation /><div className="bento-footer-bottom"><p>Veille IA & Web<br /><span>Comprendre. Vérifier. Décider.</span></p><nav aria-label="Informations complémentaires"><a href="/archives">Archives</a><a href="/about">Méthode</a><button onClick={() => window.dispatchEvent(new Event("ga4-open-preferences"))}>Préférences de mesure</button></nav></div></div></footer>;
}
