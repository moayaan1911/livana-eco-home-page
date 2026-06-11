"use client";

import { motion } from "framer-motion";
import { Search, Users, Home, MessageCircle, UsersRound, Heart } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Find Shared Accommodations",
    description: "Browse available rooms, apartments, and co-living spaces tailored to your budget and city.",
    gradient: "from-primary-500 to-primary-300",
  },
  {
    icon: Users,
    title: "Connect with Roommates",
    description: "Find like-minded housemates based on lifestyle, work schedule, and personal preferences.",
    gradient: "from-primary-600 to-primary-400",
  },
  {
    icon: Home,
    title: "List Your Space",
    description: "Easily create listings and attract verified tenants or compatible roommates in minutes.",
    gradient: "from-primary-700 to-primary-500",
  },
  {
    icon: MessageCircle,
    title: "In-App Messaging",
    description: "Chat securely with potential housemates or landlords before making any decision.",
    gradient: "from-primary-500 to-primary-200",
  },
  {
    icon: UsersRound,
    title: "Create Community",
    description: "Build your own community of trusted housemates, neighbors, and friends within the app.",
    gradient: "from-primary-600 to-primary-300",
  },
  {
    icon: Heart,
    title: "Vibe",
    description: "Send a Vibe to someone interesting - a fun, flirty way to show you would love to live together. No awkward DMs, just a spark. If they Vibe back, you know it's a match.",
    gradient: "from-primary-400 to-primary-100",
  },
];

export default function TenantsSection() {
  return (
    <section id="tenants" className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
            <span className="text-xs font-medium text-foreground/80">For Tenants</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Your perfect home is <span className="gradient-text">one tap away</span>.
          </h2>
          <p className="mt-6 text-lg text-foreground/60">
            Live comfortably with the right people in the right place. Every feature you need,
            none of the drama.
          </p>
        </motion.div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5 }}
              className="group relative glass-card rounded-3xl p-7 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/10 transition-all overflow-hidden"
            >
              <div className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${f.gradient} opacity-15 rounded-full blur-3xl group-hover:opacity-25 transition-opacity`} />
              <div className="relative">
                <div className={`inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} items-center justify-center mb-5 shadow-lg shadow-primary-500/30`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{f.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{f.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
