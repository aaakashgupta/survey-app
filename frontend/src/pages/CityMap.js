import React, { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/CityMap.css";
import L from "leaflet";

// fix leaflet marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png"
});

export default function CityMap() {
  const [colleges, setColleges] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/colleges/map")
      .then((res) => setColleges(res.data));
  }, []);

  return (
    <div className="map-container">
      <h1>🗺️ Lucknow Colleges Map</h1>

      <MapContainer center={[26.8467, 80.9462]} zoom={12} className="map">
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {colleges.map((c) => (
          <Marker key={c.id} position={[c.lat, c.lng]}>
            <Popup>
              <h3>{c.name}</h3>
              <p>⭐ Rating: {c.avgRating}</p>
              <p>📝 Feedbacks: {c.feedbackCount}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
