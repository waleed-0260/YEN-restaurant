"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface ReservationFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

export function ReservationForm({ compact = false, onSuccess }: ReservationFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8"
      >
        <div className="text-yen-gold text-4xl mb-4">✦</div>
        <h3 className="font-display text-2xl text-yen-ivory mb-3">
          Request Received
        </h3>
        <p className="text-yen-ivory/60 text-sm max-w-sm mx-auto">
          Thank you. Our team will confirm your reservation within 24 hours. We look forward to welcoming you to YEN.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-4" : "space-y-5"}>
      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-5"}>
        <div>
          <label htmlFor="res-name" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Full Name *
          </label>
          <input
            id="res-name"
            name="name"
            type="text"
            required
            className="w-full bg-white/5 border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm placeholder:text-yen-ivory/30 focus:outline-none focus:border-yen-gold/60 transition-colors"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="res-email" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Email *
          </label>
          <input
            id="res-email"
            name="email"
            type="email"
            required
            className="w-full bg-white/5 border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm placeholder:text-yen-ivory/30 focus:outline-none focus:border-yen-gold/60 transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>
      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-5"}>
        <div>
          <label htmlFor="res-phone" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Phone *
          </label>
          <input
            id="res-phone"
            name="phone"
            type="tel"
            required
            className="w-full bg-white/5 border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm placeholder:text-yen-ivory/30 focus:outline-none focus:border-yen-gold/60 transition-colors"
            placeholder="+60 12-345 6789"
          />
        </div>
        <div>
          <label htmlFor="res-date" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Preferred Date *
          </label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            className="w-full bg-white/5 border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm focus:outline-none focus:border-yen-gold/60 transition-colors"
          />
        </div>
      </div>
      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-5"}>
        <div>
          <label htmlFor="res-time" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Preferred Time *
          </label>
          <select
            id="res-time"
            name="time"
            required
            className="w-full bg-yen-ink border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm focus:outline-none focus:border-yen-gold/60 transition-colors"
          >
            <option value="">Select time</option>
            <option>11:30am (Brunch)</option>
            <option>12:00pm (Lunch)</option>
            <option>12:30pm (Lunch)</option>
            <option>1:00pm (Lunch)</option>
            <option>2:00pm (Lunch)</option>
            <option>6:00pm (Dinner)</option>
            <option>6:30pm (Dinner)</option>
            <option>7:00pm (Dinner)</option>
            <option>7:30pm (Dinner)</option>
            <option>8:00pm (Dinner)</option>
            <option>8:30pm (Dinner)</option>
            <option>9:00pm (Dinner)</option>
          </select>
        </div>
        <div>
          <label htmlFor="res-guests" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
            Number of Guests *
          </label>
          <select
            id="res-guests"
            name="guests"
            required
            className="w-full bg-yen-ink border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm focus:outline-none focus:border-yen-gold/60 transition-colors"
          >
            <option value="">Select guests</option>
            {[...Array(9)].map((_, i) => (
              <option key={i + 2} value={i + 2}>{i + 2} guests</option>
            ))}
            <option value="11+">11+ guests — please call us</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="res-occasion" className="block text-xs tracking-[0.12em] uppercase text-yen-gold mb-2">
          Occasion / Special Requests
        </label>
        <textarea
          id="res-occasion"
          name="occasion"
          rows={compact ? 3 : 4}
          className="w-full bg-white/5 border border-yen-gold/20 rounded-sm px-4 py-3 text-yen-ivory text-sm placeholder:text-yen-ivory/30 focus:outline-none focus:border-yen-gold/60 transition-colors resize-none"
          placeholder="Birthday, anniversary, dietary requirements, private dining inquiry..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-yen-crimson hover:bg-yen-crimson-light disabled:opacity-60 text-yen-ivory font-semibold tracking-[0.15em] uppercase text-sm transition-colors duration-200 rounded-sm"
      >
        {loading ? "Sending Request…" : "Request Reservation"}
      </button>
      <p className="text-yen-ivory/30 text-xs text-center">
        Our team will confirm within 24 hours. For urgent bookings, call{" "}
        <a href="tel:+60327868888" className="text-yen-gold hover:underline">
          +603 2786 8888
        </a>
      </p>
    </form>
  );
}
