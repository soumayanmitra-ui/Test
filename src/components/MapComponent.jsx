import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export const MARKER_STYLES = {
  Destinations: { color: '#0d9488', label: 'Destination', symbol: '★' },
  Hotels: { color: '#2563eb', label: 'Hotel', symbol: 'H' },
  Restaurants: { color: '#f97316', label: 'Dining', symbol: 'R' },
  Hospitals: { color: '#dc2626', label: 'Hospital', symbol: '+' },
  Pharmacies: { color: '#059669', label: 'Pharmacy', symbol: 'Rx' },
  'Local Services': { color: '#0b1f3a', label: 'Service', symbol: 'i' },
};

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function MapComponent({
  markers = [],
  center = [23.5, 88.1],
  zoom = 7,
  height = '440px',
  focusMarker = null,
  onMarkerAction = null,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layerGroupRef = useRef(null);
  const actionRef = useRef(onMarkerAction);
  actionRef.current = onMarkerAction;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    markers.forEach((m) => {
      if (!m.coordinates || m.coordinates.length < 2) return;
      const style = MARKER_STYLES[m.category] || MARKER_STYLES['Local Services'];

      const icon = L.divIcon({
        className: '',
        html: `<div class="travelmate-marker-pin" style="width:32px;height:32px;background:${style.color};font-size:12px;">${style.symbol}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      });

      const marker = L.marker(m.coordinates, { icon });

      const popupNode = document.createElement('div');
      popupNode.className = 'p-3.5 text-slate-800 max-w-[250px]';
      popupNode.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:600;color:#fff;background:${style.color};">
            ${escapeHtml(style.label)}
          </span>
          <span style="font-size:11px;color:#64748b;">${escapeHtml(m.location || '')}</span>
        </div>
        <div style="font-family:Poppins,sans-serif;font-weight:600;font-size:13px;color:#0b1f3a;margin-bottom:4px;line-height:1.3;">
          ${escapeHtml(m.name)}
        </div>
        <p style="font-size:12px;color:#475569;margin:0 0 8px 0;line-height:1.4;">
          ${escapeHtml(m.description || '')}
        </p>
        ${
          m.contact
            ? `<div style="font-size:11px;color:#0f766e;font-weight:600;margin-bottom:8px;">${escapeHtml(m.contact)}</div>`
            : ''
        }
        ${
          m.actionLabel
            ? `<button type="button" data-marker-action="true" style="width:100%;padding:6px 10px;border-radius:8px;border:none;background:#0d9488;color:#fff;font-size:11px;font-weight:600;cursor:pointer;">${escapeHtml(m.actionLabel)}</button>`
            : ''
        }
      `;

      if (m.actionLabel) {
        const btn = popupNode.querySelector('[data-marker-action="true"]');
        if (btn) {
          btn.addEventListener('click', () => {
            if (actionRef.current) actionRef.current(m);
          });
        }
      }

      marker.bindPopup(popupNode);
      marker.addTo(group);

      if (focusMarker && focusMarker.name === m.name) {
        setTimeout(() => {
          marker.openPopup();
        }, 250);
      }
    });
  }, [markers, focusMarker]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (focusMarker && focusMarker.coordinates) {
      map.setView(focusMarker.coordinates, 14, { animate: true });
    } else {
      map.setView(center, zoom, { animate: true });
    }
  }, [center[0], center[1], zoom, focusMarker]);

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="w-full rounded-2xl border border-slate-200 overflow-hidden z-0 bg-slate-100"
    />
  );
}
