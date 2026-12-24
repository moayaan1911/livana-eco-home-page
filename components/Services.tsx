"use client";

import { motion } from "framer-motion";
import { Users, Building2, FileCheck2, Wallet } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Tenant Sourcing & Matching",
    description: "Pre-vetted, qualified tenants matched to properties.",
    gradient: "from-primary-500 to-primary-300",
  },
  {
    icon: Building2,
    title: "Property Management",
    description: "End-to-end upkeep, compliance and coordination.",
    gradient: "from-primary-600 to-primary-400",
  },
  {
    icon: FileCheck2,
    title: "Lease Documentation",
    description: "Transparent agreements with full regulatory compliance.",
    gradient: "from-primary-700 to-primary-500",
  },
  {
    icon: Wallet,
    title: "Rental Finance",
    description: "Flexible solutions reducing tenant deposit burden. Zero-deposit finance coming soon.",
    gradient: "from-primary-500 to-primary-200",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-20 overflow-hidden">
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
            <span className="text-xs font-medium text-foreground/80">What we do</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            End-to-end, <span className="gradient-text">one accountable team</span>.
          </h2>
          <p className="mt-6 text-lg text-foreground/60">
            Livana Eco streamlines property rentals for franchise companies and corporate
            organisations - delivering value to landlords, tenants and corporate clients.
          </p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -5 }}
              className="group relative glass-card rounded-3xl p-7 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/10 transition-all overflow-hidden"
            >
              <div
                className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${s.gradient} opacity-15 rounded-full blur-3xl group-hover:opacity-25 transition-opacity`}
              />
              <div className="relative">
                <div
                  className={`inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br ${s.gradient} items-center justify-center mb-5 shadow-lg shadow-primary-500/30`}
                >
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
                <p className="text-sm text-foreground/60 leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
