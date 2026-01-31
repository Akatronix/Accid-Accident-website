import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  ChevronRight,
  Mail,
  User,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Info,
  Settings,
} from "lucide-react";
import { Input } from "../ui/input";
import { useState, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";

const UpdateUserInfo = () => {
  const [open, setOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const formRef = useRef(null);

  // Form Data State
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Get user info from local storage when component mounts
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUserInfo(parsedUser);
      setFormData({
        username: parsedUser.username || "",
        email: parsedUser.email || "",
      });
    }
  }, []);

  // Update local storage and state when dialog opens
  useEffect(() => {
    if (open) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUserInfo(parsedUser);
        setFormData({
          username: parsedUser.username || "",
          email: parsedUser.email || "",
        });
      }
    }
  }, [open]);

  const handleChange = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsTyping(true);

    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    // Clear error when user starts typing
    if (error) setError("");

    // Reset typing state after a delay
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleInputFocus = () => {
    setIsTyping(true);
  };

  const handleInputBlur = () => {
    // Small delay to allow for button clicks
    setTimeout(() => setIsTyping(false), 200);
  };

  const handleCancel = () => {
    setOpen(false);
    // Reset form to original user data when canceling
    if (userInfo) {
      setFormData({
        username: userInfo.username || "",
        email: userInfo.email || "",
      });
    }
    setError("");
    setSuccess(false);
    setIsTyping(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);
    setError("");
    setSuccess(false);
    setIsTyping(false);

    try {
      // Prepare request body - only include username and email
      const updateData = {
        username: formData.username,
        email: formData.email,
      };

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/user/update`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token: localStorage.getItem("token"),
          },
          body: JSON.stringify(updateData),
        },
      );

      const data = await response.json();
      console.log(data);

      if (response.ok) {
        const updatedUser = { ...data.data };
        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUserInfo(updatedUser);

        // Set success state to show alert
        setSuccess(true);

        // Show success toast
        toast.success("Profile updated successfully!", {
          description: "Your information has been updated.",
          duration: 3000,
        });

        // Close dialog after a short delay to show success message
        setTimeout(() => {
          setOpen(false);
          setSuccess(false);
          // Optionally refresh the page to update all components with new user data
          window.location.reload();
        }, 1500);
      } else {
        setError(data.message || "Failed to update profile");
        toast.error("Update failed", {
          description: data.message || "Failed to update profile",
          duration: 5000,
        });
      }
    } catch (err) {
      setError("Network error. Please try again.");
      toast.error("Network error", {
        description: "Please check your connection and try again.",
        duration: 5000,
      });
      console.error("Error updating profile:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDialogChange = (isOpen) => {
    // Only allow dialog to close if not loading and not typing
    if (!loading && !isTyping) {
      setOpen(isOpen);
      if (!isOpen) {
        // Reset states when dialog closes
        setError("");
        setSuccess(false);
        setIsTyping(false);
      }
    } else if (!isOpen) {
      // If trying to close while typing or loading, prevent it
      return false;
    }
  };

  // Prevent form submission on Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-2 px-2 py-1.5 text-sm text-slate-300 hover:bg-slate-800/50 hover:text-white rounded-md transition-all duration-200 group"
        >
          <div className="p-1 rounded-sm bg-slate-800 group-hover:bg-blue-500/20 transition-colors">
            <Settings className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
          </div>
        </button>
      </DialogTrigger>

      <DialogContent
        ref={formRef}
        className="sm:max-w-[520px] bg-slate-900/80 backdrop-blur-xl border-slate-800/50 shadow-2xl overflow-hidden"
        onPointerDownOutside={(e) => {
          // Prevent closing when clicking outside if loading or typing
          if (loading || isTyping) {
            e.preventDefault();
          }
        }}
        onEscapeKeyDown={(e) => {
          // Prevent closing with escape key if loading or typing
          if (loading || isTyping) {
            e.preventDefault();
          }
        }}
        onInteractOutside={(e) => {
          // Prevent closing when interacting outside if loading or typing
          if (loading || isTyping) {
            e.preventDefault();
          }
        }}
      >
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 via-transparent to-emerald-500/5 pointer-events-none" />

        <DialogHeader className="relative space-y-3 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-white tracking-tight">
                Update Profile
              </DialogTitle>
              <DialogDescription className="text-slate-400 text-sm">
                Update your username and email address
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Current User Info Preview */}
        <div className="relative p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 mb-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20 mt-0.5">
              <Info className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-200 mb-2">
                Current Information
              </p>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <User className="w-3 h-3 text-slate-500" />
                  <span className="text-slate-400">Username:</span>
                  <span className="text-slate-300 font-mono">
                    {userInfo?.username || "Not set"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Mail className="w-3 h-3 text-slate-500" />
                  <span className="text-slate-400">Email:</span>
                  <span className="text-slate-300 font-mono">
                    {userInfo?.email || "Not set"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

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
            <AlertDescription>Profile updated successfully!</AlertDescription>
          </Alert>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="relative space-y-5 pt-2"
          noValidate
        >
          {/* Username */}
          <div className="space-y-2">
            <Label
              htmlFor="username"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <User className="w-3.5 h-3.5 text-slate-500" />
              New Username
            </Label>
            <div className="relative group/input">
              <Input
                id="username"
                type="text"
                placeholder="Enter your new username"
                value={formData.username}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                onKeyDown={handleKeyDown}
                className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all pl-4"
                required
              />
              <div className="absolute inset-0 rounded-xl bg-blue-500/5 opacity-0 group-focus-within/input:opacity-100 pointer-events-none transition-opacity"></div>
            </div>
            {formData.username !== userInfo?.username && (
              <p className="text-xs text-amber-400 flex items-center gap-1 mt-1">
                <Info className="w-3 h-3" />
                This will change your username from "{userInfo?.username}"
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-slate-300 text-sm font-medium ml-1 flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5 text-slate-500" />
              New Email Address
            </Label>
            <div className="relative group/input">
              <Input
                id="email"
                type="email"
                placeholder="Enter your new email"
                value={formData.email}
                onChange={handleChange}
                onFocus={handleInputFocus}
                onBlur={handleInputBlur}
                onKeyDown={handleKeyDown}
                className="h-12 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-blue-500/50 focus:ring-blue-500/20 transition-all pl-4"
                required
              />
              <div className="absolute inset-0 rounded-xl bg-blue-500/5 opacity-0 group-focus-within/input:opacity-100 pointer-events-none transition-opacity"></div>
            </div>
            {formData.email !== userInfo?.email && (
              <p className="text-xs text-amber-400 flex items-center gap-1 mt-1">
                <Info className="w-3 h-3" />
                This will change your email from "{userInfo?.email}"
              </p>
            )}
          </div>

          {/* Account Security Info */}
          <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <ShieldCheck className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                Account Security
              </p>
              <p className="text-xs text-slate-500">
                Your account will be updated with the new information
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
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
              className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-xl border-0 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-300 font-semibold group/btn disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 rounded-full border-t-white animate-spin"></div>
                  <span>Updating...</span>
                </div>
              ) : (
                <>
                  Update Profile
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

export default UpdateUserInfo;
