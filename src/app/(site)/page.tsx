import Link from "next/link";
import { ArrowRight, Cpu, Layers, PlayCircle } from "lucide-react";
import SplitHero from "@/components/home/HomeSplitHero";
import RobotScene from "@/components/home/RobotScene";
import RecentTimeline from "@/components/home/RecentTimeline";

const PILLARS = [
  {
    icon: Cpu,
    title: "Autonomous Systems",
    description:
      "Kinematics, perception pipelines, sensor fusion, and reliable motion control engineered for real-world environments.",
    href: "/case-studies",
    cta: "View case studies",
  },
  {
    icon: Layers,
    title: "Applied AI Workflows",
    description:
      "Practical machine learning, computer vision, and automation systems that bridge research papers with working hardware.",
    href: "/blogs",
    cta: "Read research notes",
  },
  {
    icon: PlayCircle,
    title: "Video-First Tutorials",
    description:
      "Step-by-step engineering walkthroughs, simulations, and code snippets designed to make complex robotics approachable.",
    href: "/tutorials",
    cta: "Browse tutorials",
  },
];

const GALLERY_ITEMS = [
  { src: "/tech-01.jpg", caption: "Automation Systems" },
  { src: "/tech-02.jpg", caption: "Robotics Engineering" },
  { src: "/tech-03.jpg", caption: "Precision Manufacturing" },
  { src: "/tech-04.jpg", caption: "Industrial Platforms" },
  { src: "/tech-05.jpg", caption: "Applied Intelligence" },
  { src: "/tech-06.jpg", caption: "Research Lab" },
];

export default function HomePage() {
  return (
    <>
      <SplitHero />

      {/* CORE PILLARS */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <span className="section-label">CAPABILITIES</span>
            <h2 className="section-title">
              Built as a knowledge base, not a showcase.
            </h2>
            <p className="section-subtitle">
              Every project, tutorial, and field note is structured to reduce
              complexity and help engineers build dependable systems faster.
            </p>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                  <Link href={pillar.href} className="pillar-link">
                    {pillar.cta} <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECONDARY 3D PLATFORM SHOWCASE */}
      <section className="section-block">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="section-label">ENGINEERING PLATFORM</span>
              <h2 className="hero-title">
                A place to learn{" "}
                <span style={{ color: "var(--accent)" }}>AI</span>,{" "}
                <span style={{ color: "var(--accent-secondary)" }}>
                  automation
                </span>{" "}
                and robotics.
              </h2>
              <p className="hero-desc">
                Robotics and automation are reshaping manufacturing,
                healthcare, and intelligent infrastructure. We document
                practical learning — from daily lab experiments to long-form
                case studies, code, and interactive 3D simulations.
              </p>

              <div className="tech-tags">
                <span className="tech-tag">Kinematics</span>
                <span className="tech-tag">Computer Vision</span>
                <span className="tech-tag">Embedded Systems</span>
                <span className="tech-tag">Simulation</span>
                <span className="tech-tag">Automation</span>
              </div>

              <Link href="/about" className="btn-secondary">
                About the lab <ArrowRight size={16} />
              </Link>
            </div>

            <div className="secondary-robot-stage">
              <div className="stage-hud">
                <span className="stage-pill">PB-02 // PROTOTYPE</span>
                <span className="stage-pill">INTERACTIVE</span>
              </div>
              <RobotScene url="/models/robot-02.glb" />
              <span className="stage-hint">Orbit to explore</span>
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL LAB GALLERY */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <span className="section-label">IN THE LAB</span>
            <h2 className="section-title">Systems & focus areas</h2>
            <p className="section-subtitle">
              A glimpse into the disciplines that power Pacific Bots — hardware,
              simulation, perception, and industrial automation.
            </p>
          </div>

          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item) => (
              <div key={item.src} className="gallery-card">
                <img src={item.src} alt={item.caption} />
                <div className="gallery-overlay">
                  <span className="gallery-caption">{item.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT UPDATES TIMELINE */}
      <div className="container">
        <RecentTimeline />
      </div>

      {/* CLOSING CTA */}
      <div className="container">
        <section className="cta-banner">
          <span className="section-label">COLLABORATE</span>
          <h2>Ready to build something intelligent?</h2>
          <p>
            Whether you are exploring robotics research, seeking automation
            guidance, or looking to collaborate — reach out to our lab.
          </p>
          <div className="cta-banner-actions">
            <Link href="/contact" className="btn-primary">
              Start a Conversation <ArrowRight size={16} />
            </Link>
            <Link href="/case-studies" className="btn-secondary">
              Explore Case Studies
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
