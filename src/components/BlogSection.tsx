/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ArrowLeft, Clock, User, Tag, ArrowRight, Share2 } from "lucide-react";
import { BlogArticle } from "../types";

interface BlogSectionProps {
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function BlogSection({ showToast }: BlogSectionProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const articles: BlogArticle[] = [
    {
      id: "art-best-generator",
      title: "The Ultimate Guide to AI Logo Generators in 2026",
      slug: "best-ai-logo-generator-guide",
      summary: "Understand the technology driving modern brand generation, how neural networks model SVG path glyphs, and what sets elite SaaS options apart.",
      date: "July 10, 2026",
      readTime: "6 min read",
      author: "Marcus Aurelius",
      authorRole: "Principal Brand Strategist",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      tags: ["AI Tools", "Branding Core", "Next.js"],
      content: `
        AI design tools have evolved rapidly. In 2026, standard static templates feel archaic. Leading co-founders and design teams rely on vector compile synthesis to secure scalable branding assets instantly.

        ### Why SVG Paths Matter Over PNG Rasters
        Standard pixel graphics lose definition when scaled for billboards, merchandise, or responsive high-dpi mobile headers. Infinitely scalable vector graphics (SVGs) avoid rasterization distortion completely. Our dual compile system writes geometric node curves directly in real-time.

        ### Setting Clear Brand Parameters
        An AI model is only as smart as the criteria provided:
        1. **Define Core Slogans**: Subtitles dictate the lower balance limits of modern logo designs.
        2. **Align Colors Mindfully**: Select corporate blues to capture reliability, or luxury gold to establish fine high-class authority.
        3. **Refine Shape Boundaries**: Halo rings wrap visual elements cleanly while tech hexagons convey cryptographic node connectivity.
      `
    },
    {
      id: "art-trends",
      title: "Logo Design Trends Driving Modern SaaS Startups",
      slug: "logo-design-trends-saas",
      summary: "Explore the aesthetic shifts toward brutalist wireframes, high-contrast typography, and glowing neon blurs in SaaS products.",
      date: "July 04, 2026",
      readTime: "5 min read",
      author: "Elena Vance",
      authorRole: "Lead UX Architect",
      category: "Design",
      image: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
      tags: ["Branding Trends", "Typography", "Glassmorphism"],
      content: `
        Today's elite interfaces require modern logos that feel native to glassmorphic dark-mode dashboards. Here is what's trending:

        ### 1. High-Contrast Dual Gradients
        Overlapping royal blue-to-cyan or magenta-to-pink gradients create a visual offset that stands out on deep slate canvases.
        
        ### 2. Geometric Shape Boundaries
        By surrounding minimalist abstract lines inside thin dashed circle halos or circuit hexagons, the brand gains immediate technical cohesion.
        
        ### 3. Classic Serif Monograms
        Agencies, luxury boutiques, and venture capitals are moving away from hyper-bland sans-serif marks back into decorative, custom-tied classical monogram letters.
      `
    },
    {
      id: "art-branding-guide",
      title: "The Comprehensive Business Branding Strategy Guide",
      slug: "business-branding-guide-startup",
      summary: "How to translate abstract values into tangible visual cues, secure trademark filings, and scale assets systematically.",
      date: "June 28, 2026",
      readTime: "8 min read",
      author: "David Kern",
      authorRole: "Director of Product Growth",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?auto=format&fit=crop&w=800&q=80",
      tags: ["Business Growth", "Trademark", "Asset Pipeline"],
      content: `
        Establishing a startup brand involves more than registering a domain. It's about building a consistent asset pipeline that scales from a browser favicon to a massive physical booth.

        ### Steps to Cohesive Identity
        - **Map Core Values**: Translate abstract adjectives (speed, safety, elite, organic) into literal geometric shapes.
        - **Maintain Color Ratios**: Adhere to the classic 60-30-10 color rule across application dashboards, promotional PDFs, and vector graphics.
        - **Secure Trade Rights**: Run exhaustive trademark audits on compiled logos to ensure zero overlapping disputes prior to Series A funding rounds.
      `
    },
    {
      id: "art-color-psychology",
      title: "Color Psychology: How Palette Selection Controls Trust",
      slug: "color-psychology-branding",
      summary: "The scientific backing behind specific color choices, and how gradients evoke trust, power, safety, or organic growth.",
      date: "June 21, 2026",
      readTime: "4 min read",
      author: "Sarah Jenkins",
      authorRole: "Cognitive Marketing Researcher",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      tags: ["Color Theory", "SaaS Growth", "Cognitive Design"],
      content: `
        Colors are not merely decorative choices; they trigger immediate hormonal and neurological reactions:

        - **Corporate Blue**: Drives immediate security and authority. Ideal for FinTech, DevOps, database hosts, and medical tools.
        - **Sunset Orange & Red**: Conveys rapid velocity, youthful energy, and high activity. Excellent for sports academies, gaming networks, and streaming media channels.
        - **Eco Green**: Evokes biological growth, freshness, and sustainable safety. Perfect for organic restaurants, climate startups, and health centers.
        - **Champagne Gold**: Captures luxury, rare exclusivity, and high-class bespoke craft. Preferred by boutique fashion lines, wealth consultants, and advisory boards.
      `
    },
    {
      id: "art-typography",
      title: "Typography Guide: Pairing Fonts with Brand Vibe",
      slug: "typography-guide-pairing",
      summary: "Understand standard classifications of serif, sans-serif, monospaced and tech display headings to maximize text legibility.",
      date: "June 14, 2026",
      readTime: "5 min read",
      author: "Lucas Croft",
      authorRole: "Typeface Design Director",
      category: "Typography",
      image: "https://images.unsplash.com/photo-1561070791-26c113006238?auto=format&fit=crop&w=800&q=80",
      tags: ["Fonts", "Inter", "Space Grotesk"],
      content: `
        The font layout you select for your brand name speaks louder than the literal word itself. Here is how to pair typefaces with your brand vibe:

        ### Classic Sans-Serif (Inter, Montserrat)
        These typefaces convey universal balance, safety, cleanliness, and straightforward accessibility. It is the gold standard for global software companies.

        ### Modern Syne & Unbounded
        Featuring heavy, geometric strokes with wide letter tracking, these fonts are perfect for highly creative design agencies, game development houses, and crypto networks that want a striking visual footprint.

        ### Tech-Forward Space Grotesk
        Slightly stylized letter terminals give this font family a futuristic, computer-coded feel. Excellent for AI labs, database engines, and hardware startups.

        ### Classical Serifs (Cinzel, Playfair Display)
        With fine, sharp serifs, this typeface represents heritage, luxury, and high craft. Essential for upscale boutiques, wealth managers, and premium legal firms.
      `
    },
    {
      id: "art-brand-building",
      title: "How to Build a High-Value Brand from Scratch",
      slug: "how-to-build-a-brand",
      summary: "A step-by-step masterclass on launching, launching public marketing campaigns, and securing initial customer trust.",
      date: "June 07, 2026",
      readTime: "7 min read",
      author: "Marcus Aurelius",
      authorRole: "Principal Brand Strategist",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      tags: ["Brand Building", "Startup Marketing", "Adoption"],
      content: `
        Building a brand requires a cohesive visual, tone, and delivery system. If there is a disconnect between your logo style and your application dashboard, users sense incongruity.

        ### Core Building Phases
        1. **Cohesive Assets Deployment**: Keep your landing pages, PDFs, and slide decks aligned with the exact typography and color gradient selected during logo compilation.
        2. **Consistent Tone Controls**: Ensure documentation and help centers match the professional, technical, or classic aura established by your brand identity.
        3. **Aesthetic Packaging**: Leverage high-res SVG vectors to render pixel-perfect icons and badges across physical packaging or responsive digital interfaces seamlessly.
      `
    }
  ];

  const activeArticle = articles.find((a) => a.id === selectedArticleId);

  const handleShareBlog = (article: BlogArticle) => {
    navigator.clipboard.writeText(window.location.href);
    showToast(`Copied article share link: ${article.title}`, "success");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10">
      
      {selectedArticleId && activeArticle ? (
        /* FULL ARTICLE VIEW */
        <article className="max-w-3xl mx-auto space-y-8 text-left">
          
          <button
            onClick={() => setSelectedArticleId(null)}
            className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-indigo-500 transition-colors focus:outline-none"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Branding Articles</span>
          </button>

          {/* Featured Image */}
          <div className="w-full h-64 sm:h-96 rounded-3xl overflow-hidden shadow-xl">
            <img 
              src={activeArticle.image} 
              alt={activeArticle.title} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            
            <div className="flex flex-wrap gap-2 items-center text-xs font-mono font-bold text-slate-400">
              <span className="text-indigo-500 uppercase">{activeArticle.category}</span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{activeArticle.readTime}</span>
              </span>
              <span>•</span>
              <span>{activeArticle.date}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {activeArticle.title}
            </h1>

            {/* Author Credit */}
            <div className="flex items-center space-x-3 pt-2 border-b border-slate-150 dark:border-slate-900 pb-4">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                {activeArticle.author.charAt(0)}
              </div>
              <div className="text-xs">
                <span className="font-extrabold text-slate-900 dark:text-white block">{activeArticle.author}</span>
                <span className="text-slate-400 block">{activeArticle.authorRole}</span>
              </div>
            </div>

          </div>

          {/* Main Article Content */}
          <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-6 leading-relaxed text-sm sm:text-base font-medium">
            {activeArticle.content.split("\n\n").map((para, idx) => {
              const trimmed = para.trim();
              if (trimmed.startsWith("###")) {
                return (
                  <h3 key={idx} className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white pt-4">
                    {trimmed.replace("###", "")}
                  </h3>
                );
              }
              if (trimmed.startsWith("##")) {
                return (
                  <h2 key={idx} className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white pt-6 border-b border-slate-100 dark:border-slate-900 pb-2">
                    {trimmed.replace("##", "")}
                  </h2>
                );
              }
              if (trimmed.startsWith("-")) {
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-2">
                    {trimmed.split("\n").map((li, i) => (
                      <li key={i}>{li.replace("-", "").trim()}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="whitespace-pre-line">
                  {trimmed}
                </p>
              );
            })}
          </div>

          {/* Article sharing bottom row */}
          <div className="pt-8 border-t border-slate-150 dark:border-slate-900 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {activeArticle.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 text-xs font-semibold">
                  #{tag}
                </span>
              ))}
            </div>

            <button
              onClick={() => handleShareBlog(activeArticle)}
              className="p-2 px-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-500 hover:text-indigo-500 transition-colors flex items-center space-x-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Article</span>
            </button>
          </div>

        </article>
      ) : (
        /* ARTICLE CATALOG LIST */
        <div className="space-y-16">
          
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold font-mono tracking-widest text-indigo-500 uppercase">
              SEO BRanding BLOG
            </span>
            <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
              Logo Design &amp; Brand Insights
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              Discover industry secrets, dynamic layout strategies, and font pairings designed to scale your brand core.
            </p>
          </div>

          {/* Article grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((art) => (
              <article
                key={art.id}
                className="group rounded-3xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 overflow-hidden flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-500/5 transition-all hover:scale-[1.01]"
              >
                <div>
                  
                  {/* Card Image */}
                  <div className="w-full h-48 overflow-hidden relative cursor-pointer" onClick={() => setSelectedArticleId(art.id)}>
                    <img 
                      src={art.image} 
                      alt={art.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
                  </div>

                  <div className="p-6 space-y-3.5 text-left">
                    
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                      <span className="text-indigo-500 uppercase">{art.category}</span>
                      <span>•</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h2 
                      onClick={() => setSelectedArticleId(art.id)}
                      className="text-base sm:text-lg font-extrabold text-slate-950 dark:text-white line-clamp-2 hover:text-indigo-500 transition-colors cursor-pointer"
                    >
                      {art.title}
                    </h2>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {art.summary}
                    </p>

                  </div>

                </div>

                {/* Footer details */}
                <div className="p-6 pt-0 border-t border-slate-100 dark:border-slate-900 mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-slate-400 font-bold">
                    <User className="w-3.5 h-3.5" />
                    <span>{art.author.split(" ")[0]}</span>
                  </div>

                  <button
                    onClick={() => setSelectedArticleId(art.id)}
                    className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1.5 transition-transform"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </article>
            ))}
          </div>

        </div>
      )}

    </section>
  );
}
