import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/diet", label: "Diet" },
  { href: "/home-exercise", label: "Home Exercise" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
        <div>
          <h3 className="font-heading text-gold-400 text-lg font-semibold mb-3">
            Wellness Coach Jyoti
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering you to live a healthier, stronger, and happier life through
            personalized fitness and nutrition.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-widest">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2 list-none">
            {quickLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-gray-400 text-sm hover:text-gold-400 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-widest">
            Connect
          </h4>
          <p className="text-gray-400 text-sm mb-1">📍 India</p>
          <p className="text-gray-400 text-sm mb-4">📧 Email coming soon</p>
          <Link
            href="/contact"
            className="inline-block px-5 py-2 bg-gold-500 text-black text-sm font-semibold rounded-full hover:bg-gold-400 transition-colors"
          >
            Book a Session
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4">
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} Wellness Coach Jyoti. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
