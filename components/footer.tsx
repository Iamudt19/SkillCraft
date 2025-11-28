import Link from "next/link"
import { GithubIcon, LinkedinIcon, TwitterIcon, MailIcon } from "./icons"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand section */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-4">Minimal Studio</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Creating beautiful digital experiences with clean design and thoughtful engineering.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg hover:bg-card transition-colors">
                <div className="w-[18px] h-[18px] text-muted-foreground hover:text-foreground transition-colors">
                  <GithubIcon />
                </div>
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-card transition-colors">
                <div className="w-[18px] h-[18px] text-muted-foreground hover:text-foreground transition-colors">
                  <LinkedinIcon />
                </div>
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-card transition-colors">
                <div className="w-[18px] h-[18px] text-muted-foreground hover:text-foreground transition-colors">
                  <TwitterIcon />
                </div>
              </a>
              <a href="#" className="p-2 rounded-lg hover:bg-card transition-colors">
                <div className="w-[18px] h-[18px] text-muted-foreground hover:text-foreground transition-colors">
                  <MailIcon />
                </div>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground text-sm">
                Email:{" "}
                <a href="mailto:hello@minimal.com" className="hover:text-foreground transition-colors">
                  hello@minimal.com
                </a>
              </li>
              <li className="text-muted-foreground text-sm">Based in: New York, NY</li>
              <li className="text-muted-foreground text-sm">Available for projects worldwide</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">© {currentYear} Minimal Studio. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Privacy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
