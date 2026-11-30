import React from "react";
import "../styles/editorial-motion.css";
import "../styles/card-interactions.css";

/**
 * Option A : trame décorative dessinée une fois, puis statique.
 * À placer dans un parent portant la classe `viw-editorial-page`.
 * Aucune boucle JavaScript, aucun écouteur ni dépendance supplémentaire.
 */
export default function EditorialBackground() {
  return (
    <div className="viw-editorial-bg" aria-hidden="true">
      <svg
        className="viw-editorial-svg"
        viewBox="0 0 600 460"
        fill="none"
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path className="viw-trame-line viw-trame-line--1" d="M0 25H420Q454 25 454 59V230" pathLength="1" />
        <path className="viw-trame-line viw-trame-line--2" d="M530 0V390Q530 424 496 424H250" pathLength="1" />
        <path className="viw-trame-line viw-trame-line--3" d="M350 98H570Q600 98 600 128V460" pathLength="1" />
        <path className="viw-trame-line viw-trame-line--4" d="M0 320H316Q350 320 350 354V460" pathLength="1" />
        <path className="viw-trame-line viw-trame-line--5" d="M20 0V229Q20 263 54 263H600" pathLength="1" />
        <path className="viw-trame-accent" d="M370 25H400" />
      </svg>
    </div>
  );
}
