export default function SpeciesCard({
  name,
  canopy,
  water,
  maintenance,
  suitability,
  why,
}) {
  return (
    <article className="species-card">
      <h4>{name}</h4>
      <div className="species-attrs">
        <div>
          <span>Canopy</span>
          <span>{canopy}</span>
        </div>
        <div>
          <span>Water</span>
          <span>{water}</span>
        </div>
        <div>
          <span>Maintenance</span>
          <span>{maintenance}</span>
        </div>
        <div>
          <span>Suitability</span>
          <span>{suitability}</span>
        </div>
      </div>
      <p className="species-why">{why}</p>
      <p className="note" style={{ marginTop: 'auto' }}>
        Illustrative recommendation — final species selection requires local ecological validation.
      </p>
    </article>
  );
}
