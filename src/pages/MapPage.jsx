import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Layers, MapPin, RotateCcw } from 'lucide-react';
import AppLayout from '../components/AppLayout';
import MapComponent, { MARKER_STYLES } from '../components/MapComponent';
import { destinations } from '../data/destinations';
import { hospitals } from '../data/hospitals';
import { pharmacies } from '../data/pharmacies';
import { mapAdditionalPlaces } from '../data/mapServices';

const ALL_CATEGORIES = Object.keys(MARKER_STYLES);

const REGION_PRESETS = [
  { label: 'All West Bengal', center: [23.8, 88.1], zoom: 7 },
  { label: 'Kolkata', center: [22.554, 88.352], zoom: 13 },
  { label: 'Darjeeling', center: [27.041, 88.266], zoom: 13 },
  { label: 'Digha', center: [21.626, 87.508], zoom: 13 },
  { label: 'Sundarbans', center: [22.15, 88.81], zoom: 11 },
  { label: 'Hooghly', center: [22.915, 88.39], zoom: 13 },
];

export default function MapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const paramLat = parseFloat(searchParams.get('lat'));
  const paramLng = parseFloat(searchParams.get('lng'));
  const paramName = searchParams.get('name');

  const [enabledCategories, setEnabledCategories] = useState(ALL_CATEGORIES);
  const [mapView, setMapView] = useState(() =>
    !Number.isNaN(paramLat) && !Number.isNaN(paramLng)
      ? { center: [paramLat, paramLng], zoom: 14 }
      : { center: [23.8, 88.1], zoom: 7 }
  );
  const [focusedMarker, setFocusedMarker] = useState(() =>
    paramName && !Number.isNaN(paramLat) && !Number.isNaN(paramLng)
      ? { name: paramName, coordinates: [paramLat, paramLng] }
      : null
  );

  const allMarkers = useMemo(() => {
    const destMarkers = destinations.map((d) => ({
      id: d.id,
      name: d.name,
      category: 'Destinations',
      location: d.location,
      description: d.shortDescription,
      coordinates: d.coordinates,
      actionLabel: 'Explore Destination',
      route: `/destinations/${d.id}`,
    }));

    const hospMarkers = hospitals.map((h) => ({
      id: h.id,
      name: h.name,
      category: 'Hospitals',
      location: h.location,
      description: h.address,
      contact: h.contact,
      coordinates: h.coordinates,
      actionLabel: 'Open Healthcare Hub',
      route: '/healthcare?tab=hospitals',
    }));

    const pharmMarkers = pharmacies.map((p) => ({
      id: p.id,
      name: p.name,
      category: 'Pharmacies',
      location: p.location,
      description: p.operatingHours,
      contact: p.contact,
      coordinates: p.coordinates,
      actionLabel: 'Open Pharmacy Finder',
      route: '/healthcare?tab=pharmacies',
    }));

    const extraMarkers = mapAdditionalPlaces.map((item) => ({
      ...item,
      actionLabel: item.category === 'Local Services' ? 'View Assistance Info' : '',
      route: '/healthcare',
    }));

    return [...destMarkers, ...hospMarkers, ...pharmMarkers, ...extraMarkers];
  }, []);

  const visibleMarkers = useMemo(
    () => allMarkers.filter((m) => enabledCategories.includes(m.category)),
    [allMarkers, enabledCategories]
  );

  const toggleCategory = (cat) => {
    setEnabledCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handlePreset = (preset) => {
    setFocusedMarker(null);
    setMapView({ center: preset.center, zoom: preset.zoom });
    setSearchParams({});
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Header & Category Filters */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Leaflet & OpenStreetMap
              </span>
              <h1 className="font-heading font-bold text-2xl text-navy-900 mt-0.5">
                Interactive West Bengal Discovery & Safety Map
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Toggle layers to view tourist destinations, hotels, restaurants, hospitals, pharmacies, and local services.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setEnabledCategories(ALL_CATEGORIES);
                handlePreset(REGION_PRESETS[0]);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-navy-900"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Map</span>
            </button>
          </div>

          {/* Category Layer Toggles */}
          <div className="flex flex-wrap gap-2 mb-3">
            {ALL_CATEGORIES.map((cat) => {
              const style = MARKER_STYLES[cat];
              const active = enabledCategories.includes(cat);
              const count = allMarkers.filter((m) => m.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    active
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: style.color }}
                  />
                  <span>{cat}</span>
                  <span className="opacity-75">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Quick Jump Regions */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mr-1">
              Jump to:
            </span>
            {REGION_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePreset(preset)}
                className="px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-medium transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Map + Marker Directory */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 p-3 shadow-sm">
            <MapComponent
              markers={visibleMarkers}
              center={mapView.center}
              zoom={mapView.zoom}
              height="540px"
              focusMarker={focusedMarker}
              onMarkerAction={(marker) => {
                if (marker.route) navigate(marker.route);
              }}
            />
          </div>

          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-col max-h-[566px]">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h2 className="font-heading font-semibold text-sm text-navy-900">
                Visible Map Locations ({visibleMarkers.length})
              </h2>
              <span className="text-[11px] text-slate-400">Click to focus</span>
            </div>

            {visibleMarkers.length === 0 ? (
              <div className="text-center py-10 text-xs text-slate-500">
                All marker layers are currently hidden. Enable a category above to display markers.
              </div>
            ) : (
              <div className="space-y-2 overflow-y-auto pr-1 flex-1">
                {visibleMarkers.map((m) => {
                  const style = MARKER_STYLES[m.category] || MARKER_STYLES['Local Services'];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setFocusedMarker(m);
                        setMapView({ center: m.coordinates, zoom: 14 });
                      }}
                      className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-teal-300 hover:bg-teal-50/30 transition-colors flex items-start gap-3"
                    >
                      <span
                        className="w-6 h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: style.color }}
                      >
                        {style.symbol}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-navy-900 truncate">{m.name}</p>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>
                            {m.location} • {m.category}
                          </span>
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
