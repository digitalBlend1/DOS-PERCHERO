export default function Lookbook({ looks }) {
  return (
    <section className="lookbook" id="lookbook">
      <h2>Lookbook</h2>
      <div className="grid">
        {looks.map((l) => (
          <figure key={l.src} className="shot" style={{ aspectRatio: l.ratio }}>
            {l.exists ? (
              <img src={l.src} alt={l.alt} loading="lazy" />
            ) : (
              <span>Añade tu foto en<br />public{l.src}</span>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
