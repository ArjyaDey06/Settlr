import PropertyCard from "./PropertyCard";

export default function PropertyList({ properties }) {
  if (properties.length === 0) {
    return <p style={{ padding: "10px" }}>No results yet. Talk to the AI.</p>;
  }

  return (
    <div>
      {properties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
