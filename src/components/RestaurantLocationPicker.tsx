import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from 'leaflet';
import {
  Search,
  MapPin,
  Crosshair,
  Copy,
  Check,
  Maximize2,
  Minimize2,
  Navigation,
  Loader2,
  Layers,
  Sparkles,
  Compass,
  Building,
  RotateCcw,
} from 'lucide-react';

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface SelectedLocationData {
  address: string;
  lat: number;
  lng: number;
  city?: string;
  ward?: string;
  displayName?: string;
}

export interface RestaurantLocationPickerProps {
  initialAddress?: string;
  initialCity?: string;
  initialLat?: number | null;
  initialLng?: number | null;
  onLocationSelect: (data: SelectedLocationData) => void;
  apiEndpoint?: string; // Optional custom geocoding API endpoint
  className?: string;
}

// Curated popular Nepal delivery hubs and landmarks for instant zero-latency search & fallback
interface NepalLandmark {
  name: string;
  city: string;
  lat: number;
  lng: number;
  ward?: string;
  address: string;
}

const NEPAL_LANDMARKS: NepalLandmark[] = [
  // Birgunj (Primary Hub)
  {
    name: 'Ghantaghar (Clock Tower)',
    city: 'Birgunj',
    lat: 27.0135,
    lng: 84.8777,
    ward: '10',
    address: 'Main Road, Ghantaghar Chowk, Ward 10, Birgunj',
  },
  {
    name: 'Maisthan Temple Chowk',
    city: 'Birgunj',
    lat: 27.0092,
    lng: 84.8762,
    ward: '4',
    address: 'Maisthan Road, Ward 4, Birgunj',
  },
  {
    name: 'Adarshnagar Commercial Center',
    city: 'Birgunj',
    lat: 27.0168,
    lng: 84.8795,
    ward: '10',
    address: 'Adarshnagar, Ward 10, Birgunj',
  },
  {
    name: 'Alakhiya Sewa Road',
    city: 'Birgunj',
    lat: 27.0045,
    lng: 84.8732,
    ward: '2',
    address: 'Alakhiya Road, Ward 2, Birgunj',
  },
  {
    name: 'Dry Port Road / Sirsiya',
    city: 'Birgunj',
    lat: 27.0345,
    lng: 84.8622,
    ward: '22',
    address: 'Dry Port Bypass, Sirsiya, Birgunj',
  },
  // Kalaiya (Bara)
  {
    name: 'Kalaiya Bharat Chowk',
    city: 'Kalaiya',
    lat: 27.0261,
    lng: 85.0028,
    ward: '1',
    address: 'Bharat Chowk, Ward 1, Kalaiya, Bara',
  },
  {
    name: 'Siddheshwor Temple Road',
    city: 'Kalaiya',
    lat: 27.0285,
    lng: 85.0042,
    ward: '3',
    address: 'Hospital Road, Ward 3, Kalaiya, Bara',
  },
  // Kathmandu Valley
  {
    name: 'Thamel Tourist Hub',
    city: 'Kathmandu',
    lat: 27.7154,
    lng: 85.3123,
    ward: '26',
    address: 'Z-Street, Thamel, Ward 26, Kathmandu',
  },
  {
    name: 'New Road Commercial Hub',
    city: 'Kathmandu',
    lat: 27.7032,
    lng: 85.3134,
    ward: '22',
    address: 'New Road Gate, Ward 22, Kathmandu',
  },
  {
    name: 'Jhamsikhel Restaurant Street',
    city: 'Lalitpur',
    lat: 27.6766,
    lng: 85.3114,
    ward: '3',
    address: 'Jhamsikhel Marg, Ward 3, Lalitpur',
  },
  {
    name: 'Durbar Marg / Kingsway',
    city: 'Kathmandu',
    lat: 27.7088,
    lng: 85.3175,
    ward: '1',
    address: 'Durbar Marg, Ward 1, Kathmandu',
  },
  {
    name: 'Baneshwor Chowk',
    city: 'Kathmandu',
    lat: 27.6915,
    lng: 85.3422,
    ward: '10',
    address: 'New Baneshwor, Ward 10, Kathmandu',
  },
  // Pokhara
  {
    name: 'Lakeside Baidam',
    city: 'Pokhara',
    lat: 28.2096,
    lng: 83.9585,
    ward: '6',
    address: 'Lakeside Street 14, Ward 6, Pokhara',
  },
  {
    name: 'Mahendrapool Bazaar',
    city: 'Pokhara',
    lat: 28.2255,
    lng: 83.9877,
    ward: '9',
    address: 'Mahendrapool Chowk, Ward 9, Pokhara',
  },
  // Chitwan
  {
    name: 'Narayangarh Lions Chowk',
    city: 'Bharatpur',
    lat: 27.6934,
    lng: 84.4295,
    ward: '3',
    address: 'Lions Chowk, Narayangarh, Bharatpur, Chitwan',
  },
  // Janakpur
  {
    name: 'Janaki Mandir Chowk',
    city: 'Janakpur',
    lat: 26.7298,
    lng: 85.9242,
    ward: '4',
    address: 'Janaki Mandir Road, Ward 4, Janakpur',
  },
  // Hetauda
  {
    name: 'Hetauda Seema Chowk',
    city: 'Hetauda',
    lat: 27.4287,
    lng: 85.0322,
    ward: '4',
    address: 'Main Highway, Seema Chowk, Hetauda',
  },
];

// City Center Presets for quick zoom
const CITY_PRESETS = [
  { name: 'Birgunj', lat: 27.0135, lng: 84.8777, zoom: 14 },
  { name: 'Kalaiya', lat: 27.0261, lng: 85.0028, zoom: 14 },
  { name: 'Kathmandu', lat: 27.7172, lng: 85.324, zoom: 13 },
  { name: 'Pokhara', lat: 28.2096, lng: 83.9856, zoom: 13 },
  { name: 'Chitwan', lat: 27.6934, lng: 84.4295, zoom: 14 },
  { name: 'Janakpur', lat: 26.7298, lng: 85.9242, zoom: 14 },
  { name: 'Hetauda', lat: 27.4287, lng: 85.0322, zoom: 14 },
];

export const RestaurantLocationPicker: React.FC<RestaurantLocationPickerProps> = ({
  initialAddress = '',
  initialCity = 'Birgunj (Madhesh Province)',
  initialLat = 27.0135,
  initialLng = 84.8777,
  onLocationSelect,
  apiEndpoint,
  className = '',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // Active Location Coordinates State
  const [selectedCoords, setSelectedCoords] = useState<LocationCoordinates>({
    lat: initialLat || 27.0135,
    lng: initialLng || 84.8777,
  });

  const [formattedAddress, setFormattedAddress] = useState<string>(initialAddress);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [isLocatingUser, setIsLocatingUser] = useState(false);
  const [searchResults, setSearchResults] = useState<
    Array<{
      displayName: string;
      lat: number;
      lng: number;
      city?: string;
      ward?: string;
    }>
  >([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [showManualCoordInputs, setShowManualCoordInputs] = useState(false);
  const [manualLat, setManualLat] = useState<string>(String(initialLat || 27.0135));
  const [manualLng, setManualLng] = useState<string>(String(initialLng || 84.8777));
  const [lastTapNotice, setLastTapNotice] = useState<string | null>(null);

  // Helper to create branded restaurant marker icon with pulsing wave
  const createRestaurantMarkerIcon = (lat: number, lng: number) => {
    return L.divIcon({
      className: 'custom-restaurant-pin',
      html: `
        <div class="relative cursor-pointer group" style="transform: translate(-50%, -100%);">
          <!-- Outer Pulsing Radar Ring -->
          <div class="absolute -inset-2 bg-rose-500/25 rounded-full animate-ping pointer-events-none"></div>
          
          <!-- Marker Badge -->
          <div class="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#fe3c5b] to-rose-500 text-white shadow-xl shadow-rose-500/40 border-2 border-white transform transition-transform group-hover:scale-110">
            <!-- Restaurant Chef Hat / Storefront SVG -->
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/>
              <line x1="6" y1="17" x2="18" y2="17"/>
            </svg>

            <!-- Bottom Pointer Needle -->
            <div class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#fe3c5b] rotate-45 border-r border-b border-white"></div>
          </div>

          <!-- Pin Coordinates Floating Pill -->
          <div class="absolute top-12 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-900/90 text-white text-[10px] font-mono rounded-md shadow-md whitespace-nowrap flex items-center gap-1 border border-slate-700 pointer-events-none">
            <span class="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
            <span>${lat.toFixed(4)}, ${lng.toFixed(4)}</span>
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 44],
      popupAnchor: [0, -48],
    });
  };

  // Perform reverse geocoding on coordinates
  const reverseGeocode = useCallback(
    async (lat: number, lng: number) => {
      setIsReverseGeocoding(true);

      // Check offline landmark database first for high proximity matches
      let bestAddress = '';
      let detectedCity = '';
      let detectedWard = '';

      // Find closest landmark in Nepal within 500 meters
      for (const lm of NEPAL_LANDMARKS) {
        const dLat = Math.abs(lm.lat - lat);
        const dLng = Math.abs(lm.lng - lng);
        if (dLat < 0.005 && dLng < 0.005) {
          bestAddress = `${lm.name}, ${lm.address}`;
          detectedCity = lm.city;
          detectedWard = lm.ward || '';
          break;
        }
      }

      // Try user custom API endpoint or fallback to Nominatim reverse geocode
      try {
        const customUrl =
          apiEndpoint ||
          (typeof window !== 'undefined' &&
            ((window as unknown as { TOEATO_GEOCODE_API_URL?: string }).TOEATO_GEOCODE_API_URL ||
              import.meta.env.VITE_GEOCODE_API_URL));

        let queryUrl = '';
        if (customUrl) {
          queryUrl = `${customUrl}/reverse?lat=${lat}&lng=${lng}`;
        } else {
          queryUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2600);

        const response = await fetch(queryUrl, {
          signal: controller.signal,
          headers: {
            'Accept-Language': 'en,ne',
          },
        });
        clearTimeout(timeoutId);

        if (response.ok) {
          const data = await response.json();

          // If custom API returns standard format or Nominatim format
          if (data.display_name || data.address || data.formattedAddress) {
            const addr = data.address || {};
            const road = addr.road || addr.pedestrian || addr.street || '';
            const suburb = addr.suburb || addr.neighbourhood || addr.quarter || '';
            const city =
              addr.city || addr.town || addr.municipality || addr.village || data.city || '';
            const ward = addr.suburb?.match(/\d+/)?.[0] || '';

            const parts = [road, suburb, city].filter(Boolean);
            if (parts.length > 0) {
              bestAddress = parts.join(', ');
              if (city) detectedCity = city;
              if (ward) detectedWard = ward;
            } else if (data.display_name) {
              // Take the first 3 components of display_name
              const tokens = data.display_name.split(',').slice(0, 3).map((s: string) => s.trim());
              bestAddress = tokens.join(', ');
            }
          }
        }
      } catch {
        // Network timeout or offline - graceful fallback to nearest coords description
      }

      if (!bestAddress) {
        bestAddress = `Kitchen Location (GPS: ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E)`;
      }

      setFormattedAddress(bestAddress);
      setIsReverseGeocoding(false);
      setLastTapNotice(`GPS Pin: ${lat.toFixed(5)}, ${lng.toFixed(5)}`);

      // Notify parent form of selected coordinates and address
      onLocationSelect({
        address: bestAddress,
        lat,
        lng,
        city: detectedCity,
        ward: detectedWard,
        displayName: bestAddress,
      });

      // Update manual input fields
      setManualLat(lat.toFixed(6));
      setManualLng(lng.toFixed(6));

      // Show temporary tap feedback notice
      setTimeout(() => setLastTapNotice(null), 3000);
    },
    [apiEndpoint, onLocationSelect]
  );

  // Set location and center map
  const setPinLocation = useCallback(
    (lat: number, lng: number, zoomLevel?: number, skipReverse = false) => {
      setSelectedCoords({ lat, lng });

      if (markerRef.current && mapInstanceRef.current) {
        markerRef.current.setLatLng([lat, lng]);
        markerRef.current.setIcon(createRestaurantMarkerIcon(lat, lng));

        // Update popup
        markerRef.current.bindPopup(`
          <div class="p-2 space-y-1 text-xs">
            <div class="font-bold text-slate-900 flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-[#fe3c5b]"></span>
              <span>Restaurant Kitchen Location</span>
            </div>
            <div class="text-slate-600 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">
              ${lat.toFixed(6)}, ${lng.toFixed(6)}
            </div>
            <div class="text-[10px] text-emerald-700 font-semibold">
              ✓ Verified Dispatch Pin
            </div>
          </div>
        `);

        if (zoomLevel) {
          mapInstanceRef.current.flyTo([lat, lng], zoomLevel, { duration: 0.8 });
        } else {
          mapInstanceRef.current.panTo([lat, lng], { animate: true, duration: 0.5 });
        }
      }

      if (!skipReverse) {
        reverseGeocode(lat, lng);
      }
    },
    [reverseGeocode]
  );

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialCenter: [number, number] = [
      initialLat || 27.0135,
      initialLng || 84.8777,
    ];

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: 15,
      zoomControl: false,
      attributionControl: false,
    });

    // CartoDB Voyager Tile layer
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        subdomains: 'abcd',
        maxZoom: 19,
      }
    ).addTo(map);

    // Add marker
    const marker = L.marker(initialCenter, {
      icon: createRestaurantMarkerIcon(initialCenter[0], initialCenter[1]),
      draggable: true,
      autoPan: true,
    }).addTo(map);

    marker.bindPopup(`
      <div class="p-2 space-y-1 text-xs">
        <div class="font-bold text-slate-900 flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-[#fe3c5b]"></span>
          <span>Restaurant Kitchen Location</span>
        </div>
        <div class="text-slate-600 font-mono text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">
          ${initialCenter[0].toFixed(6)}, ${initialCenter[1].toFixed(6)}
        </div>
        <div class="text-[10px] text-slate-500">
          Tap or drag anywhere to adjust dispatch point
        </div>
      </div>
    `);

    // Handle marker drag end
    marker.on('dragend', (event) => {
      const position = event.target.getLatLng();
      setPinLocation(position.lat, position.lng);
    });

    // Handle map click/tap to reposition pin
    map.on('click', (event: L.LeafletMouseEvent) => {
      setPinLocation(event.latlng.lat, event.latlng.lng);
    });

    mapInstanceRef.current = map;
    markerRef.current = marker;

    // Trigger map invalidation to guarantee full container rendering
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      clearTimeout(timer);
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
  }, []);

  // Sync with initialLat / initialLng changes from parent
  useEffect(() => {
    if (
      initialLat &&
      initialLng &&
      (Math.abs(initialLat - selectedCoords.lat) > 0.0001 ||
        Math.abs(initialLng - selectedCoords.lng) > 0.0001)
    ) {
      setPinLocation(initialLat, initialLng, 15, true);
    }
  }, [initialLat, initialLng]);

  // Handle Search Input Submission & Autocomplete
  const handleSearch = async (queryText?: string) => {
    const query = (queryText !== undefined ? queryText : searchQuery).trim();
    if (!query) return;

    setIsSearching(true);
    setShowSearchResults(true);

    const matches: Array<{
      displayName: string;
      lat: number;
      lng: number;
      city?: string;
      ward?: string;
    }> = [];

    // 1. Direct coordinate format check: "27.0135, 84.8777"
    const coordPattern = /^([+-]?\d+(\.\d+)?)[,\s]+([+-]?\d+(\.\d+)?)$/;
    const coordMatch = query.match(coordPattern);
    if (coordMatch) {
      const parsedLat = parseFloat(coordMatch[1]);
      const parsedLng = parseFloat(coordMatch[3]);
      if (
        !isNaN(parsedLat) &&
        !isNaN(parsedLng) &&
        parsedLat >= -90 &&
        parsedLat <= 90 &&
        parsedLng >= -180 &&
        parsedLng <= 180
      ) {
        matches.push({
          displayName: `Exact GPS Coordinates: ${parsedLat.toFixed(5)}, ${parsedLng.toFixed(5)}`,
          lat: parsedLat,
          lng: parsedLng,
        });
      }
    }

    // 2. Search local Nepal Landmarks database (instant)
    const lowerQ = query.toLowerCase();
    const localMatches = NEPAL_LANDMARKS.filter(
      (lm) =>
        lm.name.toLowerCase().includes(lowerQ) ||
        lm.city.toLowerCase().includes(lowerQ) ||
        lm.address.toLowerCase().includes(lowerQ)
    );

    localMatches.forEach((lm) => {
      matches.push({
        displayName: `${lm.name}, ${lm.city} (${lm.address})`,
        lat: lm.lat,
        lng: lm.lng,
        city: lm.city,
        ward: lm.ward,
      });
    });

    // 3. Query OpenStreetMap Nominatim or user API endpoint
    try {
      const customUrl =
        apiEndpoint ||
        (typeof window !== 'undefined' &&
          ((window as unknown as { TOEATO_GEOCODE_API_URL?: string }).TOEATO_GEOCODE_API_URL ||
            import.meta.env.VITE_GEOCODE_API_URL));

      let fetchUrl = '';
      if (customUrl) {
        fetchUrl = `${customUrl}/search?q=${encodeURIComponent(query)}`;
      } else {
        fetchUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&countrycodes=np&limit=5&addressdetails=1`;
      }

      const res = await fetch(fetchUrl, {
        headers: { 'Accept-Language': 'en,ne' },
        signal: AbortSignal.timeout(2800),
      });

      if (res.ok) {
        const results = await res.json();
        if (Array.isArray(results)) {
          results.forEach((item: { display_name?: string; lat: string; lon: string; address?: { city?: string; town?: string } }) => {
            const lat = parseFloat(item.lat);
            const lng = parseFloat(item.lon);
            if (!isNaN(lat) && !isNaN(lng)) {
              // Avoid duplicates
              const exists = matches.some(
                (m) => Math.abs(m.lat - lat) < 0.001 && Math.abs(m.lng - lng) < 0.001
              );
              if (!exists) {
                matches.push({
                  displayName: item.display_name || `${query} (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
                  lat,
                  lng,
                  city: item.address?.city || item.address?.town,
                });
              }
            }
          });
        }
      }
    } catch {
      // Offline or rate-limited fallback
    }

    // Fallback if no match found: offer search near selected city
    if (matches.length === 0) {
      matches.push({
        displayName: `Search result near Birgunj/Nepal for "${query}"`,
        lat: selectedCoords.lat,
        lng: selectedCoords.lng,
      });
    }

    setSearchResults(matches);
    setIsSearching(false);
  };

  // Select Search Item
  const handleSelectSearchResult = (item: {
    displayName: string;
    lat: number;
    lng: number;
    city?: string;
    ward?: string;
  }) => {
    setPinLocation(item.lat, item.lng, 17);
    setShowSearchResults(false);
    setSearchQuery(item.displayName.split(',')[0]);
  };

  // "Use Current GPS Location" button handler
  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocatingUser(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocatingUser(false);
        const { latitude, longitude } = pos.coords;
        setPinLocation(latitude, longitude, 17);
      },
      () => {
        setIsLocatingUser(false);
        alert(
          'Could not retrieve GPS location. Please check browser permissions or select on map.'
        );
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Copy Coordinates to Clipboard
  const handleCopyCoords = () => {
    const coordString = `${selectedCoords.lat.toFixed(6)}, ${selectedCoords.lng.toFixed(6)}`;
    navigator.clipboard.writeText(coordString);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  // Apply Manual Coordinates
  const handleApplyManualCoords = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      alert('Please enter valid latitude (-90 to 90) and longitude (-180 to 180)');
      return;
    }
    setPinLocation(lat, lng, 16);
    setShowManualCoordInputs(false);
  };

  // Quick City preset click
  const handleCityPresetClick = (city: (typeof CITY_PRESETS)[0]) => {
    setPinLocation(city.lat, city.lng, city.zoom);
  };

  return (
    <div
      className={`rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col transition-all ${
        isFullscreen
          ? 'fixed inset-4 z-50 shadow-2xl bg-white flex flex-col h-[calc(100vh-2rem)]'
          : className
      }`}
      id="restaurant-location-picker-card"
    >
      {/* Top Header & Search Bar */}
      <div className="p-4 bg-slate-900 text-white flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#fe3c5b] flex items-center justify-center text-white shadow-md shadow-rose-500/30">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-300 font-mono">
                  GPS Dispatch Point
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                  Tap Map to Pin
                </span>
              </div>
              <h4 className="text-sm font-bold text-white leading-tight">
                Search & Tap Restaurant Location
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Locate GPS Button */}
            <button
              type="button"
              onClick={handleLocateMe}
              disabled={isLocatingUser}
              className="px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
              title="Locate my kitchen via device GPS"
              id="restaurant-locate-gps-btn"
            >
              {isLocatingUser ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-400" />
              ) : (
                <Crosshair className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span className="hidden sm:inline">Locate Me</span>
            </button>

            {/* Toggle Fullscreen */}
            <button
              type="button"
              onClick={() => {
                setIsFullscreen((prev) => !prev);
                setTimeout(() => {
                  mapInstanceRef.current?.invalidateSize();
                }, 100);
              }}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
              title={isFullscreen ? 'Exit full screen' : 'Expand map view'}
              id="restaurant-map-fullscreen-btn"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Live Search Input with Suggestions Dropdown */}
        <div className="relative">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.length >= 2) {
                  handleSearch(e.target.value);
                } else {
                  setShowSearchResults(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSearch();
                }
              }}
              placeholder="Search area, landmark, street, or paste coordinates (e.g., 'Ghantaghar' or '27.0135, 84.8777')..."
              className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-800/95 border border-slate-700 text-xs text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/40 focus:border-[#fe3c5b] transition-all"
              id="restaurant-location-search-input"
            />
            <div className="absolute right-2 flex items-center gap-1">
              {isSearching ? (
                <Loader2 className="w-4 h-4 animate-spin text-rose-400 mr-2" />
              ) : (
                <button
                  type="button"
                  onClick={() => handleSearch()}
                  className="px-2.5 py-1 rounded-lg bg-[#fe3c5b] hover:bg-rose-600 text-white text-[11px] font-bold shadow-xs transition-colors cursor-pointer"
                  id="restaurant-location-search-submit-btn"
                >
                  Search
                </button>
              )}
            </div>
          </div>

          {/* Autocomplete Search Dropdown */}
          {showSearchResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-60 overflow-y-auto divide-y divide-slate-800 animate-fadeIn">
              <div className="px-3 py-1.5 bg-slate-950 text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Matching Landmarks & Coordinates</span>
                <span>Click to drop pin</span>
              </div>
              {searchResults.map((result, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSearchResult(result)}
                  className="w-full text-left px-3.5 py-2.5 hover:bg-slate-800 transition-colors flex items-start gap-2.5 text-xs text-slate-200 cursor-pointer group"
                >
                  <MapPin className="w-4 h-4 text-[#fe3c5b] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate text-xs">
                      {result.displayName.split('(')[0]}
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono truncate">
                      Lat: {result.lat.toFixed(5)}, Lng: {result.lng.toFixed(5)}
                      {result.city ? ` • ${result.city}` : ''}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Quick City Presets Jump Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] font-medium no-scrollbar">
          <span className="text-slate-400 text-[10px] font-mono uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Compass className="w-3 h-3 text-rose-400" /> Jump to:
          </span>
          {CITY_PRESETS.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => handleCityPresetClick(c)}
              className="px-2.5 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 whitespace-nowrap transition-colors cursor-pointer text-[10px]"
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Leaflet Map Canvas */}
      <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] bg-slate-100">
        <div ref={mapContainerRef} className="w-full h-full min-h-[300px] sm:min-h-[360px] z-0" />

        {/* Dynamic Tap Notice Floating Overlay */}
        {lastTapNotice && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-slate-950/95 text-white text-xs font-mono font-bold shadow-xl border border-rose-500/60 z-10 flex items-center gap-2 animate-bounce pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
            <span>{lastTapNotice}</span>
          </div>
        )}

        {/* Reverse Geocoding Loading Indicator */}
        {isReverseGeocoding && (
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/90 text-white text-[11px] font-medium shadow-md border border-slate-700 z-10 flex items-center gap-1.5 pointer-events-none">
            <Loader2 className="w-3 h-3 animate-spin text-rose-400" />
            <span>Resolving street address...</span>
          </div>
        )}

        {/* Map Instructions Badge */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-xl shadow-md border border-slate-200/80 text-[11px] text-slate-700 z-10 flex items-center gap-1.5 pointer-events-none">
          <Navigation className="w-3.5 h-3.5 text-[#fe3c5b] rotate-45" />
          <span className="font-medium">Tap anywhere on the map or drag the pin</span>
        </div>

        {/* Zoom Controls HUD */}
        <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => mapInstanceRef.current?.zoomIn()}
            className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md shadow-md border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 font-bold hover:bg-slate-50 transition-colors cursor-pointer"
            title="Zoom In"
            id="restaurant-map-zoom-in-btn"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => mapInstanceRef.current?.zoomOut()}
            className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-md shadow-md border border-slate-200 flex items-center justify-center text-slate-700 hover:text-slate-900 font-bold hover:bg-slate-50 transition-colors cursor-pointer"
            title="Zoom Out"
            id="restaurant-map-zoom-out-btn"
          >
            −
          </button>
        </div>
      </div>

      {/* Selected Coordinates & Address Feedback Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 font-mono">
              Selected Dispatch Coordinates:
            </span>
            <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-slate-200 shadow-xs font-mono text-xs text-slate-900 font-bold">
              <span className="text-[#fe3c5b]">LAT:</span> {selectedCoords.lat.toFixed(6)}°
              <span className="text-slate-300">|</span>
              <span className="text-[#fe3c5b]">LNG:</span> {selectedCoords.lng.toFixed(6)}°
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Copy Coordinates Button */}
            <button
              type="button"
              onClick={handleCopyCoords}
              className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              title="Copy GPS coordinates to clipboard"
              id="restaurant-copy-coords-btn"
            >
              {copiedCoords ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span>Copy Cords</span>
                </>
              )}
            </button>

            {/* Fine-tune Manual Inputs Toggle */}
            <button
              type="button"
              onClick={() => setShowManualCoordInputs((prev) => !prev)}
              className="text-xs text-[#fe3c5b] font-bold hover:underline cursor-pointer"
              id="restaurant-manual-coords-toggle-btn"
            >
              {showManualCoordInputs ? 'Hide Manual Inputs' : 'Fine-Tune Coordinates'}
            </button>
          </div>
        </div>

        {/* Collapsible Manual Coordinates Fine-Tuning */}
        {showManualCoordInputs && (
          <div className="p-3 bg-white rounded-2xl border border-slate-200 space-y-2 animate-fadeIn">
            <p className="text-[11px] text-slate-500 font-medium">
              Manually type exact coordinates from Google Maps, GPS logger, or your existing API:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 font-mono mb-1">
                  Latitude
                </label>
                <input
                  type="text"
                  value={manualLat}
                  onChange={(e) => setManualLat(e.target.value)}
                  placeholder="e.g., 27.013540"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-mono text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-[#fe3c5b]"
                  id="restaurant-manual-lat-input"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 font-mono mb-1">
                  Longitude
                </label>
                <input
                  type="text"
                  value={manualLng}
                  onChange={(e) => setManualLng(e.target.value)}
                  placeholder="e.g., 84.877720"
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-mono text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-[#fe3c5b]"
                  id="restaurant-manual-lng-input"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleApplyManualCoords}
                  className="w-full px-3 py-1.5 rounded-lg bg-[#fe3c5b] hover:bg-rose-600 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
                  id="restaurant-apply-manual-coords-btn"
                >
                  Apply & Snap Pin
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Resolved Street Address Display */}
        <div className="flex items-start gap-2 text-xs bg-white p-2.5 rounded-2xl border border-slate-200">
          <Building className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold text-slate-800">Detected Address / Area: </span>
            <span className="text-slate-600">
              {formattedAddress || 'Tap anywhere on map to detect street address and landmarks.'}
            </span>
          </div>
          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 shrink-0">
            Auto-fills Form
          </span>
        </div>
      </div>
    </div>
  );
};
