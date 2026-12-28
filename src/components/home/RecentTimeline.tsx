"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

type Post = {
  id: string;
  title: string;
  slug?: string | null;
  type: "blog" | "tutorial" | "case-study";
  created_at: string;
};

function getPostHref(post: Post) {
  if (post.type === "blog") {
    return post.slug ? `/blogs/${post.slug}` : "/blogs";
  }
  if (post.type === "tutorial") {
    return "/tutorials";
  }
  return "/case-studies";
}

export default function RecentContentTimeline() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase
      .from("posts")
      .select("id, title, slug, type, created_at")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(5)
      .then(({ data }) => {
        if (data) setPosts(data as Post[]);
        setLoaded(true);
      });
  }, []);

  return (
    <section className="timeline">
      <div className="section-header">
        <span className="section-label">LAB LOGBOOK</span>
        <h2 className="section-title">Recent updates</h2>
        <p className="section-subtitle">
          Latest research notes, published tutorials, and engineering
          milestones from Pacific Bots.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="timeline-track">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={getPostHref(post)}
              className="timeline-entry"
            >
              <div className="timeline-meta">
                <time>
                  {new Date(post.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <span className="timeline-type">
                  {post.type.replace("-", " ")}
                </span>
              </div>

              <div className="timeline-card-body">
                <h3 className="timeline-title">{post.title}</h3>
                <ArrowRight size={18} className="timeline-arrow" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        loaded && (
          <div className="empty-state">
            <h3>Lab logbook is warming up</h3>
            <p>
              New research notes, robotics builds, and tutorials will appear
              here as soon as they are published.
            </p>
            <Link href="/about" className="btn-secondary">
              Learn about our lab
            </Link>
          </div>
        )
      )}
    </section>
  );
}
