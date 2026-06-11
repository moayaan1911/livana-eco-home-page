"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function OGPreviewPage() {
  const [key, setKey] = useState(0);

  const refresh = () => setKey((k) => k + 1);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={refresh}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm transition"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <a
              href="/opengraph-image"
              download="livana-eco-og.png"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-600 text-white text-sm font-medium transition"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
          </div>
        </div>

        {/* Dimensions label */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Open Graph Preview</h1>
          <span className="text-sm text-white/40 font-mono">1200 x 630</span>
        </div>

        {/* Image container */}
        <motion.div
          key={key}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          <img
            src="/opengraph-image"
            alt="Open Graph Preview"
            className="w-full h-auto block"
            style={{ maxWidth: 1200 }}
          />
        </motion.div>

        {/* Scale info */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Facebook</div>
            <div className="text-sm font-medium">1200 x 630</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Twitter</div>
            <div className="text-sm font-medium">1200 x 600</div>
          </div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4">
            <div className="text-xs text-white/40 uppercase tracking-wider mb-1">LinkedIn</div>
            <div className="text-sm font-medium">1200 x 627</div>
          </div>
        </div>

        {/* File path hint */}
        <div className="mt-6 text-center">
          <code className="text-xs text-white/30 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
            app/opengraph-image.tsx
          </code>
        </div>
      </div>
    </main>
  );
}
