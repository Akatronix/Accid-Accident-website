import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Car,
  History,
  ShieldCheck,
  ChevronRight,
  Signal,
  Clock,
  Trash2,
} from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { formatAccidentTime } from "@/constant/TimeFormatter";
import UpdateVehicle from "./UpdateVehicle";
import { toast } from "sonner";

const CarBox = ({ car, hoveredCard, setHoveredCard }) => {
  const navigate = useNavigate();

  const handleDelete = async (carId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle? This action cannot be undone.",
    );
    if (!confirmDelete) return;
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/cars/delete/${carId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token"),
          },
        },
      );
      if (response.ok) {
        toast("Vehicle deleted successfully.");
        window.location.reload();
      } else {
        const data = await response.json();
        toast(`Error: ${data.message || "Failed to delete vehicle."}`);
      }
    } catch (error) {
      console.error("Delete Vehicle Error:", error);
      alert("An error occurred while deleting the vehicle.");
    }
  };

  return (
    <Card
      key={car.id}
      className="group relative bg-slate-900/40 border-slate-800/50 hover:border-blue-500/30 transition-all duration-500 overflow-hidden backdrop-blur-sm"
      onMouseEnter={() => setHoveredCard(car._id)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      {/* Gradient Border Effect */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/10 group-hover:via-transparent group-hover:to-emerald-500/10 transition-all duration-700 rounded-lg pointer-events-none" />

      {/* Glow Effect */}
      <div
        className={`absolute -inset-px bg-linear-to-r from-blue-500 to-emerald-500 rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 ${hoveredCard === car.id ? "opacity-20" : ""}`}
      />

      <CardHeader className="relative pb-4">
        <div className="flex items-start justify-between">
          <div className="flex justify-between items-start mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full group-hover:bg-blue-500/30 transition-all duration-500" />
              <div className="relative bg-linear-to-br from-slate-800 to-slate-900 p-4 rounded-2xl border border-slate-700 group-hover:border-blue-500/30 group-hover:scale-110 transition-all duration-300 shadow-xl">
                <Car className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </div>

          <Trash2
            onClick={() => {
              handleDelete(car._id);
            }}
            className="w-6 h-6 text-red-500"
          />
        </div>
        <div className="space-y-1">
          <CardTitle className="text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
            {car.nickName}
          </CardTitle>
          <div className="flex items-center gap-2 text-slate-400 font-mono text-sm tracking-wider">
            <span className="px-2 py-0.5 bg-slate-800 rounded text-xs border border-slate-700">
              {car.plateID}
            </span>
            <span>•</span>
            <span>{car.modelNumber}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        {/* Status Grid */}
        <div
          className="grid grid-cols-1 gap-4"
          onClick={() => navigate(`/detail/${car._id}`)}
        >
          <div className="group/stat p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 hover:border-blue-500/20 hover:bg-slate-900/50 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">
                Hardware ID
              </p>
            </div>
            <p className="text-lg font-bold text-slate-200 font-mono tracking-wider">
              {car.hardwareId}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <Signal className="w-3 h-3 text-emerald-500" />
              <span className="text-xs text-emerald-500">Secure</span>
            </div>
          </div>
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Clock className="w-4 h-4 text-slate-500" />
            <span>
              Last sync{" "}
              <span className="text-slate-300 font-medium">
                {formatAccidentTime(car.updatedAt)}
              </span>
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="relative pt-2 pb-6 px-6 flex gap-3">
        <UpdateVehicle car={car} />
        <Button
          className="flex-1 h-11 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl border-0 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300 group/btn"
          onClick={() => navigate(`/detail/${car._id}`)}
        >
          <History className="w-4 h-4 mr-2" />
          Analytics
          <ChevronRight className="w-4 h-4 ml-auto opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default CarBox;
