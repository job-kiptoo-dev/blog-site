
import heroImage from "@/assets/hero-africa.jpg";
import Image from "next/image";

interface FeaturedArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

const featuredArticle: FeaturedArticle = {
  id: "1",
  title: "A 32-Year-Old with Master's Degree Quit Top Job to Pioneer Climate-Smart Agriculture in Kenya's Arid Lands",
  excerpt: "Meet the visionary entrepreneur transforming drought-stricken regions into thriving agricultural hubs through innovative technology and sustainable practices.",
  category: "Agriculture",
  author: "AOG Editorial",
  date: "Jan 15, 2026",
  readTime: "8 min read",
};

export function HeroSection() {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt="African savanna at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative container h-full min-h-[70vh] lg:min-h-[80vh] flex items-end pb-12 lg:pb-20">
        <div className="max-w-3xl animate-fade-up">
          {/* Category Badge */}
          <span className="inline-block px-4 py-1.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full mb-6">
            {featuredArticle.category}
          </span>

          {/* Title */}
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary-foreground leading-tight mb-6 text-balance">
            {featuredArticle.title}
          </h2>

          {/* Excerpt */}
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl font-body leading-relaxed">
            {featuredArticle.excerpt}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-primary-foreground/70 font-body">
            <span className="font-medium text-primary-foreground">
              {featuredArticle.author}
            </span>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/50" />
            <span>{featuredArticle.date}</span>
            <span className="w-1 h-1 rounded-full bg-primary-foreground/50" />
            <span>{featuredArticle.readTime}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
