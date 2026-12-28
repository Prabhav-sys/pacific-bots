"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import LabScene from "./LabScene";

export default function HomeSplitHero() {
  return (
    <section className="home-split-hero">
      <div className="container split-grid">
        <div className="hero-copy">
          <span className="section-label">
            <span className="status-dot" />
            Robotics · Automation · Applied AI
          </span>

          <h1 className="hero-brand">
            Engineering{" "}
            <span className="hero-gradient-text">autonomous</span> systems
            with clarity.
          </h1>

          <p className="hero-description">
            Pacific Bots is a research-driven robotics lab building calm,
            reliable intelligent machines — from simulation and code to
            real-world motion.
          </p>

          <div className="hero-cta-row">
            <Link href="/blogs" className="btn-primary">
              Explore Research <ArrowRight size={16} />
            </Link>
            <Link href="/tutorials" className="btn-secondary">
              <BookOpen size={16} /> Watch Tutorials
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <div className="hero-stat-value">3D</div>
              <div className="hero-stat-label">Interactive Models</div>
            </div>
            <div>
              <div className="hero-stat-value">AI + ROS</div>
              <div className="hero-stat-label">Applied Stack</div>
            </div>
            <div>
              <div className="hero-stat-value">Open Lab</div>
              <div className="hero-stat-label">Notes & Guides</div>
            </div>
          </div>
        </div>

        <div className="free-3d-stage">
          <div className="stage-hud">
            <span className="stage-pill">PB-01 // UNIT</span>
            <span className="stage-pill">LIVE 3D</span>
          </div>
          <LabScene />
          <span className="stage-hint">Drag to inspect model</span>
        </div>
      </div>
    </section>
  );
}
