"use client";

import { motion } from "framer-motion";
import { Store, Building } from "lucide-react";

const partners = [
  {
    icon: Store,
    title: "For Franchises",
    description:
      "Secure rental solutions with reduced costs and verified tenants enable rapid expansion.",
    points: ["Verified tenant pipeline", "Lower acquisition cost", "Faster outlet roll-out"],
  },
  {
    icon: Building,
    title: "For Corporate Offices",
    description:
      "Simplified workspace sourcing with compliance assurance and flexible lease terms.",
    points: ["Compliance-assured leases", "Flexible terms", "Workspace sourcing end to end"],
  },
];

export default function WhyPartner() {
  return (
    <section id="why" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-50/30 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6">
            <span className="text-xs font-medium text-foreground/80">Why partner with Livana Eco</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            Built for <span className="gradient-text">expansion</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {partners.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-500/10 transition-all"
            >
              <div className="inline-flex w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-300 items-center justify-center mb-5 shadow-lg shadow-primary-500/30">
                <p.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{p.title}</h3>
              <p className="text-foreground/60 leading-relaxed">{p.description}</p>
              <ul className="mt-5 space-y-2">
                {p.points.map((pt) => (
                  <li key={pt} className="text-sm text-foreground/70 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
