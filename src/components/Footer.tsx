import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl text-text-primary mb-4">
              Jeevam
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Visual storytelling from the wild. Where nature speaks through the
              lens and every frame carries a story worth preserving.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-text-secondary mb-4">
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              {[
                { href: "/gallery", label: "Gallery" },
                { href: "/stories", label: "Stories" },
                { href: "/village", label: "Village" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-secondary hover:text-accent transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-widest uppercase text-text-secondary mb-4">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:vennamallamanojkumar@gmail.com"
                className="text-sm text-text-secondary hover:text-accent transition-colors duration-300"
              >
                vennamallamanojkumar@gmail.com
              </a>
              <a
                href="https://www.instagram.com/vennamalla__manojkumar?igsh=OHZ2OHIwbzAwMjBj"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-accent transition-colors duration-300"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} Jeevam by Vennamalla Manoj Kumar. All rights reserved.
          </p>
          <p className="text-xs text-text-secondary">
            Made with reverence for the wild.
          </p>
        </div>
      </div>
    </footer>
  );
}
