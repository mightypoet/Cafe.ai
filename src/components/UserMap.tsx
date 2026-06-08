import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 20px; height: 20px; border: 3px solid #111; border-radius: 50%; box-shadow: 4px 4px 0px #111;"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10]
  });
};

const userIcon = createCustomIcon('#3A86FF'); // Accent blue
const cafeIcon = createCustomIcon('#FFD23F'); // Secondary yellow
const restaurantIcon = createCustomIcon('#FF6B35'); // Primary orange

interface PlaceData {
  id: number;
  name: string;
  type: string;
  lat: number;
  lng: number;
}

export function UserMap() {
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [places, setPlaces] = useState<PlaceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchNearbyPlaces = async (lat: number, lng: number) => {
    try {
      const query = `
        [out:json];
        (
          node["amenity"="cafe"](around:2000,${lat},${lng});
          node["amenity"="restaurant"](around:2000,${lat},${lng});
          node["amenity"="fast_food"](around:2000,${lat},${lng});
        );
        out body;
      `;
      const response = await fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: "data=" + encodeURIComponent(query)
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch from Overpass API');
      }

      const data = await response.json();
      
      const fetchedPlaces = data.elements
        .filter((e: any) => e.tags && e.tags.name)
        .map((e: any) => ({
          id: e.id,
          name: e.tags.name,
          type: e.tags.amenity, // cafe, restaurant, fast_food
          lat: e.lat,
          lng: e.lon
        }));
        
      setPlaces(fetchedPlaces);
    } catch (err) {
      console.error("Overpass API Error:", err);
      setError("Failed to find nearby food. The map services might be busy.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setUserLocation({ lat, lng });
          fetchNearbyPlaces(lat, lng);
        },
        (err) => {
          console.error("Geolocation Error:", err);
          setError("Location access denied. Please enable location to find nearby cafes.");
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="bg-[#FFD23F] h-64 neo-border-thick rounded-2xl flex flex-col items-center justify-center font-black animate-pulse neo-shadow mb-6 p-4 text-center">
         <span className="text-xl uppercase tracking-tighter">Locating you and finding food...</span>
      </div>
    );
  }

  if (error || !userLocation) {
    return (
       <div className="bg-[#ef4444] text-white h-64 neo-border-thick rounded-2xl flex flex-col items-center justify-center p-6 text-center neo-shadow mb-6">
           <h3 className="text-2xl font-black mb-2 uppercase">Oops!</h3>
           <p className="font-bold">{error || "Something went wrong."}</p>
       </div>
    );
  }

  return (
    <div className="h-64 neo-border-thick rounded-2xl overflow-hidden neo-shadow mb-6 relative">
       <MapContainer 
          center={[userLocation.lat, userLocation.lng]} 
          zoom={14} 
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%', zIndex: 0 }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {/* User Location */}
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
             <Popup>
               <div className="font-black">You are here</div>
             </Popup>
          </Marker>

          {/* Nearby Places */}
          {places.map(place => (
            <Marker key={place.id} position={[place.lat, place.lng]} icon={place.type === 'cafe' ? cafeIcon : restaurantIcon}>
              <Popup>
                 <div className="font-black text-sm">{place.name}</div>
                 <div className="text-xs font-bold text-gray-500 uppercase">{place.type.replace('_', ' ')}</div>
              </Popup>
            </Marker>
          ))}
       </MapContainer>
       <div className="absolute top-2 left-2 bg-white neo-border px-2 py-1 text-xs font-black shadow-[2px_2px_0px_#111] z-10">
         📍 Near You
       </div>
    </div>
  );
}
