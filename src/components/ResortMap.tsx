import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import type { Resort } from '../types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const defaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = defaultIcon;

interface ResortMapProps {
  resorts: Resort[];
}

export default function ResortMap({ resorts }: ResortMapProps) {
  return (
    <MapContainer
      center={[46.0, 7.0]}
      zoom={7}
      className="h-80 w-full rounded-2xl z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {resorts.map((resort) => (
        <Marker key={resort.id} position={[resort.lat, resort.lon]}>
          <Popup>
            <strong>{resort.name}</strong>
            <br />
            {resort.altitude}m
            <br />
            <Link to={`/resort/${resort.id}`} className="text-blue-600 underline">
              Voir la météo →
            </Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
