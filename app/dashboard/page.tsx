"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { ScrollReveal } from "@/components/ScrollReveal";

const mockBookings = [
  {
    id: "KSH-A1B2C3",
    guideName: "Ramesh Pandey",
    tour: "Heritage Walk",
    date: "2026-03-15",
    time: "8:00 AM - Morning",
    duration: 3,
    total: 2400,
    status: "confirmed" as const,
  },
  {
    id: "KSH-D4E5F6",
    guideName: "Priya Sharma",
    tour: "Food Trail",
    date: "2026-03-20",
    time: "11:00 AM - Late Morning",
    duration: 2,
    total: 1400,
    status: "pending" as const,
  },
  {
    id: "KSH-G7H8I9",
    guideName: "Aditya Kashyap",
    tour: "Night Exploration",
    date: "2026-02-10",
    time: "7:00 PM - Night",
    duration: 4,
    total: 2400,
    status: "completed" as const,
  },
];

const guideBookings = [
  {
    id: "KSH-X1Y2Z3",
    visitorName: "Arjun Verma",
    tour: "Heritage Walk",
    date: "2026-03-15",
    time: "8:00 AM - Morning",
    duration: 3,
    total: 2400,
    status: "confirmed" as const,
  },
  {
    id: "KSH-M4N5O6",
    visitorName: "Sarah Johnson",
    tour: "Spiritual Tour",
    date: "2026-03-18",
    time: "5:00 AM - Early Morning",
    duration: 4,
    total: 3200,
    status: "pending" as const,
  },
];

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    confirmed: "bg-green-600/20 text-green-400",
    pending: "bg-yellow-600/20 text-yellow-400",
    completed: "bg-accent/20 text-accent",
    cancelled: "bg-red-600/20 text-red-400",
  };
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${colors[status] ?? "bg-muted text-muted-foreground"}`}>
      {status}
    </span>
  );
}

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card/50 p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
      {sub && <p className="mt-1 text-xs text-foreground/50">{sub}</p>}
    </div>
  );
}

export default function DashboardPage() {
  const { user, logout, setShowAuth } = useAuth();

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6">
        <h1 className="font-serif text-3xl font-bold text-foreground">Sign in Required</h1>
        <p className="max-w-md text-center text-foreground/60">
          Please sign in to access your dashboard and manage your bookings.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setShowAuth("login")}
            className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80"
          >
            Sign In
          </button>
          <Link href="/" className="rounded-lg border border-border px-6 py-2.5 text-sm text-foreground/60 transition-colors hover:text-foreground">
            Back Home
          </Link>
        </div>
      </div>
    );
  }

  const isGuide = user.role === "guide";
  const isAdmin = user.role === "admin";
  const bookings = isGuide ? guideBookings : mockBookings;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-secondary/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="font-serif text-2xl font-bold text-accent">
            Kashi
          </Link>
          <div className="flex items-center gap-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              {user.name.charAt(0)}
            </div>
            <span className="hidden text-sm text-foreground/80 md:inline">{user.name}</span>
            <button
              onClick={logout}
              className="rounded-lg border border-border px-3 py-1.5 text-xs text-foreground/50 transition-colors hover:border-red-500/30 hover:text-red-400"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Welcome */}
        <ScrollReveal>
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold text-foreground">
              {isAdmin ? "Admin Dashboard" : isGuide ? "Guide Dashboard" : "My Dashboard"}
            </h1>
            <p className="mt-1 text-foreground/60">
              Welcome back, <span className="text-accent">{user.name}</span>
              <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs capitalize text-muted-foreground">{user.role}</span>
            </p>
          </div>
        </ScrollReveal>

        {/* Stats */}
        <ScrollReveal delay={100}>
          <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {isGuide ? (
              <>
                <StatCard label="Active Bookings" value="2" sub="This month" />
                <StatCard label="Total Earned" value="₹18,400" sub="Lifetime" />
                <StatCard label="Rating" value="4.9" sub="247 reviews" />
                <StatCard label="Availability" value="6 days" sub="This week" />
              </>
            ) : isAdmin ? (
              <>
                <StatCard label="Total Guides" value="4" sub="3 verified" />
                <StatCard label="Active Bookings" value="7" sub="This month" />
                <StatCard label="Revenue" value="₹42,800" sub="This month" />
                <StatCard label="New Users" value="23" sub="Last 7 days" />
              </>
            ) : (
              <>
                <StatCard label="Upcoming" value="2" sub="Bookings" />
                <StatCard label="Completed" value="1" sub="Experiences" />
                <StatCard label="Saved Guides" value="3" sub="Favorites" />
                <StatCard label="Total Spent" value="₹6,200" sub="Lifetime" />
              </>
            )}
          </div>
        </ScrollReveal>

        {/* Bookings table */}
        <ScrollReveal delay={200}>
          <div className="rounded-xl border border-border bg-card/50">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-serif text-lg font-bold text-foreground">
                {isGuide ? "Booking Requests" : isAdmin ? "All Bookings" : "My Bookings"}
              </h2>
              {!isAdmin && (
                <Link
                  href="/guides"
                  className="rounded-lg bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  {isGuide ? "View Profile" : "Book a Guide"}
                </Link>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-5 py-3 text-left font-medium">Booking ID</th>
                    <th className="px-5 py-3 text-left font-medium">{isGuide ? "Visitor" : "Guide"}</th>
                    <th className="px-5 py-3 text-left font-medium">Tour</th>
                    <th className="px-5 py-3 text-left font-medium">Date</th>
                    <th className="px-5 py-3 text-left font-medium">Amount</th>
                    <th className="px-5 py-3 text-left font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="border-b border-border/50 transition-colors hover:bg-secondary/20">
                      <td className="px-5 py-3 font-mono text-xs text-accent">{booking.id}</td>
                      <td className="px-5 py-3 text-foreground">
                        {"guideName" in booking ? booking.guideName : booking.visitorName}
                      </td>
                      <td className="px-5 py-3 text-foreground/70">{booking.tour}</td>
                      <td className="px-5 py-3 text-foreground/70">{booking.date}</td>
                      <td className="px-5 py-3 font-semibold text-foreground">{"₹"}{booking.total.toLocaleString()}</td>
                      <td className="px-5 py-3">
                        <StatusBadge status={booking.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {bookings.length === 0 && (
              <div className="py-12 text-center text-foreground/50">No bookings yet.</div>
            )}
          </div>
        </ScrollReveal>

        {/* Guide-specific: Availability management */}
        {isGuide && (
          <ScrollReveal delay={300}>
            <div className="mt-8 rounded-xl border border-border bg-card/50 p-5">
              <h2 className="mb-4 font-serif text-lg font-bold text-foreground">Availability This Week</h2>
              <div className="flex flex-wrap gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
                  const available = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].includes(day);
                  return (
                    <button
                      key={day}
                      className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                        available
                          ? "border-green-600/30 bg-green-600/10 text-green-400"
                          : "border-border bg-muted/30 text-muted-foreground"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        )}
      </main>
    </div>
  );
}
