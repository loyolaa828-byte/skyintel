"use client";

import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

export default function RadarPage() {
  const [map, setMap] = useState(null);

  // Initialize map
  useEffect(() => {
    async function initMap() {
      const L = await import("leaflet");

      // Fix marker icons (Next.js breaks default paths)
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const m = L.map("map", {
        center: [39.5, -98.35], // USA center
        zoom: 4,
        minZoom: 4,
        maxZoom: 7,
        maxBounds: [
          [49, -125], // NW USA
          [24, -66],  // SE USA
        ],
      });

      // Base map
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(m);

      setMap(m);
    }

    initMap();
  }, []);

  // Add NOAA MRMS radar layer
  useEffect(() => {
    if (!map) return;

    async function addNoaaRadar() {
      const L = (await import("leaflet")).default;

      const wmsLayer = L.tileLayer.wms(
        "https://opengeo.ncep.noaa.gov/geoserver/conus/conus_bref_qcd/ows",
        {
          layers: "conus_bref_qcd",
          format: "image/png",
          transparent: true,
          opacity: 0.7,
        }
      );

      wmsLayer.addTo(map);

      // Node #001 marker
      L.marker([41.6, -73.9])
        .addTo(map)
        .bindPopup("<b>SkyIntel Node #001</b><br>Hudson Valley, NY<br>Status: Online");
    }

    addNoaaRadar();
  }, [map]);

  return (
    <div style={{ height: "100vh", width: "100%", position: "relative" }}>
      {/* Keep SkyIntel title only */}
      <h1 style={{ textAlign: "center", margin: "10px 0" }}>
        SkyIntel USA Radar
      </h1>

      {/* Map container */}
      <div id="map" style={{ height: "90vh", width: "100%" }}></div>

      {/* Small NOAA credit at bottom-left */}
      <div
        style={{
          position: "absolute",
          bottom: "8px",
          left: "10px",
          fontSize: "11px",
          opacity: 0.6,
          background: "rgba(255,255,255,0.6)",
          padding: "2px 6px",
          borderRadius: "4px"
        }}
      >
        MRMS Base Reflectivity — Data © NOAA/NWS/NCEP
      </div>
    </div>
  );
}
