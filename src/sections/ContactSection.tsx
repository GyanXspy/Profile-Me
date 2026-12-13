import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { PERSONAL_INFO } from '../data/portfolio';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 pb-12"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-10">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 110px)' }}
          >
            Let&rsquo;s Connect
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={20} className="w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full text-left">
            <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-5 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between text-[#BBCCD7]">
                <Mail className="w-5 h-5" />
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-white transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-sm font-medium text-[#D7E2EA] break-all hover:underline"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>

            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/[^+\d]/g, '')}`}
              className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-5 flex flex-col justify-between gap-3 hover:border-[#D7E2EA]/50 transition-colors"
            >
              <Phone className="w-5 h-5 text-[#BBCCD7]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">Phone</p>
                <p className="text-sm font-medium text-[#D7E2EA] mt-0.5">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-5 flex flex-col justify-between gap-3 hover:border-[#D7E2EA]/50 transition-colors"
            >
              <Linkedin className="w-5 h-5 text-[#BBCCD7]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">LinkedIn</p>
                <p className="text-sm font-medium text-[#D7E2EA] mt-0.5">
                  Gyana Ranjan Patra
                </p>
              </div>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212] p-5 flex flex-col justify-between gap-3 hover:border-[#D7E2EA]/50 transition-colors"
            >
              <Github className="w-5 h-5 text-[#BBCCD7]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">GitHub</p>
                <p className="text-sm font-medium text-[#D7E2EA] mt-0.5">@GyanXspy</p>
              </div>
            </a>
          </div>
        </FadeIn>

        <div className="w-full pt-8 border-t border-[#D7E2EA]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs uppercase tracking-widest text-[#D7E2EA]/50">
          <span>{PERSONAL_INFO.fullName}</span>
          <span>{PERSONAL_INFO.roleTitle} &bull; Bhubaneswar, India</span>
        </div>
      </div>
    </footer>
  );
};
