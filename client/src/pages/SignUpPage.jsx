import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Eye,
  EyeOff,
  AlertTriangle,
  ShieldCheck,
  Activity,
  Radio,
  Lock,
  Mail,
  User,
  Siren,
  HeartPulse,
  Wifi,
  Zap,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import bg_image from "@/assets/bg2.jfif";
import { toast } from "sonner";

export default function SignupPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setIsLoading(true);

      const { name, email, password } = formData;

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: name, email, password }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setIsLoading(false);
        toast.error(data.message || "Signup failed");
        return;
      }

      toast.success("Account created successfully! Please log in.");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      setErrors({});
      setIsLoading(false);

      navigate("/login");
    } catch (error) {
      setIsLoading(false);
      toast.error(error.message || "Something went wrong");
      console.error("Signup failed:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col md:flex-row relative overflow-hidden">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Left Section - Image with Glassmorphism Overlay */}
      <div className="w-full md:w-1/2 relative overflow-hidden hidden md:block">
        {/* Dark gradient overlay with glassmorphism */}
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-10"></div>
        <div className="absolute inset-0 bg-linear-to-br from-blue-950/40 via-slate-950/60 to-emerald-950/20 z-10 mix-blend-overlay"></div>

        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url(${bg_image})`,
          }}
        ></div>

        {/* Animated grid pattern overlay */}
        <div
          className="absolute inset-0 z-10 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>

        {/* Content overlay */}
        <div className="relative z-20 h-full flex flex-col justify-center p-8 md:p-16 text-white">
          <div className="max-w-lg space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/30 blur-xl rounded-full"></div>
                  <div className="relative p-4 bg-linear-to-br from-emerald-600 to-blue-600 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.5)] border border-emerald-400/30">
                    <Siren className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-4xl font-bold tracking-tight bg-linear-to-r from-white via-emerald-100 to-slate-300 bg-clip-text text-transparent">
                    Accid
                  </h1>
                  <p className="text-emerald-300 font-medium tracking-wider text-sm uppercase">
                    Safety Command Center
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-5xl font-bold leading-tight bg-linear-to-br from-white to-slate-400 bg-clip-text text-transparent">
                Join the Safety Network
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-md">
                Create your account to start monitoring IoT sensors, analyzing
                safety metrics, and managing incident responses in real-time.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              {[
                {
                  icon: Radio,
                  title: "Real-time Monitoring",
                  desc: "Live sensor data streams and instant alerts",
                  color: "blue",
                },

                {
                  icon: ShieldCheck,
                  title: "Enterprise Security",
                  desc: "End-to-end encryption and compliance",
                  color: "purple",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="group flex items-start gap-4 p-4 rounded-2xl bg-slate-900/30 border border-slate-800/50 hover:border-emerald-500/30 hover:bg-slate-900/50 transition-all duration-300 backdrop-blur-sm"
                >
                  <div
                    className={`p-3 rounded-xl bg-${feature.color}-500/10 border border-${feature.color}-500/20 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon
                      className={`h-6 w-6 text-${feature.color}-400`}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-slate-100 group-hover:text-white transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
        <div className="w-full max-w-md relative z-10">
          {/* Mobile Logo */}
          <div className="text-center md:hidden mb-8">
            <div className="inline-flex justify-center mb-4">
              <div className="p-4 bg-linear-to-br from-emerald-600 to-blue-600 rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.5)] border border-emerald-400/30">
                <AlertTriangle className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold bg-linear-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Accid
            </h1>
          </div>

          {/* Signup Card - Glassmorphism Style */}
          <Card className="border-0 shadow-2xl bg-slate-900/40 backdrop-blur-xl border-slate-800/50 overflow-hidden relative group">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-linear-to-br from-emerald-500/10 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-lg pointer-events-none"></div>

            <CardHeader className="space-y-3 pb-8 pt-8 px-8 relative">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
                  <Wifi className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold text-center text-white tracking-tight">
                Create Account
              </CardTitle>
              <CardDescription className="text-center text-slate-400 text-sm">
                Join to access your incident management dashboard
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-5 px-8">
                <div className="space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-slate-300 text-sm font-medium ml-1"
                  >
                    Full Name
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-500 group-focus-within/input:text-emerald-400 transition-colors" />
                    </div>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className={`pl-12 h-14 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all ${
                        errors.name
                          ? "border-rose-500/50 focus:border-rose-500"
                          : ""
                      }`}
                    />
                    <div className="absolute inset-0 rounded-xl bg-emerald-500/5 opacity-0 group-focus-within/input:opacity-100 pointer-events-none transition-opacity"></div>
                  </div>
                  {errors.name && (
                    <p className="text-rose-400 text-sm ml-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-slate-300 text-sm font-medium ml-1"
                  >
                    Email Address
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-500 group-focus-within/input:text-emerald-400 transition-colors" />
                    </div>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="operator@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`pl-12 h-14 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all ${
                        errors.email
                          ? "border-rose-500/50 focus:border-rose-500"
                          : ""
                      }`}
                    />
                    <div className="absolute inset-0 rounded-xl bg-emerald-500/5 opacity-0 group-focus-within/input:opacity-100 pointer-events-none transition-opacity"></div>
                  </div>
                  {errors.email && (
                    <p className="text-rose-400 text-sm ml-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="password"
                    className="text-slate-300 text-sm font-medium ml-1"
                  >
                    Password
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-500 group-focus-within/input:text-emerald-400 transition-colors" />
                    </div>
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className={`pl-12 pr-12 h-14 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all ${
                        errors.password
                          ? "border-rose-500/50 focus:border-rose-500"
                          : ""
                      }`}
                    />
                    <button
                      type="button"
                      className="absolute right-0 top-0 h-full px-4 text-slate-500 hover:text-slate-300 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-rose-400 text-sm ml-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-slate-300 text-sm font-medium ml-1"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative group/input">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-500 group-focus-within/input:text-emerald-400 transition-colors" />
                    </div>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`pl-12 pr-12 h-14 bg-slate-950/50 border-slate-800 rounded-xl text-white placeholder:text-slate-600 focus:border-emerald-500/50 focus:ring-emerald-500/20 transition-all ${
                        errors.confirmPassword
                          ? "border-rose-500/50 focus:border-rose-500"
                          : ""
                      }`}
                    />
                    <button
                      type="button"
                      className="absolute right-0 top-0 h-full px-4 text-slate-500 hover:text-slate-300 transition-colors"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-rose-400 text-sm ml-1 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </CardContent>

              <CardFooter className="flex flex-col space-y-6 pt-2 pb-8 px-8">
                <Button
                  type="submit"
                  className="w-full h-14 bg-linear-to-r from-emerald-600 to-blue-600 hover:from-emerald-500 hover:to-blue-500 text-white rounded-xl border-0 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300 font-semibold text-base group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-3">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Creating Account...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <span>Create Account</span>
                      <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                    </div>
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-800"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-slate-900/40 px-4 text-slate-500">
                      Or
                    </span>
                  </div>
                </div>

                <div className="text-center text-sm text-slate-400">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate("/login")}
                    className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1 group/link"
                  >
                    Sign In
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </button>
                </div>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
