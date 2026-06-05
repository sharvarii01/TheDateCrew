"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Lock, Mail, Loader2, Sparkles } from "lucide-react";
import { useCRMStore } from "@/store/crmStore";

export default function LoginPage() {
  const router = useRouter();
  const { login, session } = useCRMStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (session.isAuthenticated) {
      router.push("/dashboard");
    }
  }, [session, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    // Fetch dynamic settings to authenticate
    fetch("/api/settings")
      .then((res) => res.json())
      .then((settings) => {
        if (email === "admin@thedatecrew.com" && password === (settings.portalPassword || "admin123")) {
          login(email, settings.profileName || "Meera Sharma", settings.profileRole || "Senior Matchmaking Director");
          router.push("/dashboard");
        } else {
          setError("Invalid email or password. Use the Demo Login button for instant access.");
          setIsLoading(false);
        }
      })
      .catch(() => {
        // Fallback defaults
        if (email === "admin@thedatecrew.com" && password === "admin123") {
          login(email, "Meera Sharma", "Senior Matchmaking Director");
          router.push("/dashboard");
        } else {
          setError("Invalid email or password. Use the Demo Login button for instant access.");
          setIsLoading(false);
        }
      });
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    fetch("/api/settings")
      .then((res) => res.json())
      .then((settings) => {
        login("admin@thedatecrew.com", settings.profileName || "Meera Sharma", settings.profileRole || "Senior Matchmaking Director");
        router.push("/dashboard");
      })
      .catch(() => {
        login("admin@thedatecrew.com", "Meera Sharma", "Senior Matchmaking Director");
        router.push("/dashboard");
      });
  };

  return (
    <main className="min-h-screen w-screen flex bg-background text-foreground overflow-hidden relative">
      {/* Left side: Premium Brand Showcase (Light Theme) */}
      <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-purple-50 via-slate-50 to-indigo-50 items-center justify-center p-12 overflow-hidden border-r border-border">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/30 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-300/30 rounded-full blur-[100px] animate-pulse-slow" />

        {/* Content Container */}
        <div className="max-w-md text-left z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-glow">
              <Heart className="w-5 h-5 text-white fill-white animate-pulse" />
            </div>
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              The Date Crew
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl font-extrabold tracking-tight text-slate-800 leading-tight"
            >
              Elevating Matrimony through <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">AI-Assisted CRM</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-sm text-slate-600 leading-relaxed"
            >
              Streamline client profiles, compute exact compatibility metrics, draft personalized introductions, and orchestrate marriages for premium clients.
            </motion.p>
          </div>

          {/* Bullet points of features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-3 pt-4 border-t border-border"
          >
            <div className="flex items-center gap-3 text-xs text-slate-700">
              <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-600">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span>Seeded with 100+ highly detailed Indian matrimonial profiles</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-700">
              <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-600">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span>Algorithmic Compatibility scoring with strengths and concerns</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-700">
              <div className="w-5 h-5 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-600">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span>Global semantic AI query search: &quot;divorced in Mumbai&quot;</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side: Login Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-background transition-colors duration-300 relative">
        {/* Mobile background orbs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-purple-600/10 rounded-full blur-[60px] lg:hidden" />

        <div className="w-full max-w-sm space-y-8 z-10">
          <div className="text-center space-y-2">
            {/* Logo for mobile view */}
            <div className="flex items-center justify-center gap-2 lg:hidden mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-glow">
                <Heart className="w-4.5 h-4.5 text-white fill-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                The Date Crew
              </span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Welcome Back</h2>
            <p className="text-xs text-foreground/60">
              Sign in to manage client pipelines and review matches.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/25 text-xs text-red-500 font-medium text-left">
                {error}
              </div>
            )}

            <div className="space-y-1.5 text-left">
              <label className="text-xs font-semibold text-foreground/80">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-foreground/45" />
                <input
                  type="email"
                  placeholder="admin@thedatecrew.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-input/40 focus:bg-input focus:border-brand-500 focus:outline-none text-sm transition-all duration-200"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-foreground/80">Password</label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setError("Forgot password? Use the Demo Login button for instant access.");
                  }}
                  className="text-xs text-brand-500 hover:text-brand-400 transition-colors font-medium"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-foreground/45" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-input/40 focus:bg-input focus:border-brand-500 focus:outline-none text-sm transition-all duration-200"
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isLoading}
                  className="w-4 h-4 rounded border-border text-brand-600 focus:ring-brand-500 bg-input"
                />
                <span className="text-xs text-foreground/75 font-medium">Remember this browser</span>
              </label>
            </div>

            {/* Submit & Demo Buttons */}
            <div className="space-y-2 pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-sm hover:from-purple-500 hover:to-indigo-500 transition-all duration-300 shadow-glow disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={isLoading}
                className="w-full py-2.5 rounded-lg border border-brand-500/30 bg-brand-500/5 text-brand-400 font-semibold text-sm hover:bg-brand-500/10 hover:border-brand-500/50 transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
              >
                Demo Login
              </button>
            </div>
          </form>

          {/* Footer Credentials */}
          <div className="pt-4 border-t border-border/80 text-center">
            <p className="text-[10px] text-foreground/45">
              Demo Credentials: <span className="font-semibold text-foreground/60">admin@thedatecrew.com</span> / <span className="font-semibold text-foreground/60">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
