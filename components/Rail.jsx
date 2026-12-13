"use client";
import { useRef, useState, useMemo } from "react";
import { whatsappLink } from "../lib/config";
import { garmentMarkup, HANGER_MARKUP } from "../lib/garments";

function Item({ p, index, active, lifted, onHover, onToggle, setNode }) {
  const uid = p.id;
  const front = useMemo(() => garmentMarkup(p, false, uid), [p, uid]);
  const back = useMemo(() => garmentMarkup(p, true, uid), [p, uid]);

  return (
    <button
      type="button"
      ref={setNode}
      className={`item${lifted ? " lifted flipped" : ""}${active ? " active" : ""}`}
      aria-label={p.name}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={onToggle}
    >
      {p.photo ? (
        <div className="garment photo">
          <img src={p.photo} alt="" draggable={false} />
        </div>
      ) : (
        <>
          <svg className="hanger" viewBox="0 0 120 44" aria-hidden="true" dangerouslySetInnerHTML={{ __html: HANGER_MARKUP }} />
          <div className="garment">
            <div className="garment-inner">
              <svg viewBox="0 0 120 190" aria-hidden="true" dangerouslySetInnerHTML={{ __html: front }} />
              <div className="back">
                <svg viewBox="0 0 120 190" aria-hidden="true" dangerouslySetInnerHTML={{ __html: back }} />
              </div>
            </div>
          </div>
        </>
      )}
      <span className="tag">Bs {p.price}</span>
    </button>
  );
}

export default function Rail({ products: PRODUCTS }) {
  const [active, setActive] = useState(1);
  const [lifted, setLifted] = useState(null);
  const nodes = useRef([]);
  const lastX = useRef(null);

  function swing(i, deg) {
    const el = nodes.current[i];
    if (!el) return;
    el.style.transform = `rotate(${deg}deg)`;
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.style.transform = `rotate(${-deg * 0.4}deg)`;
      el._t = setTimeout(() => (el.style.transform = ""), 420);
    }, 380);
  }

  function onMove(e) {
    if (lastX.current !== null) {
      const dx = Math.max(-30, Math.min(30, e.clientX - lastX.current));
      nodes.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        if (d < r.width * 1.1 && Math.abs(dx) > 6) swing(i, dx * 0.35);
      });
    }
    lastX.current = e.clientX;
  }

  const cur = PRODUCTS[active];

  return (
    <section className="hero">
      <p className="eyebrow">Nueva temporada · Diez prendas en el perchero</p>
      <h1>Un perchero que puedes tocar, en la misma página.</h1>

      <div className="rail-wrap" onPointerMove={onMove} onPointerLeave={() => (lastX.current = null)}>
        <div className="rail" />
        <div className="items" role="group" aria-label="Un perchero que puedes tocar, en la misma página.">
          {PRODUCTS.map((p, i) => (
            <Item
              key={p.id}
              p={p}
              index={i}
              active={active === i}
              lifted={lifted === i}
              setNode={(el) => (nodes.current[i] = el)}
              onHover={() => { setActive(i); swing(i, (Math.random() < 0.5 ? -1 : 1) * 5); }}
              onToggle={() => { setLifted(lifted === i ? null : i); setActive(i); }}
            />
          ))}
        </div>
      </div>

      <div className="caption" aria-live="polite">
        <h2>{cur.name}</h2>
        <p>{cur.desc}</p>
      </div>
      <p className="hint">Pasa el cursor, desliza una percha o levanta una prenda para ver la espalda.</p>
      <div className="actions">
        <a
          className="cta wa"
          href={whatsappLink(`Hola, me interesa: ${cur.name} (Bs ${cur.price}). ¿Está disponible?`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pedir por WhatsApp
        </a>
        <a className="cta" href="#lookbook">Ver la colección <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}
