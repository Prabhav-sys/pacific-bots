import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo">
              <Image
                src="/logo-01.png"
                alt="Pacific Bots"
                width={34}
                height={34}
                className="logo-img"
              />
              <span>Pacific Bots</span>
            </Link>
            <p>
              A research-driven robotics lab focused on calm, reliable
              autonomous systems — documenting experiments, tutorials, and
              real-world engineering case studies.
            </p>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blogs">Blogs & Research</Link></li>
              <li><Link href="/tutorials">Tutorials</Link></li>
              <li><Link href="/case-studies">Case Studies</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Lab</h4>
            <ul>
              <li><Link href="/about">About Pacific Bots</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/auth">Member Sign In</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li>
                <a href="mailto:pacificbotsofficial@gmail.com">
                  pacificbotsofficial@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/prashant._.kumar15/?utm_source=ig_web_button_share_sheet"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Pacific Bots. All rights reserved.</p>
          <p>Robotics · Automation · Applied Intelligence</p>
        </div>
      </div>
    </footer>
  );
}
