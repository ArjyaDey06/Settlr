import { useState } from "react";
import AIChatBox from "../components/ai/AIChatBox";
import PropertyList from "../components/property/PropertyList";
import MapView from "../components/map/MapView";

export default function TenantExplore() {
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "PG near Koramangala",
      rent: 9500,
      city: "Bangalore",
      type: "PG",
      furnishing: "Fully Furnished",
      phone: "9876543210"
    },
    {
      id: 2,
      title: "Shared flat in Hinjewadi",
      rent: 14000,
      city: "Pune",
      type: "Flat",
      furnishing: "Semi Furnished",
      phone: "9123456789"
    }
  ]);

  return (
    <div style={{ display: "flex", height: "calc(100vh - 50px)" }}>
      
      {/* LEFT: AI PANEL */}
      <div style={{ width: "35%", borderRight: "1px solid #ddd" }}>
        <AIChatBox setProperties={setProperties} />
      </div>

      {/* RIGHT: RESULTS + MAP */}
      <div style={{ width: "65%", display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, overflowY: "auto" }}>
          <PropertyList properties={properties} />
        </div>
        <div style={{ height: "40%" }}>
          <MapView />
        </div>
      </div>

    </div>
  );
}
