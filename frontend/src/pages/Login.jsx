import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";
import {
  LogIn,
  Lock,
  Phone,
  AlertCircle,
  Eye,
  EyeOff,
} from "lucide-react";

const Login = () => {
  const { t, i18n } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isUrdu = i18n.language === "ur";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const redirectPath = location.state?.from || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const cleanedIdentifier = identifier.trim().replace(/[`"']/g, "");
      const res = await login(cleanedIdentifier, password);
      if (!res.success) {
        setError(res.message || "Login failed");
        return;
      }

      if (res.user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else if (res.user.role === "employer") {
        navigate("/employer/dashboard", { replace: true });
      } else {
        navigate(redirectPath === "/" ? "/seeker/dashboard" : redirectPath, { replace: true });
      }
    } catch (err) {
      console.error("Login request failed", err);
      setError("Unable to sign in right now. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-emerald-100 text-[#128C56] rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <LogIn className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-[#0B2341]">
            {t("auth.loginTitle")}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            {t("auth.loginSubtitle")}
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-2.5 text-xs text-rose-700 font-semibold">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {isUrdu ? "موبائل نمبر یا ای میل" : "Mobile Phone or Email"} *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="0333XXXXX"
                className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {t("auth.password")} *
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 rtl:pl-10 rtl:pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-[#128C56] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 rtl:right-auto rtl:left-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#128C56] hover:bg-[#0f7648] text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {loading
              ? isUrdu
                ? "لاگ ان ہو رہا ہے..."
                : "Signing in..."
              : t("auth.loginBtn")}
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="text-center pt-2 text-xs text-slate-600">
          <span>{t("auth.noAccount")} </span>
          <Link
            to="/register"
            className="font-bold text-[#128C56] hover:underline"
          >
            {t("auth.registerBtn")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
