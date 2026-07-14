'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icons
const MarkerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Bangalore coordinates
const bangalore = { lat: 12.9716, lng: 77.5946 };

// Function to set map view when component loads
function SetMapView({ coords }: { coords: { lat: number; lng: number } }) {
  const map = useMap();
  useEffect(() => {
    map.setView([coords.lat, coords.lng], 13);
  }, [coords, map]);
  return null;
}

// Sample route coordinates
const routeCoordinates = [
  [12.9716, 77.5946], // Starting point
  [12.9796, 77.6010],
  [12.9850, 77.6073],
  [12.9899, 77.6132], // Destination
];

export default function Map() {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    // Clean up on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  // Add polyline when map is ready
  useEffect(() => {
    if (mapRef.current) {
      // Create a polyline for the route
      const polyline = L.polyline(routeCoordinates as L.LatLngExpression[], {
        color: '#FF7700',
        weight: 5,
        opacity: 0.7,
        dashArray: '10, 10',
        lineJoin: 'round'
      }).addTo(mapRef.current);
      
      // Fit the map to the polyline bounds
      mapRef.current.fitBounds(polyline.getBounds(), { padding: [50, 50] });
    }
  }, [mapRef.current]);

  return (
    <div className="map-container">
      <MapContainer
        center={[bangalore.lat, bangalore.lng]}
        zoom={13}
      style={{ height: '100%', width: '100%' }}
      ref={(mapContainer) => {
        if (mapContainer != null) {
          const mapInstance = mapContainer as unknown as L.Map;
          mapRef.current = mapInstance;
        }
      }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <SetMapView coords={bangalore} />
        
        {/* Starting Point Marker */}
        <Marker position={[routeCoordinates[0][0], routeCoordinates[0][1]]} icon={MarkerIcon}>
          <Popup>
            <div className="font-medium">Pickup Location</div>
            <div className="text-xs">Your current location</div>
          </Popup>
        </Marker>
        
        {/* Destination Marker */}
        <Marker 
          position={[
            routeCoordinates[routeCoordinates.length - 1][0], 
            routeCoordinates[routeCoordinates.length - 1][1]
          ]} 
          icon={MarkerIcon}
        >
          <Popup>
            <div className="font-medium">Destination</div>
            <div className="text-xs">Your destination</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}