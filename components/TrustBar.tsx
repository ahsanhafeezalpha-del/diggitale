const projects = [
  "Pizza Hub",
  "Chin Food",
  "Fitness Center",
  "Real Estate",
  "Mobile Hub",
  "Personify",
];

export default function TrustBar() {
  return (
    <div className="trust" aria-label="Selected diggitale projects">
      <div className="trust-inner">
        <p className="trust-label">Built for brands like</p>
        <ul className="trust-logos">
          {projects.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
