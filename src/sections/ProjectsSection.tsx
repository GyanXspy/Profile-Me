import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface ProjectImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

const ProjectImage: React.FC<ProjectImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  style,
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={handleError}
      className={className}
      style={style}
    />
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32"
    >
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-2xl"
      >
        {/* Top Row: Number, Category + Name + Tech, Action Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 sm:mb-6 md:mb-8">
          <div className="flex items-start sm:items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA] flex-shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 6.5rem)' }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#BBCCD7]/75 font-medium">
                {project.category} &bull; {project.duration}
              </span>
              <h3 className="text-lg sm:text-2xl md:text-3xl font-semibold uppercase tracking-wide text-[#D7E2EA]">
                {project.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#D7E2EA]/75 font-light max-w-2xl leading-snug">
                {project.highlights[0]}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/25 px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 self-start lg:self-center">
            <LiveProjectButton href={project.githubUrl} label="GitHub" />
          </div>
        </div>

        {/* Bottom Row: 40% / 60% Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 md:gap-5">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4 md:gap-5">
            <ProjectImage
              src={project.images.col1Top}
              fallbackSrc={project.fallbackImages?.col1Top}
              alt={`${project.name} architecture preview`}
              className="w-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <ProjectImage
              src={project.images.col1Bottom}
              fallbackSrc={project.fallbackImages?.col1Bottom}
              alt={`${project.name} interface preview`}
              className="w-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <div className="md:col-span-6">
            <ProjectImage
              src={project.images.col2Tall}
              fallbackSrc={project.fallbackImages?.col2Tall}
              alt={`${project.name} showcase`}
              className="w-full h-[210px] md:h-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px]"
              style={{ maxHeight: '590px' }}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        <div className="flex flex-col gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
