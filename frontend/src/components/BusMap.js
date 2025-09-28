import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function BusMap() {
  const [buses, setBuses] = useState([]);
  const [counts, setCounts] = useState({ normal: 0, ghost: 0 });

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:8000/buses");
      const data = await res.json();
      setBuses(data.buses);
      setCounts(data.counts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // update every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div style={{ padding: "10px" }}>
        <strong>Normal Buses:</strong> {counts.normal} |
        <strong> Ghost Buses:</strong> {counts.ghost}
      </div>
      <MapContainer
        center={[28.6139, 77.209]}
        zoom={13}
        style={{ height: "80vh" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {buses.map((bus) => (
          <Marker
            key={bus.id}
            position={[bus.lat, bus.lng]}
            // green for normal, red for ghost
            icon={
              new L.Icon({
                iconUrl:
                  bus.status === "normal"
                    ? "https://maps.google.com/mapfiles/ms/icons/green-dot.png"
                    : "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
                iconSize: [32, 32],
                iconAnchor: [16, 32],
              })
            }
          >
            <Popup>
              Bus ID: {bus.id} <br /> Status: {bus.status}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default BusMap;
