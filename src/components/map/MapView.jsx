import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const cityCoords = {
  Bangalore: [12.9716, 77.5946],
  Hyderabad: [17.3850, 78.4867],
  Pune: [18.5204, 73.8567]
};

const MapView = ({ city }) => {
  const center = cityCoords[city] || [20.5937, 78.9629]; // India default

  return (
    <MapContainer center={center} zoom={12} style={{ height: "100%", width: "100%" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={center}>
        <Popup>{city || "India"}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapView;
