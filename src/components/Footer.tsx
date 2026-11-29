import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData.ts';
import { WhatsAppLogo, YouTubeLogo, InstagramLogo } from './SocialIcons.tsx';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070B14] border-t border-white/10 py-10 text-slate-400">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-md bg-[#2563EB] text-white flex items-center justify-center font-bold text-[10px]">
            VG
          </span>
          <span className="font-semibold text-white">Vaibhav Garad</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Website Developer (50+ Businesses Served)</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
            title="Chat on WhatsApp"
          >
            <WhatsAppLogo className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={PERSONAL_INFO.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube @miniaiyt"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
            title="YouTube @miniaiyt"
          >
            <YouTubeLogo className="w-4 h-4" />
            <span>@miniaiyt</span>
          </a>

          <a
            href={PERSONAL_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @v4ibhav_x14"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors"
            title="Instagram @v4ibhav_x14"
          >
            <InstagramLogo className="w-4 h-4" />
            <span>@v4ibhav_x14</span>
          </a>

          <p className="hidden lg:block ml-1">© 2026 Vaibhav Garad.</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
