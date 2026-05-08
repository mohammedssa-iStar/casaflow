"use client";
import { useEffect, useRef } from "react";
import { Property } from "@/types";
import { formatPrice } from "@/lib/data";
import { useStore } from "@/store/useStore";

interface Props {
  properties: Property[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export default function PropertyMap({ properties, selectedId, onSelect }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const { currency } = useStore();

  useEffect(() => {
    if (!mapRef.current) return;

    const center = properties.length > 0
      ? [properties[0].coordinates.lng, properties[0].coordinates.lat]
      : [55.2708, 25.2048];

    // Render a styled static map placeholder with pins
    // (Mapbox requires browser env + token; this renders an interactive SVG fallback)
    mapRef.current.innerHTML = "";

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.style.background = "#F0EDE8";

    // Draw simple grid lines to suggest a map
    for (let i = 0; i <= 10; i++) {
      const hLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      hLine.setAttribute("x1", "0");
      hLine.setAttribute("y1", `${i * 10}%`);
      hLine.setAttribute("x2", "100%");
      hLine.setAttribute("y2", `${i * 10}%`);
      hLine.setAttribute("stroke", "#C8BFAE");
      hLine.setAttribute("stroke-width", "0.5");
      svg.appendChild(hLine);

      const vLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      vLine.setAttribute("x1", `${i * 10}%`);
      vLine.setAttribute("y1", "0");
      vLine.setAttribute("x2", `${i * 10}%`);
      vLine.setAttribute("y2", "100%");
      vLine.setAttribute("stroke", "#C8BFAE");
      vLine.setAttribute("stroke-width", "0.5");
      svg.appendChild(vLine);
    }

    // Calculate bounds
    const lats = properties.map((p) => p.coordinates.lat);
    const lngs = properties.map((p) => p.coordinates.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const latRange = maxLat - minLat || 0.1;
    const lngRange = maxLng - minLng || 0.1;

    const container = mapRef.current;

    // Plot pins
    properties.forEach((property) => {
      const x =
        ((property.coordinates.lng - minLng) / lngRange) * 80 + 10;
      const y =
        ((maxLat - property.coordinates.lat) / latRange) * 80 + 10;

      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.style.cursor = "pointer";
      g.setAttribute("transform", `translate(${x}%, ${y}%)`);

      const isSelected = property.id === selectedId;

      // Pin circle
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", isSelected ? "18" : "14");
      circle.setAttribute("fill", isSelected ? "#2C2C2A" : "#B8976A");
      circle.setAttribute("stroke", "#FDFAF7");
      circle.setAttribute("stroke-width", "2");

      // Price text
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      const priceShort = property.price >= 1000000
        ? `${(property.price / 1000000).toFixed(1)}M`
        : `${(property.price / 1000).toFixed(0)}K`;
      text.textContent = priceShort;
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.setAttribute("fill", "#FDFAF7");
      text.setAttribute("font-size", "9");
      text.setAttribute("font-weight", "600");
      text.setAttribute("font-family", "DM Sans, sans-serif");

      g.appendChild(circle);
      g.appendChild(text);
      svg.appendChild(g);

      g.addEventListener("click", () => {
        onSelect?.(property.id);
      });

      g.addEventListener("mouseenter", () => {
        circle.setAttribute("fill", "#9A7A52");
        circle.setAttribute("r", "18");
      });

      g.addEventListener("mouseleave", () => {
        circle.setAttribute("fill", isSelected ? "#2C2C2A" : "#B8976A");
        circle.setAttribute("r", isSelected ? "18" : "14");
      });
    });

    mapRef.current.appendChild(svg);
  }, [properties, selectedId, currency]);

  return (
    <div className="relative w-full h-full bg-[#F0EDE8] rounded-2xl overflow-hidden border border-sand/40">
      <div ref={mapRef} className="w-full h-full" />

      {/* Map attribution */}
      <div className="absolute bottom-3 right-3">
        <div className="bg-ivory/90 rounded-lg px-2 py-1 text-[10px] font-dm text-charcoal-light">
          Property Map · A W Hunter
        </div>
      </div>

      {/* Legend */}
      <div className="absolute top-3 left-3">
        <div className="bg-ivory/95 rounded-xl px-3 py-2 text-xs font-dm text-charcoal border border-sand/40 shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-3 h-3 rounded-full bg-gold" />
            <span className="text-charcoal-light">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-charcoal" />
            <span className="text-charcoal-light">Selected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
