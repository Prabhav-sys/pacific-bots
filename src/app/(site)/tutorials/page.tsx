import "@/styles/tutorials.css";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";

function getYouTubeEmbedUrl(url: string | null) {
  if (!url) return null;

  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );

  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default async function TutorialsPage() {
  const { data: tutorials, error } = await supabase
    .from("tutorials")
    .select("id, title, description, youtube_url, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Tutorial fetch error:", error);
  }

  return (
    <div className="page-wrapper">
      <header className="page-header-wide">
        <span className="section-label">LEARN</span>
        <h1 className="page-title">Tutorials</h1>
        <p className="page-subtitle">
          Video-first guides covering robotics engineering, automation
          pipelines, simulation, and applied intelligence.
        </p>
      </header>

      {tutorials && tutorials.length > 0 ? (
        <section className="tutorials-list">
          {tutorials.map((t) => {
            const embedUrl = getYouTubeEmbedUrl(t.youtube_url);

            return (
              <article key={t.id} className="tutorial-card">
                {embedUrl && (
                  <div className="tutorial-video">
                    <iframe
                      src={embedUrl}
                      title={t.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                )}

                <div className="tutorial-info">
                  <span className="case-date">
                    {new Date(t.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <h2>{t.title}</h2>
                  {t.description && (
                    <p className="tutorial-desc">{t.description}</p>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="empty-state">
          <h3>No tutorials published yet</h3>
          <p>
            Hands-on video walkthroughs and lab demos are on the way. Check
            back soon or explore our About page.
          </p>
          <Link href="/about" className="btn-secondary">
            About Pacific Bots
          </Link>
        </div>
      )}
    </div>
  );
}
