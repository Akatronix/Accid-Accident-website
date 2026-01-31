import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Car,
  Hash,
  Cpu,
  Phone,
  Settings2,
  ChevronRight,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { useState, useEffect } from "react";

const UpdateVehicle = ({ car }) => {
  const [formData, setFormData] = useState({
    plateID: "",
    nickName: "",
    phone: "",
    modelNumber: "",
    hardwareId: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [open, setOpen] = useState(false);

  // Initialize form with car data when component mounts or car prop changes
  useEffect(() => {
    if (car) {
      setFormData({
        plateID: car.plateID || "",
        nickName: car.nickName || "",
        phone: car.phone || "",
        modelNumber: car.modelNumber || "",
        hardwareId: car.hardwareId || "",
      });
    }
  }, [car]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/cars/update/${car._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token"),
          },
          body: JSON.stringify(formData),
        },
      );

      const data = await response.json();

      if (response.ok) {
        // Success
        setSuccess(true);
        // Close dialog after a short delay to show success message
        setTimeout(() => {
          setOpen(false);
          setSuccess(false);
          window.location.reload();
        }, 1500);
      } else {
        // Error from server
        setError(data.message || "Failed to update vehicle");
      }
    } catch (err) {
      // Network or other error
      setError("Network error. Please try again.");
      console.error("Error updating vehicle:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    // Reset form to original car data when canceling
    if (car) {
      setFormData({
        plateID: car.plateID || "",
        nickName: car.nickName || "",
        phone: car.phone || "",
        modelNumber: car.modelNumber || "",
        hardwareId: car.hardwareId || "",
      });
    }
    setError("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-400 hover:bg-emerald-500 hover:text-white text-black rounded-xl h-12 px-6 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300">
          Update Vehicle
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[500px] bg-slate-900/80 backdrop-blur-xl border-slate-800/50 shadow-2xl overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />

        <DialogHeader className="relative space-y-3 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <Car className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-white tracking-tight">
                Update Vehicle
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-sm">
                Update the vehicle information
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Error Alert */}
        {error && (
          <Alert className="bg-red-500/10 border-red-500/20 text-red-400 mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Success Alert */}
        {success && (
          <Alert className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400 mb-4">
            <CheckCircle className="h-4 w-4" />
            <AlertDescription>Vehicle updated successfully!</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="relative space-y-4 pt-4">
          {/* Plate ID */}
          <div className="space-y-2">
            <Label
              htmlFor="plateID"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Hash className="w-3.5 h-3.5 text-slate-500" />
              Plate ID
            </Label>
            <div className="relative group/input">
              <Input
                id="plateID"
                placeholder="e.g., LAG-872-00"
                value={formData.plateID}
                onChange={handleChange}
                className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all font-mono tracking-wider uppercase"
                required
              />
              <div className="absolute inset-0 rounded-xl bg-blue-500/5 opacity-0 group-focus-within/input:opacity-100 pointer-events-none transition-opacity"></div>
            </div>
          </div>

          {/* Nickname */}
          <div className="space-y-2">
            <Label
              htmlFor="nickName"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Car className="w-3.5 h-3.5 text-slate-500" />
              Nickname
            </Label>
            <Input
              id="nickName"
              placeholder="e.g., My BMW"
              value={formData.nickName}
              onChange={handleChange}
              className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all"
              required
            />
          </div>

          {/* Model Number */}
          <div className="space-y-2">
            <Label
              htmlFor="modelNumber"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Settings2 className="w-3.5 h-3.5 text-slate-500" />
              Model Number
            </Label>
            <Input
              id="modelNumber"
              placeholder="e.g., BMW90"
              value={formData.modelNumber}
              onChange={handleChange}
              className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 font-mono"
              required
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label
              htmlFor="phone"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              Phone
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+2348012345678"
              value={formData.phone}
              onChange={handleChange}
              className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 font-mono"
              required
            />
          </div>

          {/* Hardware ID */}
          <div className="space-y-2">
            <Label
              htmlFor="hardwareId"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Cpu className="w-3.5 h-3.5 text-slate-500" />
              Hardware ID
            </Label>
            <div className="relative">
              <Input
                id="hardwareId"
                placeholder="e.g., HW-NODE-200"
                value={formData.hardwareId}
                onChange={handleChange}
                className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 font-mono tracking-wider uppercase"
                required
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs text-emerald-500 bg-emerald-950/30 px-2 py-1 rounded-md border border-emerald-900/50">
                <ShieldCheck className="w-3 h-3" />
                <span>Secure</span>
              </div>
            </div>
          </div>

          {/* Connection Preview */}
          <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <Cpu className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                Hardware Node Ready
              </p>
              <p className="text-xs text-slate-500">
                Device will be updated with new information
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              className="flex-1 h-12 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl border border-transparent hover:border-slate-700 transition-all duration-300"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 h-12 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl border-0 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300 font-semibold group/btn"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 rounded-full border-t-white animate-spin"></div>
                  <span>Updating...</span>
                </div>
              ) : (
                <>
                  Update Vehicle
                  <ChevronRight className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateVehicle;
