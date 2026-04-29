import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { Provider } from '../types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Remove IconDefault's _getIconUrl override, which prepends imagePath to the already-resolved
// Vite asset URL, producing an invalid path. The base Icon._getIconUrl returns options.iconUrl directly.
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface MapProps {
  providers: Provider[];
  center?: [number, number];
  zoom?: number;
}

export default function Map({
  providers,
  center = [59.3293, 18.0686], // Stockholm
  zoom = 6,
}: MapProps) {
  const markers = providers.filter((p) => p.latitude && p.longitude);

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="h-full w-full rounded-lg"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {markers.map((provider) => (
        <Marker
          key={provider.id}
          position={[parseFloat(provider.latitude!), parseFloat(provider.longitude!)]}
        >
          <Popup>
            <strong>{provider.name}</strong>
            {provider.categoryName && <br />}
            {provider.categoryName && <span>{provider.categoryName}</span>}
            {provider.address && <br />}
            {provider.address && <span>{provider.address}</span>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}