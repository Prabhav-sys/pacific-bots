import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";

export default async function CaseStudiesPage() {
  const { data } = await supabase
    .from("case_studies")
    .select("id, title, summary, cover_image, document_url, created_at")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  return (
    <div className="page-wrapper">
      <header className="page-header-wide">
        <span className="section-label">CASE STUDIES</span>
        <h1 className="page-title">Applied engineering outcomes</h1>
        <p className="page-subtitle">
          Deep dives into real-world robotics deployments, automation
          architectures, and measurable results.
        </p>
      </header>

      {data && data.length > 0 ? (
        <section className="case-grid">
          {data.map((c) => (
            <article key={c.id} className="case-card">
              {c.cover_image && (
                <div className="case-cover">
                  <img src={c.cover_image} alt={c.title} />
                </div>
              )}

              <div className="case-body">
                <span className="case-date">
                  {new Date(c.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>

                <h3 className="case-title">{c.title}</h3>

                {c.summary && (
                  <p className="case-summary">{c.summary}</p>
                )}

                {c.document_url && (
                  <a
                    href={c.document_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-cta"
                  >
                    View case study <ArrowRight size={15} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="empty-state">
          <h3>No case studies published yet</h3>
          <p>
            Documented engineering builds and deployment reports will appear
            here shortly.
          </p>
          <Link href="/contact" className="btn-secondary">
            Discuss a project
          </Link>
        </div>
      )}
    </div>
  );
}
