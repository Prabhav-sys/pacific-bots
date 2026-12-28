import "@/styles/blog-read.css";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  const { data: blogs } = await supabase
    .from("posts")
    .select("id, title, slug, created_at")
    .eq("type", "blog")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  return (
    <div className="page-wrapper">
      <header className="page-header-wide">
        <span className="section-label">BLOGS & RESEARCH</span>
        <h1 className="page-title">Research notes & writings</h1>
        <p className="page-subtitle">
          Calm, engineering-first notes on robotics, AI, automation, and
          autonomous systems.
        </p>
      </header>

      {blogs && blogs.length > 0 ? (
        <section className="case-grid">
          {blogs.map((blog) => (
            <article key={blog.id} className="case-card">
              <div className="case-body">
                <span className="case-date">
                  {new Date(blog.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>

                <h3 className="case-title">{blog.title}</h3>

                <Link href={`/blogs/${blog.slug}`} className="case-cta">
                  Read article <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="empty-state">
          <h3>No research notes published yet</h3>
          <p>
            Our first articles on robotics architecture and applied AI are
            currently in preparation. Check back soon.
          </p>
          <Link href="/" className="btn-secondary">
            Back to home
          </Link>
        </div>
      )}
    </div>
  );
}
