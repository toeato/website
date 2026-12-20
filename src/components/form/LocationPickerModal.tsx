import React, { useCallback, useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  Check,
  Loader2,
  MapPin,
  Navigation,
  Search,
  X,
} from "lucide-react";
import {
  GeocodeAddressResult,
  useLazyGetAddressByLatLngQuery,
  useLazySearchAddressQuery,
} from "../../store/api/locationApi";

const CITY_COORDINATES: Record<string, [number, number]> = {
  birgunj: [27.0136, 84.8773],
  kathmandu: [27.7172, 85.324],
  pokhara: [28.2096, 83.9856],
  lalitpur: [27.671, 85.32],
  bhaktapur: [27.671, 85.4298],
  biratnagar: [26.4525, 87.2718],
  bharatpur: [27.6833, 84.4333],
  dharan: [26.8124, 87.2834],
  kalaiya: [27.0322, 85.0044],
  hetauda: [27.4291, 85.0322],
  janakpur: [26.7288, 85.9263],
};

const createPinIcon = () =>
  L.divIcon({
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.35));cursor:grab;">
        <div style="width:34px;height:34px;background:linear-gradient(135deg,#fe3c5b,#e11d48);border:2.5px solid #ffffff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center;">
          <div style="transform:rotate(45deg);width:10px;height:10px;background:#ffffff;border-radius:9999px;"></div>
        </div>
      </div>
    `,
    className: "toeato-website-map-pin",
    iconSize: [34, 42],
    iconAnchor: [17, 42],
  });

export interface SelectedMapLocation {
  latitude: number;
  longitude: number;
  streetAddress: string;
}

interface LocationPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLatitude?: number;
  initialLongitude?: number;
  initialAddress?: string;
  city?: string;
  onConfirm: (location: SelectedMapLocation) => void;
}

export const LocationPickerModal: React.FC<LocationPickerModalProps> = ({
  isOpen,
  onClose,
  initialLatitude,
  initialLongitude,
  initialAddress = "",
  city = "Birgunj",
  onConfirm,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const searchTimerRef = useRef<number | null>(null);

  const cityKey = city.split("(")[0].trim().toLowerCase();
  const fallbackCenter = CITY_COORDINATES[cityKey] || [27.0136, 84.8773];

  const [lat, setLat] = useState<string>(
    initialLatitude != null ? String(initialLatitude) : String(fallbackCenter[0]),
  );
  const [lng, setLng] = useState<string>(
    initialLongitude != null ? String(initialLongitude) : String(fallbackCenter[1]),
  );
  const [streetAddress, setStreetAddress] = useState<string>(initialAddress);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<GeocodeAddressResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isResolving, setIsResolving] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  const [triggerReverseGeocode] = useLazyGetAddressByLatLngQuery();
  const [triggerSearch] = useLazySearchAddressQuery();

  const resolveCoordinates = useCallback(
    async (nextLat: number, nextLng: number, presetAddress?: string) => {
      const roundedLat = Number(nextLat.toFixed(6));
      const roundedLng = Number(nextLng.toFixed(6));
      setLat(String(roundedLat));
      setLng(String(roundedLng));

      if (presetAddress) {
        setStreetAddress(presetAddress);
        return;
      }

      setIsResolving(true);
      try {
        const res = await triggerReverseGeocode({
          latitude: roundedLat,
          longitude: roundedLng,
        }).unwrap();
        if (res?.address) {
          setStreetAddress(res.address);
        }
      } catch {
        // Keep manual streetAddress if reverse geocode is unavailable
      } finally {
        setIsResolving(false);
      }
    },
    [triggerReverseGeocode],
  );

  const placeMarker = useCallback(
    (nextLat: number, nextLng: number, pan = true) => {
      const map = mapRef.current;
      if (!map) return;

      if (markerRef.current) {
        markerRef.current.setLatLng([nextLat, nextLng]);
      } else {
        const marker = L.marker([nextLat, nextLng], {
          icon: createPinIcon(),
          draggable: true,
        }).addTo(map);

        marker.on("dragend", (e) => {
          const pos = (e.target as L.Marker).getLatLng();
          resolveCoordinates(pos.lat, pos.lng);
        });
        markerRef.current = marker;
      }

      if (pan) {
        map.setView([nextLat, nextLng], Math.max(map.getZoom(), 16));
      }
    },
    [resolveCoordinates],
  );

  useEffect(() => {
    if (!isOpen) return;
    const startLat =
      initialLatitude != null ? initialLatitude : fallbackCenter[0];
    const startLng =
      initialLongitude != null ? initialLongitude : fallbackCenter[1];
    setLat(String(startLat));
    setLng(String(startLng));
    setStreetAddress(initialAddress);
    setSearchQuery("");
    setSearchResults([]);

    const container = mapContainerRef.current;
    if (!container) return;

    delete (container as unknown as { _leaflet_id?: number })._leaflet_id;

    const map = L.map(container, {
      center: [startLat, startLng],
      zoom: initialLatitude != null ? 16 : 14,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
    }).addTo(map);

    L.control
      .attribution({ prefix: false, position: "bottomright" })
      .addAttribution("&copy; OpenStreetMap")
      .addTo(map);

    mapRef.current = map;

    const marker = L.marker([startLat, startLng], {
      icon: createPinIcon(),
      draggable: true,
    }).addTo(map);
    marker.on("dragend", (e) => {
      const pos = (e.target as L.Marker).getLatLng();
      resolveCoordinates(pos.lat, pos.lng);
    });
    markerRef.current = marker;

    map.on("click", (e: L.LeafletMouseEvent) => {
      placeMarker(e.latlng.lat, e.latlng.lng, false);
      resolveCoordinates(e.latlng.lat, e.latlng.lng);
    });

    const t1 = window.setTimeout(() => map.invalidateSize(), 120);
    const t2 = window.setTimeout(() => map.invalidateSize(), 350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    if (searchTimerRef.current) {
      window.clearTimeout(searchTimerRef.current);
    }
    if (!value.trim() || value.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    searchTimerRef.current = window.setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await triggerSearch(value.trim()).unwrap();
        setSearchResults(res || []);
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }, 350);
  };

  const handleSelectSuggestion = (item: GeocodeAddressResult) => {
    setSearchResults([]);
    setSearchQuery(item.address || item.name || "");
    if (item.latitude != null && item.longitude != null) {
      placeMarker(item.latitude, item.longitude, true);
      resolveCoordinates(item.latitude, item.longitude, item.address || item.name);
    } else if (item.address) {
      setStreetAddress(item.address);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        placeMarker(pos.coords.latitude, pos.coords.longitude, true);
        resolveCoordinates(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const handleConfirm = () => {
    const parsedLat = Number(lat);
    const parsedLng = Number(lng);
    if (!Number.isFinite(parsedLat) || !Number.isFinite(parsedLng)) return;
    onConfirm({
      latitude: Number(parsedLat.toFixed(6)),
      longitude: Number(parsedLng.toFixed(6)),
      streetAddress: streetAddress.trim(),
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Select Restaurant Location on Map"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#fe3c5b] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Select Restaurant Location
              </h3>
              <p className="text-xs text-slate-500">
                Click on the map or drag the pin to set exact coordinates.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close map dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4 overflow-y-auto">
          {/* Search + Locate */}
          <div className="relative flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Search landmark, street, or area..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20 focus:outline-hidden"
              />
              {isSearching && (
                <Loader2 className="w-4 h-4 animate-spin text-[#fe3c5b] absolute right-3 top-2.5" />
              )}

              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 z-[1000] rounded-xl border border-slate-200 bg-white shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100">
                  {searchResults.map((item, idx) => (
                    <button
                      key={`${item.address}-${idx}`}
                      type="button"
                      onClick={() => handleSelectSuggestion(item)}
                      className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-rose-50 hover:text-[#fe3c5b] transition-colors cursor-pointer"
                    >
                      {item.address || item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={isLocating}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isLocating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Navigation className="w-3.5 h-3.5 text-[#fe3c5b]" />
              )}
              <span>My Location</span>
            </button>
          </div>

          {/* Map */}
          <div className="relative h-64 sm:h-72 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <div ref={mapContainerRef} className="w-full h-full z-0" />
            {isResolving && (
              <div className="absolute bottom-3 left-3 z-[500] inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow">
                <Loader2 className="w-3 h-3 animate-spin text-[#fe3c5b]" />
                <span>Fetching street address...</span>
              </div>
            )}
          </div>

          {/* Lat, Lng, Street Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1 font-mono">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={lat}
                onChange={(e) => {
                  setLat(e.target.value);
                  const nLat = Number(e.target.value);
                  const nLng = Number(lng);
                  if (Number.isFinite(nLat) && Number.isFinite(nLng)) {
                    placeMarker(nLat, nLng, true);
                  }
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:border-[#fe3c5b] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1 font-mono">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={lng}
                onChange={(e) => {
                  setLng(e.target.value);
                  const nLat = Number(lat);
                  const nLng = Number(e.target.value);
                  if (Number.isFinite(nLat) && Number.isFinite(nLng)) {
                    placeMarker(nLat, nLng, true);
                  }
                }}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:border-[#fe3c5b] focus:outline-hidden"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1 font-mono">
                Street Address
              </label>
              <input
                type="text"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="Street address / landmark"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm text-slate-900 focus:border-[#fe3c5b] focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-5 py-3.5 border-t border-slate-100 bg-slate-50/70">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fe3c5b] hover:bg-[#e11d48] text-xs font-bold text-white shadow-xs transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Confirm Location</span>
          </button>
        </div>
      </div>
    </div>
  );
};
