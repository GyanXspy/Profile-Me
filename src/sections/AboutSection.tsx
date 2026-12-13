import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import {
  ABOUT_DECORATIONS,
  CERTIFICATIONS,
  EDUCATION,
  PERSONAL_INFO,
} from '../data/portfolio';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden bg-[#0C0C0C]"
    >
      {/* Four Corner 3D Decorative Elements */}
      <div className="pointer-events-none select-none absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-85">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src={ABOUT_DECORATIONS.moon}
            alt=""
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none select-none absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] opacity-85">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src={ABOUT_DECORATIONS.object3d}
            alt=""
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none select-none absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] opacity-85">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src={ABOUT_DECORATIONS.lego}
            alt=""
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      <div className="pointer-events-none select-none absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] opacity-85">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src={ABOUT_DECORATIONS.group3d}
            alt=""
            className="w-full h-auto object-contain"
          />
        </FadeIn>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={PERSONAL_INFO.aboutParagraph}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[580px]"
          />
        </div>

        {/* Education & Achievements Grid */}
        <FadeIn delay={0.2} y={25} className="w-full max-w-3xl mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212]/80 backdrop-blur-sm p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#BBCCD7] mb-3">
                <GraduationCap className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-semibold">
                  Education
                </span>
              </div>
              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-[#D7E2EA]/30 pl-3">
                    <p className="text-sm font-medium text-[#D7E2EA]">{edu.degree}</p>
                    <p className="text-xs text-[#D7E2EA]/70">{edu.institution}</p>
                    <p className="text-xs text-[#BBCCD7] mt-0.5">
                      {edu.metric} &bull; {edu.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121212]/80 backdrop-blur-sm p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-[#BBCCD7] mb-3">
                <Award className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-semibold">
                  Certifications &amp; Achievements
                </span>
              </div>
              <div className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} className="border-l-2 border-[#D7E2EA]/30 pl-3">
                    <p className="text-sm font-medium text-[#D7E2EA]">
                      {cert.title} <span className="text-[#BBCCD7]">({cert.year})</span>
                    </p>
                    <p className="text-xs text-[#D7E2EA]/70 leading-relaxed mt-0.5">
                      {cert.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.3} y={20}>
            <ContactButton href="#contact" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
