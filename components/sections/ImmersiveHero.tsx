"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Play } from "lucide-react";

export function ImmersiveHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawY, { stiffness: 85, damping: 18 });
  const rotateY = useSpring(rawX, { stiffness: 85, damping: 18 });

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set(((event.clientX - rect.left) / rect.width - 0.5) * 13);
    rawY.set(((event.clientY - rect.top) / rect.height - 0.5) * -11);
  }

  function resetTilt() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <motion.div className="hero-kicker">
          <span className="status-dot" />
          AI growth partner · Nepal / Worldwide
        </motion.div>
        <motion.h1 id="hero-title">
          Turn attention into <span>measurable momentum.</span>
        </motion.h1>
        <motion.p>
          I design intelligent marketing systems that connect strategy, creative, paid media, and automation—so your business grows with clarity, not guesswork.
        </motion.p>
        <motion.div className="hero-actions">
          <Link className="button primary" href="/contact">Start a project <ArrowUpRight size={18} /></Link>
          <a className="button text-button" href="#work"><Play size={15} fill="currentColor" /> Explore the work</a>
        </motion.div>
        <div className="hero-proof" aria-label="Core capabilities">
          <div><strong>Strategy</strong><span>Built around your market</span></div>
          <div><strong>Creative</strong><span>Designed to earn attention</span></div>
          <div><strong>Systems</strong><span>Optimized to compound</span></div>
        </div>
      </div>

      <motion.div
        ref={stageRef}
        className="scene-stage"
        aria-label="Interactive three-dimensional marketing intelligence visualization"
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
        style={{ rotateX, rotateY }}
      >
        <div className="scene-glow" />
        <div className="scene-grid" />
        <div className="orbit orbit-one"><i /><i /><i /></div>
        <div className="orbit orbit-two"><i /><i /></div>
        <div className="core-sphere">
          <div className="portrait-aura" />
          <Image
            className="core-portrait"
            src="/images/bhim-hero-3d.png"
            alt="Bhim Tamang, AI marketing strategist"
            width={1257}
            height={1257}
            unoptimized
            priority
          />
          <div className="core-noise" />
        </div>
        <div className="float-card signal-card">
          <span className="card-label">Signal strength</span>
          <strong>High intent</strong>
          <div className="signal-bars"><i /><i /><i /><i /><i /></div>
        </div>
        <div className="float-card velocity-card">
          <span className="card-label">Campaign velocity</span>
          <strong>+ momentum</strong>
          <ArrowDownRight size={19} />
        </div>
        <div className="float-card system-card">
          <span className="live-pulse" />
          System online
        </div>
        <span className="particle p1" /><span className="particle p2" /><span className="particle p3" /><span className="particle p4" />
      </motion.div>
    </section>
  );
}
