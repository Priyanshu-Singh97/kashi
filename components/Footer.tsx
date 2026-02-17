"use client";

const quickLinks = [
  { label: "History", href: "#history" },
  { label: "Spiritual Significance", href: "#cultural" },
  { label: "The Unexplored", href: "#unexplored" },
  { label: "Gallery", href: "#gallery" },
  { label: "Local Guides", href: "/guides" },
  { label: "Blog", href: "#blog" },
  { label: "About", href: "#about" },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <span className="font-serif text-2xl font-bold text-accent">
              Kashi
            </span>
            <p className="mt-3 text-sm leading-relaxed text-foreground/60">
              Unveiling the hidden, spiritual, and mysterious layers of one
              of the world{"'"}s oldest living cities. Explore the unexplored
              stories of Varanasi — its sacred temples, forgotten ghats,
              ancient rituals, and living heritage.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground/80">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/50 transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social placeholder */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground/80">
              Connect
            </h4>
            <div className="flex gap-4">
              {["Instagram", "Twitter", "YouTube"].map((platform) => (
                <span
                  key={platform}
                  className="rounded-lg border border-border bg-card/50 px-3 py-2 text-xs text-foreground/50 transition-colors hover:border-accent/30 hover:text-accent"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-foreground/40">
            {`© ${new Date().getFullYear()} Kashi — The Unexplored City. All rights reserved.`}
          </p>
          <button
            onClick={scrollToTop}
            className="rounded-full border border-border px-4 py-2 text-xs text-foreground/50 transition-all hover:border-accent/30 hover:text-accent"
            aria-label="Back to top"
          >
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
