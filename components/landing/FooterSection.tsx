import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

import { Logo } from "@/components/Logo";
import { footerLinks, socialLinks } from "@/data/footer";
import { siteConfig } from "@/lib/site-config";

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#060914]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
          <div className="space-y-3 lg:max-w-sm">
            <Logo />
            <p className="max-w-sm text-sm text-slate-400">
              Real-time media infrastructure: ready-to-use blocks for video, audio, and async AI.
            </p>
            <div className="flex items-center gap-3 text-slate-300">
              {socialLinks.map((link) => {
                const Icon =
                  link.label === "X" ? FaXTwitter : link.label === "GitHub" ? FaGithub : FaLinkedinIn;
                return (
                  <a
                    key={link.label}
                    aria-label={link.label}
                    href={link.href}
                    className="rounded-full border border-white/12 bg-white/5 p-2 transition hover:border-sky-300/50 hover:bg-sky-500/10"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid flex-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {footerLinks.map((section) => (
              <div key={section.title} className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{section.title}</p>
                <div className="space-y-1 text-sm text-slate-300">
                  {section.links.map((link) => (
                    <a key={link.href} href={link.href} className="block text-slate-300 transition hover:text-white">
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-white/8 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
