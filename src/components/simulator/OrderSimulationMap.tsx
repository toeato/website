import React, { useEffect, useRef, useState } from "react";
import L from "leaflet";
import { SimulationScenario, OrderStage } from "../../data/orderSimulatorData";
import { WeatherCondition } from "./OrderLifecycleStepper3D";
import {
  Maximize2,
  Navigation2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Layers,
  Clock,
  CloudRain,
  Sun,
  CloudLightning,
  Timer,
} from "lucide-react";

interface OrderSimulationMapProps {
  scenario: SimulationScenario;
  stage: OrderStage;
  riderProgress: number; // 0 to 1 progress within active sub-leg
  weather?: WeatherCondition;
  onMarkerClick?: (type: "restaurant" | "customer" | "rider") => void;
}

// Helper to compute geographic heading (degrees) between two points
function calculateBearing(
  startLat: number,
  startLng: number,
  destLat: number,
  destLng: number,
): number {
  const startLatRad = (startLat * Math.PI) / 180;
  const startLngRad = (startLng * Math.PI) / 180;
  const destLatRad = (destLat * Math.PI) / 180;
  const destLngRad = (destLng * Math.PI) / 180;

  const y = Math.sin(destLngRad - startLngRad) * Math.cos(destLatRad);
  const x =
    Math.cos(startLatRad) * Math.sin(destLatRad) -
    Math.sin(startLatRad) *
      Math.cos(destLatRad) *
      Math.cos(destLngRad - startLngRad);
  const brng = (Math.atan2(y, x) * 180) / Math.PI;
  return (brng + 360) % 360;
}

// Calculate distance in kilometers using Haversine formula
function calculateGeoDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculatePathTotalKm(waypoints: [number, number][]): number {
  let sum = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    sum += calculateGeoDistanceKm(
      waypoints[i][0],
      waypoints[i][1],
      waypoints[i + 1][0],
      waypoints[i + 1][1],
    );
  }
  return sum;
}

// Interpolate along multi-segment waypoints based on progress 0..1
function getInterpolatedPosition(
  waypoints: [number, number][],
  progress: number,
): { lat: number; lng: number; bearing: number } {
  if (waypoints.length === 0) return { lat: 0, lng: 0, bearing: 0 };
  if (waypoints.length === 1 || progress <= 0) {
    const next = waypoints[1] || waypoints[0];
    const bearing = calculateBearing(
      waypoints[0][0],
      waypoints[0][1],
      next[0],
      next[1],
    );
    return { lat: waypoints[0][0], lng: waypoints[0][1], bearing };
  }
  if (progress >= 1) {
    const prev =
      waypoints[waypoints.length - 2] || waypoints[waypoints.length - 1];
    const last = waypoints[waypoints.length - 1];
    const bearing = calculateBearing(prev[0], prev[1], last[0], last[1]);
    return { lat: last[0], lng: last[1], bearing };
  }

  // Calculate cumulative distances
  const distances: number[] = [0];
  let totalDist = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const d = Math.hypot(
      waypoints[i + 1][0] - waypoints[i][0],
      waypoints[i + 1][1] - waypoints[i][1],
    );
    totalDist += d;
    distances.push(totalDist);
  }

  const targetDist = progress * totalDist;
  for (let i = 0; i < distances.length - 1; i++) {
    if (targetDist >= distances[i] && targetDist <= distances[i + 1]) {
      const segDist = distances[i + 1] - distances[i];
      const segT = segDist > 0 ? (targetDist - distances[i]) / segDist : 0;
      const lat =
        waypoints[i][0] + (waypoints[i + 1][0] - waypoints[i][0]) * segT;
      const lng =
        waypoints[i][1] + (waypoints[i + 1][1] - waypoints[i][1]) * segT;
      const bearing = calculateBearing(
        waypoints[i][0],
        waypoints[i][1],
        waypoints[i + 1][0],
        waypoints[i + 1][1],
      );
      return { lat, lng, bearing };
    }
  }

  const last = waypoints[waypoints.length - 1];
  return { lat: last[0], lng: last[1], bearing: 0 };
}

// Split multi-segment route into traversed and remaining arrays for dynamic polyline rendering
function getSplitRouteWaypoints(
  waypoints: [number, number][],
  progress: number,
): {
  traversed: [number, number][];
  remaining: [number, number][];
  currentCoord: [number, number];
  bearing: number;
} {
  if (!waypoints || waypoints.length === 0) {
    return { traversed: [], remaining: [], currentCoord: [0, 0], bearing: 0 };
  }
  if (waypoints.length === 1 || progress <= 0) {
    const first = waypoints[0];
    const next = waypoints[1] || first;
    const bearing = calculateBearing(first[0], first[1], next[0], next[1]);
    return {
      traversed: [first],
      remaining: waypoints,
      currentCoord: first,
      bearing,
    };
  }
  if (progress >= 1) {
    const last = waypoints[waypoints.length - 1];
    const prev = waypoints[waypoints.length - 2] || last;
    const bearing = calculateBearing(prev[0], prev[1], last[0], last[1]);
    return {
      traversed: waypoints,
      remaining: [last],
      currentCoord: last,
      bearing,
    };
  }

  // Calculate cumulative distances
  const distances: number[] = [0];
  let totalDist = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const d = Math.hypot(
      waypoints[i + 1][0] - waypoints[i][0],
      waypoints[i + 1][1] - waypoints[i][1],
    );
    totalDist += d;
    distances.push(totalDist);
  }

  const targetDist = progress * totalDist;
  for (let i = 0; i < distances.length - 1; i++) {
    if (targetDist >= distances[i] && targetDist <= distances[i + 1]) {
      const segDist = distances[i + 1] - distances[i];
      const segT = segDist > 0 ? (targetDist - distances[i]) / segDist : 0;
      const lat =
        waypoints[i][0] + (waypoints[i + 1][0] - waypoints[i][0]) * segT;
      const lng =
        waypoints[i][1] + (waypoints[i + 1][1] - waypoints[i][1]) * segT;
      const bearing = calculateBearing(
        waypoints[i][0],
        waypoints[i][1],
        waypoints[i + 1][0],
        waypoints[i + 1][1],
      );
      const curr: [number, number] = [lat, lng];
      const traversed: [number, number][] = [
        ...waypoints.slice(0, i + 1),
        curr,
      ];
      const remaining: [number, number][] = [curr, ...waypoints.slice(i + 1)];
      return { traversed, remaining, currentCoord: curr, bearing };
    }
  }

  const last = waypoints[waypoints.length - 1];
  return {
    traversed: waypoints,
    remaining: [last],
    currentCoord: last,
    bearing: 0,
  };
}

export const OrderSimulationMap: React.FC<OrderSimulationMapProps> = ({
  scenario,
  stage,
  riderProgress,
  weather = "clear",
  onMarkerClick,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const restaurantMarkerRef = useRef<L.Marker | null>(null);
  const customerMarkerRef = useRef<L.Marker | null>(null);
  const riderMarkerRef = useRef<L.Marker | null>(null);

  // Polyline Refs
  const routeToRestPolylineRef = useRef<L.Polyline | null>(null);
  const deliveryCorridorGlowRef = useRef<L.Polyline | null>(null);
  const deliveryCorridorBaseRef = useRef<L.Polyline | null>(null);
  const deliveryTraversedPolylineRef = useRef<L.Polyline | null>(null);
  const deliveryFlowPolylineRef = useRef<L.Polyline | null>(null);
  const deliveryCompletedPolylineRef = useRef<L.Polyline | null>(null);

  const prevStageRef = useRef<OrderStage>(stage);

  const [followRider, setFollowRider] = useState(false);
  const [currentTileLayer, setCurrentTileLayer] = useState<"streets" | "osm">(
    "streets",
  );
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  // Compute rider coordinates & bearing based on current stage and riderProgress
  const riderState = (() => {
    if (stage === "order" || stage === "confirm") {
      const first = scenario.rider.initialCoord;
      const next = scenario.restaurant.coord;
      return {
        lat: first.lat,
        lng: first.lng,
        bearing: calculateBearing(first.lat, first.lng, next.lat, next.lng),
      };
    }
    if (stage === "accept") {
      return getInterpolatedPosition(
        scenario.riderToRestaurantWaypoints,
        riderProgress,
      );
    }
    if (stage === "pick") {
      return getInterpolatedPosition(
        scenario.restaurantToCustomerWaypoints,
        riderProgress,
      );
    }
    // deliver
    const dest = scenario.customer.coord;
    const prev = scenario.restaurantToCustomerWaypoints[
      scenario.restaurantToCustomerWaypoints.length - 2
    ] || [scenario.restaurant.coord.lat, scenario.restaurant.coord.lng];
    return {
      lat: dest.lat,
      lng: dest.lng,
      bearing: calculateBearing(prev[0], prev[1], dest.lat, dest.lng),
    };
  })();

  // Weather-adjusted speed and dynamic ETA
  const weatherSpeedMultiplier =
    weather === "rain" ? 0.65 : weather === "storm" ? 0.5 : 1.0;
  const baseSpeedKmH = 22; // urban dispatch pace
  const effectiveSpeedKmH = Math.max(
    8,
    Math.round(baseSpeedKmH * weatherSpeedMultiplier),
  );
  const weatherDelayMins = weather === "rain" ? 4 : weather === "storm" ? 8 : 0;

  // Real-time route metrics
  const totalDeliveryKm = calculatePathTotalKm(
    scenario.restaurantToCustomerWaypoints,
  );
  const remainingDistanceKm =
    stage === "pick"
      ? Math.max(0.04, totalDeliveryKm * (1 - riderProgress))
      : stage === "deliver"
        ? 0
        : totalDeliveryKm;

  // Dynamic ETA in minutes, updated in real time as the rider advances along the path
  const etaMins =
    stage === "deliver"
      ? 0
      : stage === "pick"
        ? Math.max(1, Math.ceil((remainingDistanceKm / effectiveSpeedKmH) * 60))
        : stage === "accept"
          ? Math.ceil((totalDeliveryKm / effectiveSpeedKmH) * 60) +
            3 +
            weatherDelayMins
          : Math.ceil((totalDeliveryKm / effectiveSpeedKmH) * 60) +
            12 +
            weatherDelayMins;

  // Target arrival time formatted
  const targetArrival = new Date(Date.now() + etaMins * 60000);
  const targetTimeStr = targetArrival.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const progressPercent =
    stage === "pick"
      ? Math.round(riderProgress * 100)
      : stage === "deliver"
        ? 100
        : 0;

  // Helper to build custom animated Leaflet DivIcon for courier with live floating ETA label
  const createRiderDivIcon = () => {
    const isOutForDelivery = stage === "pick";
    const isDelivered = stage === "deliver";

    return L.divIcon({
      className: "custom-leaflet-rider-marker",
      html: `
        <div class="relative cursor-pointer" id="leaflet-rider-node" style="transform: translate(-50%, -50%);">
          <!-- Dynamic Floating ETA Label Over Rider Marker -->
          ${
            isOutForDelivery
              ? `
              <div class="absolute -top-12 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-slate-950/95 text-white border ${
                weather !== "clear"
                  ? "border-amber-400 ring-2 ring-amber-400/30"
                  : "border-rose-500 ring-2 ring-rose-500/30"
              } rounded-full shadow-2xl text-[10px] font-mono whitespace-nowrap flex items-center gap-1.5 z-40 pointer-events-none">
                <span class="w-2 h-2 rounded-full ${
                  weather !== "clear"
                    ? "bg-amber-400 animate-ping"
                    : "bg-emerald-400 animate-ping"
                }"></span>
                <span class="font-bold ${weather !== "clear" ? "text-amber-300" : "text-rose-400"}">ETA: ${etaMins}m</span>
                <span class="text-slate-400">•</span>
                <span>${remainingDistanceKm.toFixed(2)}km</span>
                ${weather !== "clear" ? `<span class="text-amber-300 font-sans font-bold text-[9px] bg-amber-950/80 px-1 py-0.2 rounded border border-amber-500/40">🌧️ +${weather === "storm" ? "8m" : "4m"}</span>` : ""}
                <span class="text-slate-400 font-normal text-[9px]">(${targetTimeStr})</span>
              </div>
            `
              : isDelivered
                ? `
              <div class="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-emerald-700 text-white border border-emerald-400 rounded-full shadow-xl text-[10px] font-bold whitespace-nowrap flex items-center gap-1 z-40 pointer-events-none">
                <span class="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <span>Arrived at Doorstep!</span>
              </div>
            `
                : ""
          }

          <!-- Pulsing Aura Ring -->
          <div class="absolute -inset-3.5 ${
            isOutForDelivery
              ? "bg-rose-500/30 animate-ping"
              : isDelivered
                ? "bg-emerald-500/25 animate-pulse"
                : "bg-blue-500/25 animate-pulse"
          } rounded-full pointer-events-none"></div>

          <!-- Main Rider Orb -->
          <div class="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-xl border-2 ${
            isOutForDelivery
              ? "border-rose-400 ring-2 ring-rose-200/50"
              : isDelivered
                ? "border-emerald-400 ring-2 ring-emerald-200/50"
                : "border-blue-400"
          }">
            <div id="rider-bike-rotator" style="transform: rotate(${riderState.bearing}deg); transition: transform 0.2s linear;">
              <svg class="w-6 h-6 ${
                isOutForDelivery
                  ? "text-rose-400"
                  : isDelivered
                    ? "text-emerald-400"
                    : "text-emerald-400"
              }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="5.5" cy="17.5" r="3.5" />
                <circle cx="18.5" cy="17.5" r="3.5" />
                <path d="M15 6a1 1 0 100-2 1 1 0 000 2zm-3 11.5V14l-3-3 4-3 2 3h4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <!-- Weather Gear Badge on Rider Marker -->
          ${
            weather !== "clear"
              ? `
            <div class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] shadow border border-white">
              <span>🌧️</span>
            </div>
          `
              : ""
          }

          <!-- Bottom Rider Name Tag -->
          <div class="absolute top-12 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-900/90 text-white text-[10px] font-mono rounded-md shadow whitespace-nowrap flex items-center gap-1 border border-slate-700">
            <span class="w-1.5 h-1.5 rounded-full ${isOutForDelivery ? "bg-rose-400" : "bg-emerald-400"} animate-ping"></span>
            <span>${scenario.rider.name.split(" ")[0]}</span>
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });
  };

  // 1. Initialize Leaflet Map and Polylines
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const initialCenter: [number, number] = [
      scenario.restaurant.coord.lat,
      scenario.restaurant.coord.lng,
    ];

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: 14,
      zoomControl: false,
      attributionControl: false,
    });

    // High performance crisp CartoDB Voyager tiles (clear street labels for Nepal)
    const streetTiles = L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      {
        subdomains: "abcd",
        maxZoom: 19,
      },
    ).addTo(map);

    tileLayerRef.current = streetTiles;
    mapInstanceRef.current = map;

    // 1. Pickup Leg (Rider -> Restaurant)
    const toRestPoly = L.polyline(scenario.riderToRestaurantWaypoints, {
      color: "#94a3b8",
      weight: 3.5,
      opacity: 0.6,
      dashArray: "4, 8",
      lineCap: "round",
    }).addTo(map);

    // 2. Out For Delivery: Glowing background halo between restaurant and user marker
    const deliveryGlowPoly = L.polyline(
      scenario.restaurantToCustomerWaypoints,
      {
        color: "#fe3c5b",
        weight: 16,
        opacity: 0,
        className: "leaflet-polyline-glow",
        lineCap: "round",
        lineJoin: "round",
      },
    ).addTo(map);

    // 3. Out For Delivery: Base route corridor between restaurant and user marker
    const deliveryBasePoly = L.polyline(
      scenario.restaurantToCustomerWaypoints,
      {
        color: "#cbd5e1",
        weight: 3.5,
        opacity: 0.6,
        dashArray: "4, 8",
        lineCap: "round",
        lineJoin: "round",
      },
    ).addTo(map);

    // 4. Out For Delivery: Dynamic active traversed polyline (restaurant -> rider)
    const deliveryTraversedPoly = L.polyline([], {
      color: "#fe3c5b",
      weight: 6,
      opacity: 0,
      className: "leaflet-polyline-traversed",
      lineCap: "round",
      lineJoin: "round",
    }).addTo(map);

    // 5. Out For Delivery: Dynamic flowing animated line (rider -> user marker)
    const deliveryFlowPoly = L.polyline([], {
      color: "#fe3c5b",
      weight: 4.5,
      opacity: 0,
      className: "leaflet-polyline-flow",
      dashArray: "10, 14",
      lineCap: "round",
      lineJoin: "round",
    }).addTo(map);

    // 6. Out For Delivery: Finalized completed polyline (full emerald when delivered)
    const deliveryCompletedPoly = L.polyline([], {
      color: "#10b981",
      weight: 6,
      opacity: 0,
      className: "leaflet-polyline-emerald-glow",
      lineCap: "round",
      lineJoin: "round",
    }).addTo(map);

    // Add interactive popup descriptions to delivery polylines
    const popupContent = `
      <div style="font-family: sans-serif; min-width: 210px; padding: 4px;">
        <div style="font-size: 11px; font-weight: 800; color: #fe3c5b; text-transform: uppercase; margin-bottom: 4px; display: flex; align-items: center; gap: 4px;">
          <span>🚴 Active Delivery Path</span>
        </div>
        <div style="font-size: 13px; font-weight: 700; color: #0f172a;">
          ${scenario.restaurant.name}
        </div>
        <div style="font-size: 11px; color: #64748b; margin: 2px 0;">
          ➔ ${scenario.customer.name} (${scenario.customer.address})
        </div>
        <div style="font-size: 11px; font-weight: 600; color: #059669; margin-top: 6px; padding: 3px 8px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 6px; display: inline-block;">
          Status: Out for Delivery (Live Telemetry)
        </div>
      </div>
    `;
    deliveryBasePoly.bindPopup(popupContent);
    deliveryTraversedPoly.bindPopup(popupContent);
    deliveryFlowPoly.bindPopup(popupContent);
    deliveryCompletedPoly.bindPopup(popupContent);

    routeToRestPolylineRef.current = toRestPoly;
    deliveryCorridorGlowRef.current = deliveryGlowPoly;
    deliveryCorridorBaseRef.current = deliveryBasePoly;
    deliveryTraversedPolylineRef.current = deliveryTraversedPoly;
    deliveryFlowPolylineRef.current = deliveryFlowPoly;
    deliveryCompletedPolylineRef.current = deliveryCompletedPoly;

    // Create custom DivIcons
    const restaurantIcon = L.divIcon({
      className: "custom-leaflet-restaurant-marker",
      html: `
        <div class="relative group cursor-pointer" style="transform: translate(-50%, -100%);">
          <div class="absolute -inset-2 bg-amber-500/20 rounded-full animate-ping pointer-events-none"></div>
          <div class="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-amber-300 rounded-full shadow-md text-[11px] font-bold text-slate-800 whitespace-nowrap mb-1">
            <span class="w-2 h-2 rounded-full bg-amber-500"></span>
            <span>${scenario.restaurant.name.split(" ")[0]} Kitchen</span>
          </div>
          <div class="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg border-2 border-white mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
        </div>
      `,
      iconSize: [40, 60],
      iconAnchor: [20, 60],
    });

    const customerIcon = L.divIcon({
      className: "custom-leaflet-customer-marker",
      html: `
        <div class="relative group cursor-pointer" style="transform: translate(-50%, -100%);">
          <div class="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-rose-300 rounded-full shadow-md text-[11px] font-bold text-slate-800 whitespace-nowrap mb-1">
            <span class="w-2 h-2 rounded-full bg-[#fe3c5b]"></span>
            <span>Delivery Doorstep</span>
          </div>
          <div class="w-10 h-10 rounded-2xl bg-[#fe3c5b] text-white flex items-center justify-center shadow-lg border-2 border-white mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </div>
      `,
      iconSize: [40, 60],
      iconAnchor: [20, 60],
    });

    const riderIcon = createRiderDivIcon();

    // Add Markers to Map
    const restMarker = L.marker(
      [scenario.restaurant.coord.lat, scenario.restaurant.coord.lng],
      {
        icon: restaurantIcon,
      },
    ).addTo(map);

    const custMarker = L.marker(
      [scenario.customer.coord.lat, scenario.customer.coord.lng],
      {
        icon: customerIcon,
      },
    ).addTo(map);

    const riderMarker = L.marker([riderState.lat, riderState.lng], {
      icon: riderIcon,
      zIndexOffset: 1000,
    }).addTo(map);

    restMarker.on("click", () => onMarkerClick?.("restaurant"));
    custMarker.on("click", () => onMarkerClick?.("customer"));
    riderMarker.on("click", () => onMarkerClick?.("rider"));

    restaurantMarkerRef.current = restMarker;
    customerMarkerRef.current = custMarker;
    riderMarkerRef.current = riderMarker;

    // Fit map bounds to show restaurant, customer, and rider
    const allCoords: [number, number][] = [
      [scenario.restaurant.coord.lat, scenario.restaurant.coord.lng],
      [scenario.customer.coord.lat, scenario.customer.coord.lng],
      [scenario.rider.initialCoord.lat, scenario.rider.initialCoord.lng],
    ];
    map.fitBounds(L.latLngBounds(allCoords), { padding: [60, 60] });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [scenario.id]);

  // 2. Dynamic Polyline Path Update when Order reaches 'Out for Delivery' (or progresses)
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Update Pickup Leg (Rider -> Restaurant)
    if (routeToRestPolylineRef.current) {
      if (stage === "accept") {
        routeToRestPolylineRef.current.setStyle({
          color: "#2563eb",
          weight: 5,
          opacity: 0.9,
          dashArray: "6, 8",
        });
      } else if (stage === "pick" || stage === "deliver") {
        routeToRestPolylineRef.current.setStyle({
          color: "#94a3b8",
          weight: 2.5,
          opacity: 0.25,
          dashArray: "4, 4",
        });
      } else {
        routeToRestPolylineRef.current.setStyle({
          color: "#94a3b8",
          weight: 3.5,
          opacity: 0.55,
          dashArray: "4, 8",
        });
      }
    }

    // Update Delivery Corridor Polylines (Restaurant -> Customer)
    if (
      deliveryCorridorGlowRef.current &&
      deliveryCorridorBaseRef.current &&
      deliveryTraversedPolylineRef.current &&
      deliveryFlowPolylineRef.current &&
      deliveryCompletedPolylineRef.current
    ) {
      if (stage === "pick") {
        // Order has reached 'Out for Delivery'!
        const { traversed, remaining } = getSplitRouteWaypoints(
          scenario.restaurantToCustomerWaypoints,
          riderProgress,
        );

        // Glowing backdrop aura connecting restaurant and customer
        deliveryCorridorGlowRef.current.setStyle({
          opacity: 0.28,
          color: "#fe3c5b",
          weight: 16,
        });

        // Planned corridor line
        deliveryCorridorBaseRef.current.setStyle({
          opacity: 0.45,
          color: "#fda4af",
          weight: 4,
          dashArray: "6, 8",
        });

        // Dynamic traversed polyline from restaurant marker to active courier position
        deliveryTraversedPolylineRef.current.setLatLngs(traversed);
        deliveryTraversedPolylineRef.current.setStyle({
          opacity: 0.95,
          color: "#fe3c5b",
          weight: 6,
        });

        // Dynamic flowing dash polyline from active courier position to customer doorstep
        deliveryFlowPolylineRef.current.setLatLngs(remaining);
        deliveryFlowPolylineRef.current.setStyle({
          opacity: 0.9,
          color: "#fe3c5b",
          weight: 4.5,
        });

        // Reset completed overlay while in transit
        deliveryCompletedPolylineRef.current.setLatLngs([]);
      } else if (stage === "deliver") {
        // Delivered at customer doorstep: full solid celebratory emerald polyline
        deliveryCorridorGlowRef.current.setStyle({
          opacity: 0.35,
          color: "#10b981",
          weight: 16,
        });
        deliveryCorridorBaseRef.current.setStyle({ opacity: 0 });
        deliveryTraversedPolylineRef.current.setLatLngs([]);
        deliveryFlowPolylineRef.current.setLatLngs([]);
        deliveryCompletedPolylineRef.current.setLatLngs(
          scenario.restaurantToCustomerWaypoints,
        );
        deliveryCompletedPolylineRef.current.setStyle({
          opacity: 1,
          color: "#10b981",
          weight: 6,
        });
      } else {
        // Pre-dispatch stages: subtle inactive guide line
        deliveryCorridorGlowRef.current.setStyle({ opacity: 0 });
        deliveryCorridorBaseRef.current.setStyle({
          opacity: 0.45,
          color: "#cbd5e1",
          weight: 3.5,
          dashArray: "4, 8",
        });
        deliveryTraversedPolylineRef.current.setLatLngs([]);
        deliveryFlowPolylineRef.current.setLatLngs([]);
        deliveryCompletedPolylineRef.current.setLatLngs([]);
      }
    }
  }, [stage, riderProgress, scenario.restaurantToCustomerWaypoints]);

  // 3. Smooth Camera Refocus when transitioning into 'Out for Delivery'
  useEffect(() => {
    if (
      stage === "pick" &&
      prevStageRef.current !== "pick" &&
      mapInstanceRef.current
    ) {
      // Smoothly zoom and frame the active delivery route between restaurant and customer
      const bounds = L.latLngBounds(scenario.restaurantToCustomerWaypoints);
      mapInstanceRef.current.fitBounds(bounds, {
        padding: [60, 60],
        animate: true,
        duration: 0.8,
      });
    }
    prevStageRef.current = stage;
  }, [stage, scenario.restaurantToCustomerWaypoints]);

  // 4. Update Customer Marker Geofence when in 'Out for Delivery'
  useEffect(() => {
    if (!customerMarkerRef.current) return;

    const isOutForDelivery = stage === "pick";
    const isDelivered = stage === "deliver";

    const customerIcon = L.divIcon({
      className: "custom-leaflet-customer-marker",
      html: `
        <div class="relative group cursor-pointer" style="transform: translate(-50%, -100%);">
          ${
            isOutForDelivery
              ? '<div class="absolute -inset-3 bg-rose-500/35 rounded-full animate-ping pointer-events-none"></div>'
              : isDelivered
                ? '<div class="absolute -inset-2 bg-emerald-500/30 rounded-full animate-pulse pointer-events-none"></div>'
                : ""
          }
          <div class="flex items-center gap-1.5 px-2.5 py-1 bg-white border ${
            isOutForDelivery
              ? "border-rose-400 ring-2 ring-rose-200"
              : isDelivered
                ? "border-emerald-400 ring-2 ring-emerald-200"
                : "border-slate-300"
          } rounded-full shadow-md text-[11px] font-bold text-slate-800 whitespace-nowrap mb-1">
            <span class="w-2 h-2 rounded-full ${
              isOutForDelivery
                ? "bg-[#fe3c5b] animate-ping"
                : isDelivered
                  ? "bg-emerald-500"
                  : "bg-slate-400"
            }"></span>
            <span>${
              isOutForDelivery
                ? "Target Doorstep • Out for Delivery"
                : isDelivered
                  ? "Order Delivered!"
                  : "Delivery Doorstep"
            }</span>
          </div>
          <div class="w-10 h-10 rounded-2xl ${
            isOutForDelivery
              ? "bg-[#fe3c5b] shadow-rose-500/40"
              : isDelivered
                ? "bg-emerald-600 shadow-emerald-500/40"
                : "bg-slate-800"
          } text-white flex items-center justify-center shadow-lg border-2 border-white mx-auto transition-colors duration-300">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </div>
      `,
      iconSize: [44, 64],
      iconAnchor: [22, 64],
    });

    customerMarkerRef.current.setIcon(customerIcon);
  }, [stage]);

  // 5. Update Restaurant Marker Icon when Dispatched
  useEffect(() => {
    if (!restaurantMarkerRef.current) return;

    const isOutForDelivery = stage === "pick" || stage === "deliver";

    const restaurantIcon = L.divIcon({
      className: "custom-leaflet-restaurant-marker",
      html: `
        <div class="relative group cursor-pointer" style="transform: translate(-50%, -100%);">
          ${
            stage === "confirm"
              ? '<div class="absolute -inset-2 bg-amber-500/25 rounded-full animate-ping pointer-events-none"></div>'
              : ""
          }
          <div class="flex items-center gap-1.5 px-2.5 py-1 bg-white border border-amber-300 rounded-full shadow-md text-[11px] font-bold text-slate-800 whitespace-nowrap mb-1">
            <span class="w-2 h-2 rounded-full ${isOutForDelivery ? "bg-emerald-500" : "bg-amber-500"}"></span>
            <span>${scenario.restaurant.name.split(" ")[0]} ${isOutForDelivery ? "(Dispatched)" : "Kitchen"}</span>
          </div>
          <div class="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg border-2 border-white mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
        </div>
      `,
      iconSize: [40, 60],
      iconAnchor: [20, 60],
    });

    restaurantMarkerRef.current.setIcon(restaurantIcon);
  }, [stage, scenario.restaurant.name]);

  // 6. Update Rider Marker Position, Heading & Dynamic Floating ETA Label on the map
  useEffect(() => {
    if (!riderMarkerRef.current || !mapInstanceRef.current) return;

    riderMarkerRef.current.setLatLng([riderState.lat, riderState.lng]);
    riderMarkerRef.current.setIcon(createRiderDivIcon());

    // Update bike SVG rotation inside marker element
    const bikeRotator = document.getElementById("rider-bike-rotator");
    if (bikeRotator) {
      bikeRotator.style.transform = `rotate(${riderState.bearing}deg)`;
    }

    if (followRider) {
      mapInstanceRef.current.panTo([riderState.lat, riderState.lng], {
        animate: true,
        duration: 0.4,
      });
    }
  }, [
    riderState.lat,
    riderState.lng,
    riderState.bearing,
    stage,
    riderProgress,
    weather,
    etaMins,
    remainingDistanceKm,
    targetTimeStr,
    followRider,
  ]);

  // Helper actions
  const handleResetBounds = () => {
    if (!mapInstanceRef.current) return;
    const allCoords: [number, number][] = [
      [scenario.restaurant.coord.lat, scenario.restaurant.coord.lng],
      [scenario.customer.coord.lat, scenario.customer.coord.lng],
      [scenario.rider.initialCoord.lat, scenario.rider.initialCoord.lng],
    ];
    mapInstanceRef.current.fitBounds(L.latLngBounds(allCoords), {
      padding: [50, 50],
      animate: true,
    });
  };

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();

  const handleToggleLayer = () => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    mapInstanceRef.current.removeLayer(tileLayerRef.current);

    if (currentTileLayer === "streets") {
      const osmTiles = L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          maxZoom: 19,
        },
      ).addTo(mapInstanceRef.current);
      tileLayerRef.current = osmTiles;
      setCurrentTileLayer("osm");
    } else {
      const voyagerTiles = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          subdomains: "abcd",
          maxZoom: 19,
        },
      ).addTo(mapInstanceRef.current);
      tileLayerRef.current = voyagerTiles;
      setCurrentTileLayer("streets");
    }
  };

  return (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg bg-slate-100">
      {/* Real Leaflet Map Container */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Atmospheric Weather Overlay Layers */}
      {weather === "rain" && (
        <div className="absolute inset-0 simulation-rain-layer z-[2] pointer-events-none" />
      )}
      {weather === "storm" && (
        <div className="absolute inset-0 simulation-storm-layer z-[2] pointer-events-none" />
      )}

      {/* Floating Map HUD Top Bar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
          <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2 text-xs font-semibold text-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Leaflet GIS Engine</span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
              27.01°N, 84.88°E
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/90 backdrop-blur-md text-white rounded-xl shadow-sm text-xs font-medium">
            <Navigation2 className="w-3.5 h-3.5 text-blue-400 rotate-45" />
            <span>Active Leg:</span>
            <span className="font-bold text-emerald-400">
              {stage === "order" || stage === "confirm"
                ? "Standby / Kitchen Prep"
                : stage === "accept"
                  ? "Rider → Kitchen"
                  : stage === "pick"
                    ? "Kitchen → Customer"
                    : "Delivered at Doorstep"}
            </span>
          </div>

          {/* Weather Status Badge on Map HUD */}
          <div
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 backdrop-blur-md rounded-xl shadow-sm text-xs font-semibold border ${
              weather === "clear"
                ? "bg-amber-500/15 text-amber-900 border-amber-300/80 bg-white/95"
                : weather === "rain"
                  ? "bg-blue-600/90 text-white border-blue-400 animate-pulse"
                  : "bg-purple-700/90 text-white border-purple-400 animate-pulse"
            }`}
          >
            {weather === "clear" ? (
              <Sun className="w-3.5 h-3.5 text-amber-600" />
            ) : weather === "rain" ? (
              <CloudRain className="w-3.5 h-3.5 text-blue-200" />
            ) : (
              <CloudLightning className="w-3.5 h-3.5 text-purple-200" />
            )}
            <span>
              {weather === "clear"
                ? "Dry Roads • 100% Speed"
                : weather === "rain"
                  ? "Monsoon Rain • -35% Speed"
                  : "Severe Storm • -50% Speed"}
            </span>
          </div>
        </div>

        {/* Dynamic Estimated Arrival Time (ETA) Telemetry Display */}
        {stage === "pick" && (
          <div className="pointer-events-auto flex flex-col sm:flex-row items-start sm:items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-950/95 backdrop-blur-md text-white shadow-2xl border border-rose-500/60 ring-2 ring-rose-500/20 text-xs font-bold">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-rose-500 to-[#fe3c5b] flex items-center justify-center shadow-md shadow-rose-500/30">
                <Timer className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-rose-300 uppercase tracking-wider font-mono">
                  Dynamic Doorstep ETA
                </span>
                <span className="font-bold text-sm text-white font-mono flex items-center gap-1.5">
                  <span>~{etaMins} MINS</span>
                  <span className="text-[11px] font-normal text-slate-300">
                    ({targetTimeStr})
                  </span>
                </span>
              </div>
            </div>

            <div className="hidden sm:block w-px h-6 bg-slate-700" />

            <div className="flex items-center gap-2 text-[11px] text-slate-300 font-mono">
              <span className="bg-rose-950/80 text-rose-300 px-2 py-0.5 rounded border border-rose-800/60 font-bold">
                {remainingDistanceKm.toFixed(2)} km left
              </span>
              <span>{effectiveSpeedKmH} km/h</span>
              {weather !== "clear" && (
                <span className="text-amber-300 font-semibold bg-amber-950/70 px-1.5 py-0.5 rounded border border-amber-500/40 text-[10px]">
                  +{weatherDelayMins}m rain delay
                </span>
              )}
            </div>
          </div>
        )}

        {stage === "deliver" && (
          <div className="pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-emerald-600 text-white shadow-xl text-xs font-bold border border-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
            <span>ORDER DELIVERED TO DOORSTEP</span>
            <span className="text-[11px] font-normal text-emerald-100 font-mono">
              (ETA 0m • Handover Confirmed)
            </span>
          </div>
        )}

        {stage === "accept" && (
          <div className="pointer-events-auto hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white shadow-lg text-xs font-semibold border border-blue-400">
            <Navigation2 className="w-3.5 h-3.5 rotate-45" />
            <span>Courier Dispatch en route to Kitchen (~3 mins)</span>
            <span className="font-mono text-[11px] bg-blue-800 px-1.5 py-0.5 rounded">
              Doorstep ETA: ~{etaMins}m
            </span>
          </div>
        )}

        {(stage === "order" || stage === "confirm") && (
          <div className="pointer-events-auto hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 text-white shadow-lg text-xs font-semibold border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Kitchen Preparing Order</span>
            <span className="font-mono text-[11px] text-slate-400">
              Total Delivery ETA: ~{etaMins}m
            </span>
          </div>
        )}
      </div>

      {/* Floating Map Controls Bottom Right */}
      <div className="absolute bottom-3 right-3 z-10 flex flex-col gap-1.5">
        <button
          onClick={handleZoomIn}
          title="Zoom In"
          className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-slate-700 shadow-sm border border-slate-200 flex items-center justify-center transition-transform active:scale-95 text-xs font-bold"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          title="Zoom Out"
          className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-slate-700 shadow-sm border border-slate-200 flex items-center justify-center transition-transform active:scale-95 text-xs font-bold"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetBounds}
          title="Center All Markers"
          className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-slate-700 shadow-sm border border-slate-200 flex items-center justify-center transition-transform active:scale-95"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => setFollowRider((prev) => !prev)}
          title={followRider ? "Disable Follow Rider" : "Enable Follow Rider"}
          className={`w-8 h-8 rounded-lg shadow-sm border flex items-center justify-center transition-all active:scale-95 ${
            followRider
              ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300"
              : "bg-white/95 hover:bg-white text-slate-700 border-slate-200"
          }`}
        >
          <RefreshCw
            className={`w-4 h-4 ${followRider ? "animate-spin" : ""}`}
          />
        </button>
        <button
          onClick={handleToggleLayer}
          title={`Switch tile style (Current: ${currentTileLayer})`}
          className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white text-slate-700 shadow-sm border border-slate-200 flex items-center justify-center transition-transform active:scale-95"
        >
          <Layers className="w-4 h-4" />
        </button>
      </div>

      {/* Map Legend Overlay Bottom Left */}
      <div className="absolute bottom-3 left-3 z-10 hidden sm:flex flex-col gap-1 bg-white/95 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-200 shadow-sm text-[11px] text-slate-700">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="font-medium">Restaurant Kitchen</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fe3c5b]"></span>
            <span className="font-medium">Customer Doorstep</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span className="font-medium">Live Courier</span>
          </div>
        </div>

        {/* Dynamic Delivery Path Indicator Status */}
        {stage === "pick" && (
          <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-2 text-[10px] text-slate-600">
            <div className="flex items-center gap-1.5 font-bold text-rose-600">
              <span className="w-2 h-0.5 bg-[#fe3c5b] inline-block rounded"></span>
              <span>Dynamic Delivery Path ({progressPercent}% traversed)</span>
            </div>
            <span className="font-mono text-slate-400">
              Total: {totalDeliveryKm.toFixed(2)} km
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
