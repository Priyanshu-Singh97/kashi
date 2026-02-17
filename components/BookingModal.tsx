"use client";

import { useState } from "react";
import Image from "next/image";
import type { Guide, TourType } from "@/lib/types";

const tourTypes: TourType[] = [
  "Heritage Walk",
  "Food Trail",
  "Spiritual Tour",
  "Photography Walk",
  "Night Exploration",
  "Boat Ride & Ghats",
];

const timeSlots = [
  "5:00 AM - Early Morning",
  "8:00 AM - Morning",
  "11:00 AM - Late Morning",
  "2:00 PM - Afternoon",
  "5:00 PM - Evening",
  "7:00 PM - Night",
];

interface BookingModalProps {
  guide: Guide;
  onClose: () => void;
}

export function BookingModal({ guide, onClose }: BookingModalProps) {
  const [step, setStep] = useState<"details" | "payment" | "confirmed">("details");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tourType, setTourType] = useState<string>("");
  const [duration, setDuration] = useState(2);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const totalPrice = guide.pricePerHour * duration;

  const canProceed = date && time && tourType && name && email;

  const handlePayment = () => {
    setStep("confirmed");
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative mx-4 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 text-foreground/50 transition-colors hover:text-foreground"
          aria-label="Close booking"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>

        {/* Guide header */}
        <div className="flex items-center gap-4 border-b border-border bg-secondary/30 px-6 py-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image src={guide.image} alt={guide.name} fill className="object-cover" sizes="48px" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-foreground">{guide.name}</h3>
            <p className="text-xs text-muted-foreground">{"₹"}{guide.pricePerHour}/hour</p>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-2 px-6 pt-4">
          {["Details", "Payment", "Confirmed"].map((label, i) => {
            const stepNames = ["details", "payment", "confirmed"];
            const currentIdx = stepNames.indexOf(step);
            const isActive = i <= currentIdx;
            return (
              <div key={label} className="flex flex-1 items-center gap-2">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    isActive ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {i < currentIdx ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`text-xs ${isActive ? "text-foreground" : "text-muted-foreground"}`}>{label}</span>
                {i < 2 && <div className={`h-px flex-1 ${isActive ? "bg-accent/50" : "bg-border"}`} />}
              </div>
            );
          })}
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-6 py-5">
          {step === "details" && (
            <div className="flex flex-col gap-4">
              {/* Name */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Your Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none"
                />
              </div>
              {/* Email */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none"
                />
              </div>
              {/* Tour type */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Type of Exploration</label>
                <div className="flex flex-wrap gap-2">
                  {tourTypes
                    .filter((t) => guide.specialization.includes(t))
                    .map((type) => (
                      <button
                        key={type}
                        onClick={() => setTourType(type)}
                        className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                          tourType === type
                            ? "border-accent bg-accent/20 text-accent"
                            : "border-border bg-muted/30 text-foreground/60 hover:border-accent/30"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                </div>
              </div>
              {/* Date */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 text-sm text-foreground focus:border-accent/50 focus:outline-none [color-scheme:dark]"
                />
              </div>
              {/* Time */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">Preferred Time</label>
                <div className="grid grid-cols-2 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setTime(slot)}
                      className={`rounded-lg border px-3 py-2 text-xs transition-all ${
                        time === slot
                          ? "border-accent bg-accent/20 text-accent"
                          : "border-border bg-muted/30 text-foreground/60 hover:border-accent/30"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
              {/* Duration */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-foreground/70">
                  Duration: {duration} hour{duration > 1 ? "s" : ""}
                </label>
                <input
                  type="range"
                  min={1}
                  max={8}
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>1 hr</span>
                  <span>8 hrs</span>
                </div>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div className="flex flex-col gap-5">
              {/* Summary */}
              <div className="rounded-xl border border-border bg-secondary/30 p-4">
                <h4 className="mb-3 text-sm font-semibold text-foreground">Booking Summary</h4>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Guide</span>
                    <span className="text-foreground">{guide.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Tour</span>
                    <span className="text-foreground">{tourType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Date</span>
                    <span className="text-foreground">{date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Time</span>
                    <span className="text-foreground">{time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Duration</span>
                    <span className="text-foreground">{duration} hours</span>
                  </div>
                  <div className="mt-2 flex justify-between border-t border-border pt-2">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-lg font-bold text-accent">{"₹"}{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Simulated payment */}
              <div className="rounded-xl border border-border bg-secondary/30 p-4">
                <h4 className="mb-3 text-sm font-semibold text-foreground">Payment Method</h4>
                <div className="flex flex-col gap-3">
                  {["UPI / Google Pay", "Credit / Debit Card", "Net Banking"].map((method) => (
                    <label key={method} className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-foreground/80 transition-colors hover:border-accent/30">
                      <input type="radio" name="payment" className="accent-accent" defaultChecked={method === "UPI / Google Pay"} />
                      {method}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === "confirmed" && (
            <div className="flex flex-col items-center gap-4 py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-600/20">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M20 6 9 17l-5-5"/></svg>
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground">Booking Confirmed!</h3>
              <p className="text-sm leading-relaxed text-foreground/60">
                Your experience with <span className="font-semibold text-accent">{guide.name}</span> has been booked.
                A confirmation email has been sent to <span className="font-semibold text-foreground/80">{email}</span>.
              </p>
              <div className="mt-2 w-full rounded-xl border border-border bg-secondary/30 p-4 text-left">
                <div className="flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Booking ID</span>
                    <span className="font-mono text-xs text-accent">KSH-{Date.now().toString(36).toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">{tourType}</span>
                    <span className="text-foreground">{date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Amount Paid</span>
                    <span className="font-bold text-accent">{"₹"}{totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between border-t border-border px-6 py-4">
          {step === "details" && (
            <>
              <button onClick={onClose} className="text-sm text-foreground/50 transition-colors hover:text-foreground">
                Cancel
              </button>
              <button
                disabled={!canProceed}
                onClick={() => setStep("payment")}
                className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/80 disabled:opacity-40"
              >
                Continue to Payment
              </button>
            </>
          )}
          {step === "payment" && (
            <>
              <button onClick={() => setStep("details")} className="text-sm text-foreground/50 transition-colors hover:text-foreground">
                Back
              </button>
              <button
                onClick={handlePayment}
                className="rounded-lg bg-green-600 px-6 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-green-700"
              >
                Pay {"₹"}{totalPrice.toLocaleString()}
              </button>
            </>
          )}
          {step === "confirmed" && (
            <button
              onClick={onClose}
              className="ml-auto rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent/80"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
