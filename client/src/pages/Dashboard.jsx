import { useEffect, useState } from "react";
import {
  Car,
  Search,
  Activity,
  AlertCircle,
  RefreshCw,
  LogOut,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CarBox from "@/components/myCommponents/CarBox";
import CreateVehicle from "@/components/myCommponents/CreateVehicle";
import UpdateUserInfo from "@/components/myCommponents/UpdateUserInfo";

const RegisteredCars = () => {
  const [search, setSearch] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const userInfo = JSON.parse(localStorage.getItem("user"));

  const [myCars, setMyCars] = useState([
    {
      id: "DEV-001",
      nickName: "Primary SUV",
      model: "Tesla Model Y",
      plateID: "LAG-882-XX",
      status: "online",
      lastCheck: "2 mins ago",
      battery: "88%",
      hardwareId: "RN-V3-102",
      type: "electric",
      signal: 4,
    },
  ]);

  const filteredCars = myCars.filter(
    (car) =>
      car.nickName.toLowerCase().includes(search.toLowerCase()) ||
      car.plateID.toLowerCase().includes(search.toLowerCase()) ||
      car.hardwareId.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/cars/getCars`,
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
          setMyCars(data.cars);
        } else {
          const data = await response.json().catch(() => ({}));
          setError(data.message || "Failed to fetch cars");
          console.error(
            "Server Error:",
            data.message || "Failed to fetch cars",
          );
        }
      } catch (error) {
        setError("Network error. Please try again.");
        console.error("Network Error:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Function to retry fetching data
  const retryFetch = () => {
    setLoading(true);
    setError(null);
    fetchData();
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showProfileDropdown && !event.target.closest(".profile-dropdown")) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [showProfileDropdown]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto p-6 lg:p-8">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                <Car className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-blue-400 text-sm font-medium tracking-wider uppercase">
                ACCID
              </span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Registered Vehicles
            </h1>
            <p className="text-slate-400 text-lg max-w-xl">
              Monitor and manage your hardware-linked vehicles in real-time.
            </p>
          </div>

          <div className="flex items-start justify-start gap-2 flex-wrap">
            <CreateVehicle />

            {/* User Profile with Dropdown */}
            <div className="relative profile-dropdown">
              <button
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="flex items-center gap-3 px-4 py-2.5 bg-slate-900/40 backdrop-blur-md border border-slate-800/50 rounded-xl hover:border-blue-500/30 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-linear-to-br from-blue-600/20 to-blue-700/20 rounded-lg border border-blue-500/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-400">
                    {userInfo.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-semibold text-white leading-tight">
                    {userInfo.username}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    {userInfo.email}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    showProfileDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900/95 backdrop-blur-xl border border-slate-800/50 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="p-2">
                    <div className="my-1 h-px bg-slate-800/50"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-300 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-all duration-200"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
            <UpdateUserInfo />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500/20 rounded-full"></div>
              <div className="absolute top-0 left-0 w-16 h-16 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
            </div>
            <p className="mt-6 text-slate-400 text-lg">
              Loading vehicle data...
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
          <>
            {/* Search and Stats Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8">
              <div className="lg:col-span-3 relative group">
                <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                  <Input
                    placeholder="Search by nickname, plate number, or hardware ID..."
                    className="bg-slate-900/40 border-slate-800 pl-12 h-14 rounded-2xl text-lg focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50 backdrop-blur-xl transition-all"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex-1 bg-slate-900/40 border border-slate-800 rounded-2xl p-4 flex items-center justify-between backdrop-blur-sm">
                  <div>
                    <p className="text-2xl font-bold text-white">
                      {myCars.length}
                    </p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      Total Units
                    </p>
                  </div>
                  <Activity className="w-8 h-8 text-blue-500/50" />
                </div>
              </div>
            </div>

            {/* Fleet Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredCars.map((car, index) => (
                <CarBox
                  car={car}
                  key={index}
                  hoveredCard={hoveredCard}
                  setHoveredCard={setHoveredCard}
                />
              ))}
            </div>

            {/* Empty State */}
            {filteredCars.length === 0 && (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-900 border border-slate-800 mb-6">
                  <Search className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-300 mb-2">
                  No vehicles found
                </h3>
                <p className="text-slate-500">
                  Try adjusting your search terms
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default RegisteredCars;
