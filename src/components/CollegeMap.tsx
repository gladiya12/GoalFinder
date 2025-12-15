import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface College {
  id: string;
  name: string;
  latitude: number | null;
  longitude: number | null;
  district: string | null;
  state: string | null;
  type: string;
  min_fees: number | null;
  max_fees: number | null;
  rating: number | null;
}

interface CollegeMapProps {
  colleges: College[];
}

const CollegeMap = ({ colleges }: CollegeMapProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const collegesWithLocation = colleges.filter(
    (c) => c.latitude && c.longitude
  );

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Initialize map
    map.current = L.map(mapContainer.current).setView([20.5937, 78.9629], 5);

    // Add OpenStreetMap tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map.current);

    setMapReady(true);

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current || !mapReady) return;

    // Clear existing markers
    map.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.current?.removeLayer(layer);
      }
    });

    // Add markers for each college
    collegesWithLocation.forEach((college) => {
      if (!college.latitude || !college.longitude || !map.current) return;

      const marker = L.marker([college.latitude, college.longitude]);

      const popupContent = `
        <div style="padding: 8px; min-width: 200px;">
          <h3 style="font-weight: 600; margin-bottom: 4px; font-size: 14px;">${college.name}</h3>
          ${
            college.district
              ? `<p style="font-size: 12px; color: #666; margin-bottom: 8px;">${college.district}, ${college.state}</p>`
              : ""
          }
          <span style="display: inline-block; padding: 2px 8px; font-size: 11px; border-radius: 4px; background: ${
            college.type === "govt" ? "#10b981" : "#6366f1"
          }; color: white; margin-bottom: 4px;">
            ${
              college.type === "govt"
                ? "Government"
                : college.type === "govt_aided"
                ? "Govt Aided"
                : "Private"
            }
          </span>
          ${
            college.min_fees && college.max_fees
              ? `<p style="font-size: 12px; margin-top: 4px;">₹${college.min_fees.toLocaleString()} - ₹${college.max_fees.toLocaleString()} /year</p>`
              : ""
          }
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.addTo(map.current);
    });
  }, [collegesWithLocation, mapReady]);

  return (
    <div className="h-[500px] w-full rounded-lg overflow-hidden border shadow-card">
      <div ref={mapContainer} className="h-full w-full" />
    </div>
  );
};

export default CollegeMap;
