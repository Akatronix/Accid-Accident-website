import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  ArrowLeft,
  Activity,
  Clock,
  MapPin,
  AlertTriangle,
  Calendar,
  TrendingUp,
  Info,
  RefreshCw,
  AlertCircle,
  Pause,
  Play,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import SimpleMap from "./MapGL";
import { useNavigate, useParams } from "react-router-dom";
import { formatAccidentTime } from "@/constant/TimeFormatter";

const CarDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRealTimeActive, setIsRealTimeActive] = useState(true);
  const [lastUpdateTime, setLastUpdateTime] = useState(new Date());

  // Data states
  const [carInfo, setCarInfo] = useState({
    _id: "DEV-001",
    nickName: "Primary SUV",
    plateID: "LAG-882-XX",
    hardwareId: "RN-V3-102",
  });

  const [history, setHistory] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);

  // Refs for managing intervals
  const intervalRef = useRef(null);
  const isMountedRef = useRef(true);

  // Default coordinates for fallback (Lagos, Nigeria)
  const defaultCoords = { latitude: 0, longitude: 0 };

  // Helper function to validate and convert coordinates
  const validateCoordinates = (lat, lng) => {
    const latNum = parseFloat(lat);
    const lngNum = parseFloat(lng);

    // Check if both are valid numbers and within valid ranges
    if (
      !isNaN(latNum) &&
      !isNaN(lngNum) &&
      latNum >= -90 &&
      latNum <= 90 &&
      lngNum >= -180 &&
      lngNum <= 180
    ) {
      return { lat: latNum, lng: lngNum };
    }

    return null;
  };

  // Get coordinates for map with proper fallbacks
  const getMapCoordinates = () => {
    // Try selected history first
    if (
      selectedHistory &&
      selectedHistory.latitude &&
      selectedHistory.longitude
    ) {
      const coords = validateCoordinates(
        selectedHistory.latitude,
        selectedHistory.longitude,
      );
      if (coords) return coords;
    }

    // Try first history item
    if (history && history.length > 0) {
      for (const event of history) {
        if (event.latitude && event.longitude) {
          const coords = validateCoordinates(event.latitude, event.longitude);
          if (coords) return coords;
        }
      }
    }

    // Return default coordinates
    return { lat: defaultCoords.latitude, lng: defaultCoords.longitude };
  };

  // Fetch data function with useCallback to prevent unnecessary re-renders
  const fetchData = useCallback(async () => {
    if (!isMountedRef.current) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/cars/getHistory/${id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token"),
          },
        },
      );

      if (response.ok) {
        const data = await response.json();

        // Only update state if data has changed to prevent unnecessary re-renders
        if (JSON.stringify(data.carInfo) !== JSON.stringify(carInfo)) {
          setCarInfo(data.carInfo || {});
        }

        if (JSON.stringify(data.recentAccidents) !== JSON.stringify(history)) {
          const accidents = data.recentAccidents || [];
          setHistory(accidents);

          // Set selected history if not already set and we have valid data
          if (!selectedHistory && accidents.length > 0) {
            // Find first event with valid coordinates
            const firstValidEvent = accidents.find(
              (event) =>
                event.latitude &&
                event.longitude &&
                validateCoordinates(event.latitude, event.longitude),
            );
            setSelectedHistory(firstValidEvent || accidents[0]);
          }
        }

        setLastUpdateTime(new Date());
      } else {
        const data = await response.json().catch(() => ({}));
        setError(data.message || "Failed to fetch car details");
        console.error(
          "Server Error:",
          data.message || "Failed to fetch car details",
        );
      }
    } catch (error) {
      setError("Network error. Please try again.");
      console.error("Network Error:", error);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [id, carInfo, history, selectedHistory]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Set up real-time updates
  useEffect(() => {
    if (isRealTimeActive) {
      intervalRef.current = setInterval(fetchData, 1000); // Fetch every second
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    // Cleanup function
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRealTimeActive, fetchData]);

  // Component unmount cleanup
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Function to retry fetching data
  const retryFetch = () => {
    setLoading(true);
    setError(null);
    fetchData();
  };

  // Toggle real-time updates
  const toggleRealTime = () => {
    setIsRealTimeActive((prev) => !prev);
  };

  // Format last update time
  const formatLastUpdate = () => {
    const now = new Date();
    const diff = Math.floor((now - lastUpdateTime) / 1000);

    if (diff < 5) return "Just now";
    if (diff < 60) return `${diff} seconds ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    return lastUpdateTime.toLocaleTimeString();
  };

  // Get safe coordinates for the map
  const mapCoords = getMapCoordinates();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 relative overflow-hidden">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        {/* Top Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-slate-400 hover:text-white hover:bg-slate-800/50 backdrop-blur-sm rounded-xl transition-all duration-300"
              onClick={() => navigate("/dashboard")}
            >
              <ArrowLeft className="w-5 h-5 mr-2" /> Back to Dashboard
            </Button>
            <div className="h-6 w-px bg-slate-800" />
            <h1 className="text-2xl font-bold bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
              {carInfo?.nickName || "Loading..."}{" "}
              <span className="text-slate-500 font-mono text-sm ml-2">
                [{carInfo?.plateID || "N/A"}]
              </span>
            </h1>
          </div>

          {/* Real-time status indicator and control */}
          {/* <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div
                className={`w-2 h-2 rounded-full ${isRealTimeActive ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`}
              ></div>
              <span>{isRealTimeActive ? "Live" : "Paused"}</span>
              <span>•</span>
              <span>{formatLastUpdate()}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-950/30 backdrop-blur-sm text-slate-300 h-8 px-3"
              onClick={toggleRealTime}
            >
              {isRealTimeActive ? (
                <Pause className="w-3 h-3 mr-1" />
              ) : (
                <Play className="w-3 h-3 mr-1" />
              )}
              {isRealTimeActive ? "Pause" : "Resume"}
            </Button>
          </div> */}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/20 rounded-full"></div>
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="mt-6 text-slate-400 text-lg">
              Loading vehicle details...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 mb-6">
              <AlertCircle className="w-10 h-10 text-red-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">
              Something went wrong
            </h3>
            <p className="text-slate-500 mb-6 max-w-md text-center">{error}</p>
            <Button
              onClick={retryFetch}
              className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl h-12 px-6 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300"
            >
              <RefreshCw className="w-5 h-5 mr-2" /> Try Again
            </Button>
          </div>
        )}

        {/* Main Content - Only show when not loading and no error */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* LEFT: MAP VIEW (Current or Selected History Location) */}
            <div className="lg:col-span-8 space-y-6">
              <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/50 overflow-hidden shadow-2xl group">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <CardHeader className="flex flex-row items-center justify-between border-b border-slate-800/50 bg-slate-950/20 backdrop-blur-sm relative">
                  <div>
                    <CardTitle className="text-sm flex items-center gap-2 text-slate-200">
                      <p>{carInfo?.modelNumber || "Unknown Model"}</p>
                    </CardTitle>
                  </div>
                  {/* Show current coordinates for debugging */}
                  <div className="text-xs text-slate-500 font-mono">
                    [{mapCoords.lat.toFixed(4)}, {mapCoords.lng.toFixed(4)}]
                  </div>
                </CardHeader>
                <CardContent className="p-0 h-[450px] relative">
                  {/* Only render map if we have valid coordinates */}
                  {!isNaN(mapCoords.lat) && !isNaN(mapCoords.lng) ? (
                    <SimpleMap
                      lat={mapCoords.lat}
                      lng={mapCoords.lng}
                      zoom={17}
                      mapStyle="streets"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-slate-950/50">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 mx-auto mb-3 text-slate-600" />
                        <p className="text-slate-500">
                          No valid location data available
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/50 p-4 relative overflow-hidden group hover:border-blue-500/30 transition-all duration-500">
                  <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="flex items-center gap-3 relative">
                    <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)] group-hover:scale-110 transition-transform duration-300">
                      <Activity className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                        Total Events
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {history?.length || 0}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/50 p-4 relative overflow-hidden group hover:border-rose-500/30 transition-all duration-500">
                  <div className="absolute inset-0 bg-linear-to-br from-rose-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="flex items-center gap-3 relative">
                    <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.2)] group-hover:scale-110 transition-transform duration-300">
                      <AlertTriangle className="w-5 h-5 text-rose-400" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                        Highest Impact
                      </p>
                      <p className="text-2xl font-bold text-white">
                        {history && history.length > 0
                          ? Math.max(
                              ...history.map((e) => parseFloat(e.gForce) || 0),
                            )
                          : "0"}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* RIGHT: HISTORICAL LOGS */}
            <div className="lg:col-span-4 flex flex-col h-[650px]">
              <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/50 flex flex-col h-full shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />

                <CardHeader className="border-b border-slate-800/50 bg-slate-950/20 backdrop-blur-sm relative">
                  <CardTitle className="text-lg flex items-center gap-2 text-white">
                    <div className="p-1.5 bg-slate-800 rounded-lg border border-slate-700">
                      <Clock className="w-5 h-5 text-slate-400" />
                    </div>
                    History Logs
                  </CardTitle>
                  <CardDescription className="text-slate-400 flex items-center justify-between">
                    <span>Select an event to view on map</span>
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 grow relative bg-slate-950/20">
                  <ScrollArea className="h-[500px] p-4">
                    <div className="space-y-3">
                      {history && history.length > 0 ? (
                        history.map((event) => {
                          const hasValidCoords = validateCoordinates(
                            event.latitude,
                            event.longitude,
                          );
                          return (
                            <div
                              key={event._id}
                              onClick={() => setSelectedHistory(event)}
                              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 relative overflow-hidden group ${
                                selectedHistory?._id === event._id
                                  ? "bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                                  : "bg-slate-950/30 border-slate-800/50 hover:border-slate-700 hover:bg-slate-900/50"
                              } ${!hasValidCoords ? "opacity-60" : ""}`}
                            >
                              {/* Selection glow effect */}
                              {selectedHistory?._id === event._id && (
                                <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 to-transparent pointer-events-none" />
                              )}

                              {/* Invalid coordinates warning */}
                              {!hasValidCoords && (
                                <div className="absolute top-2 right-2">
                                  <div className="p-1 bg-amber-500/10 rounded border border-amber-500/20">
                                    <AlertTriangle className="w-3 h-3 text-amber-400" />
                                  </div>
                                </div>
                              )}

                              <div>
                                <p className="text-slate-400 mb-2">Location</p>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-slate-600 bg-slate-950/50 px-2 py-2 rounded border border-slate-800/50 text-sm">
                                  <div className="flex gap-1 min-w-fit">
                                    <span className="text-slate-500">
                                      Long:
                                    </span>
                                    <span className="font-mono text-slate-300">
                                      {event.longitude || "N/A"}
                                    </span>
                                  </div>
                                  <div className="flex gap-1 min-w-fit">
                                    <span className="text-slate-500">Lat:</span>
                                    <span className="font-mono text-slate-300">
                                      {event.latitude || "N/A"}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-4 mt-3 text-[10px] text-slate-500 relative">
                                <span className="flex items-center gap-1 bg-slate-950/50 px-2 py-1 rounded border border-slate-800/50">
                                  <Calendar className="w-3 h-3 text-slate-600" />
                                  {formatAccidentTime(event.timestamp)}
                                </span>

                                <span className="flex items-center gap-1 text-blue-400 bg-blue-950/20 px-2 py-1 rounded border border-blue-900/30">
                                  <Info className="w-3 h-3" />{" "}
                                  {event.gForce || "N/A"}
                                </span>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-slate-500">
                          <Clock className="w-12 h-12 mb-3 text-slate-600" />
                          <p className="text-sm">No history events available</p>
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CarDetailsPage;
