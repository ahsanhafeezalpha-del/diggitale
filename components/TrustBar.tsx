const partners = ["Northwind", "Acme Cloud", "Vertex", "Helio", "Quanta", "Meridian"];

export default function TrustBar() {
  return (
    <div className="trust" aria-label="Trusted by security teams">
      <div className="trust-inner">
        <p className="trust-label">Trusted by security teams at</p>
        <ul className="trust-logos">
          {partners.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
