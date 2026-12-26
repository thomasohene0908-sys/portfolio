"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type Project = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  video: string;
  poster?: string;
  orientation: "landscape" | "portrait";
};

const projects: Project[] = [
  {
    id: "noodles-king",
    title: "Noodles King",
    subtitle: "Featured Client Project - Video Walkthrough",
    description: "High-performance digital restaurant platform with custom UI micro-interactions, full menu visualization, and seamless mobile-responsive checkout.",
    tags: ["Live Client", "Next.js", "Tailwind CSS", "Framer Motion"],
    video: "/videos/noodles-king.mp4",
    poster: "/projects/noodles-king.jpg",
    orientation: "landscape",
  },
  {
    id: "tibus-collection",
    title: "Tibu's Collection",
    subtitle: "Live Client Project - Mobile Walkthrough",
    description: "A men's streetwear storefront for a real shop in Community 2, Tema. CMS-backed catalog, a working cart, and WhatsApp ordering built in.",
    tags: ["Live Client", "Next.js", "Sanity CMS", "Tailwind CSS"],
    video: "/videos/tibus-collection.mp4",
    orientation: "portrait",
  },
];

function WorkItem({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPortrait = project.orientation === "portrait";

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`group relative rounded-3xl bg-zinc-950/80 border border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.8)] ${
        isPortrait ? "max-w-sm mx-auto" : "max-w-5xl mx-auto"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-zinc-900 ${
          isPortrait ? "aspect-[9/19.5]" : "aspect-video md:aspect-[21/9]"
        }`}
      >
        <video
          src={isInView ? project.video : undefined}
          poster={project.poster}
          preload="none"
          autoPlay={isInView}
          loop
          muted
          playsInline
          onTimeUpdate={(e) => {
            if (!isPortrait && e.currentTarget.currentTime >= 10) {
              e.currentTarget.currentTime = 0;
            }
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-95 group-hover:opacity-100"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />

        <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-emerald-300 tracking-wider uppercase">
            {project.subtitle}
          </span>
        </div>
      </div>

      <div className="p-8 md:p-10 bg-gradient-to-b from-zinc-950/50 to-black">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h3 className="text-3xl font-extrabold text-white group-hover:text-emerald-400 transition-colors">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <p className="text-zinc-400 text-sm md:text-base max-w-3xl leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}

export function Work() {
  return (
    <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20 inline-block mb-3">
          Portfolio Showcase
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
          Selected Work
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base">
          Video demonstrations of real client builds, from full platforms to mobile storefronts.
        </p>
      </div>

      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <WorkItem key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}