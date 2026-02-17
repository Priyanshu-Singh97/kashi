"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

export function AuthModal() {
  const { showAuth, setShowAuth, login, register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"visitor" | "guide">("visitor");
  const [error, setError] = useState("");

  if (!showAuth) return null;

  const isLogin = showAuth === "login";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      const success = login(email, password);
      if (!success) setError("Invalid email or password. Try arjun@demo.com / demo123");
    } else {
      if (!name.trim()) {
        setError("Please enter your name");
        return;
      }
      const success = register(name, email, password, role);
      if (!success) setError("An account with this email already exists");
    }
  };

  const reset = () => {
    setName("");
    setEmail("");
    setPassword("");
    setError("");
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background/80 backdrop-blur-sm"
      onClick={() => setShowAuth(null)}
    >
      <div
        className="relative mx-4 w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={() => setShowAuth(null)}
          className="absolute right-4 top-4 text-foreground/50 transition-colors hover:text-foreground"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        {/* Header */}
        <div className="border-b border-border bg-secondary/30 px-6 py-5">
          <h2 className="font-serif text-2xl font-bold text-foreground">
            {isLogin ? "Welcome Back" : "Join Kashi"}
          </h2>
          <p className="mt-1 text-sm text-foreground/60">
            {isLogin
              ? "Sign in to manage your bookings and experiences"
              : "Create an account to book guides and explore Kashi"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          {!isLogin && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">I am a</label>
                <div className="flex gap-3">
                  {(["visitor", "guide"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`flex-1 rounded-lg border py-2.5 text-sm font-medium capitalize transition-all ${
                        role === r
                          ? "border-accent bg-accent/20 text-accent"
                          : "border-border bg-muted/30 text-foreground/60 hover:border-accent/30"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground/70">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-foreground/70">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">{error}</p>
          )}

          <button
            type="submit"
            className="mt-1 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>

          {isLogin && (
            <p className="text-center text-xs text-muted-foreground">
              Demo: arjun@demo.com / demo123 (visitor) or ramesh@demo.com / demo123 (guide)
            </p>
          )}
        </form>

        {/* Toggle */}
        <div className="border-t border-border px-6 py-4 text-center text-sm">
          <span className="text-foreground/50">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button
            onClick={() => {
              reset();
              setShowAuth(isLogin ? "register" : "login");
            }}
            className="font-semibold text-accent transition-colors hover:text-accent/80"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
