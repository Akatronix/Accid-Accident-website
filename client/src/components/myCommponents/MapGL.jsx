import React, { useEffect, useRef } from "react";
import Map, { Marker, NavigationControl } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapPin } from "lucide-react";

const SimpleMap = ({ lat, lng, zoom = 18 }) => {
  const mapRef = useRef();

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [lng, lat],
        duration: 2000,
        essential: true,
      });
    }
  }, [lat, lng]);

  return (
    <div className="w-full h-full relative rounded-xl border border-slate-700 shadow-[0_0_20px_rgba(0,0,0,0.5)] overflow-hidden">
      <Map
        ref={mapRef}
        initialViewState={{
          longitude: lng,
          latitude: lat,
          zoom: zoom,
        }}
        style={{ width: "100%", height: "100%" }}
        /* Using "Voyager" style: It's a "Street" design that is 
           much more colorful and readable than standard dark maps.
        */
        mapStyle="https://tiles.basemaps.cartocdn.com/gl/voyager-gl-style/style.json"
      >
        <NavigationControl position="top-right" />

        {/* Custom High-Visibility Marker */}
        {lat === 0 && lng === 0 ? null : (
          <Marker longitude={lng} latitude={lat} anchor="bottom">
            <div className="relative flex flex-col items-center">
              {/* Legend/Label above marker */}
              <div className="bg-white text-black text-[10px] font-bold px-2 py-1 rounded shadow-lg mb-1 uppercase border border-slate-300">
                Impact Site
              </div>

              <div className="relative flex items-center justify-center">
                {/* Outer Pulse */}
                <div className="absolute h-10 w-10 bg-red-500 rounded-full animate-ping opacity-75" />
                {/* Inner Solid Marker */}
                <div className="relative bg-red-600 p-2 rounded-full border-2 border-white shadow-xl">
                  <MapPin className="w-5 h-5 text-white" fill="white" />
                </div>
              </div>

              {/* Pointer Shadow */}
              <div className="w-1 h-2 bg-slate-800 opacity-20 blur-[1px]" />
            </div>
          </Marker>
        )}
      </Map>
    </div>
  );
};

export default SimpleMap;
