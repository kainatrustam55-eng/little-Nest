import React, { useState } from 'react';
import { FEATURED_BLOG_POST, SUPPLEMENTAL_BLOG_ARTICLES } from '../data/blogData';
import { SCHOOL_IMAGES } from '../assets/images';
import { SCHOOL_INFO } from '../data/schoolData';
import { DEDICATED_ROUTE_LIST } from '../data/dedicatedRoutes';
import { BlogImageKey } from '../types';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Link2,
  MapPin,
  Sparkles,
} from 'lucide-react';

interface BlogsPageProps {
  onOpenApply: () => void;
  onScrollTo: (id: string) => void;
}

export const BlogsPage: React.FC<BlogsPageProps> = ({ onOpenApply, onScrollTo }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const post = FEATURED_BLOG_POST;

  const getImageSrc = (key: BlogImageKey) => SCHOOL_IMAGES[key];

  const handleImageError = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const handleCopyBlogLink = async () => {
    const shareUrl = `${window.location.origin}/montessori-school-blog-islamabad`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(`blog-chapter-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderBoldLeadBullet = (text: string) => {
    const colonIndex = text.indexOf(':');
    if (colonIndex > 0 && colonIndex < 55) {
      const lead = text.slice(0, colonIndex + 1);
      const rest = text.slice(colonIndex + 1);
      return (
        <>
          <strong className="font-bold text-stone-950">{lead}</strong>
          <span>{rest}</span>
        </>
      );
    }
    return <span>{text}</span>;
  };

  return (
    <div className="bg-[#FFFDF9] min-h-screen py-10 sm:py-16 border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Breadcrumb & Back to Home Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-stone-200/90">
          <button
            type="button"
            onClick={() => onScrollTo('top')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:text-[#F43F5E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Little Nest Home</span>
          </button>

          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-stone-500 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onScrollTo('top')}
              className="hover:text-[#1E3A8A] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-stone-900">Montessori School Blog</span>
          </nav>
        </div>

        {/* Dedicated Blogs Page Header (Bold Headings) */}
        <header className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">
            <span className="text-[#F43F5E] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Little Nest Parent Journal</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Early Years Advice</span>
            <span aria-hidden="true">·</span>
            <span>Islamabad &amp; Rawalpindi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E3A8A] tracking-tight leading-[1.15]">
            Montessori School, Playgroup &amp; Preschool Parenting Blog — Islamabad &amp; Rawalpindi
          </h1>
          <p className="mt-3 text-stone-600 text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
            Practical parenting insights from Little Nest Montessori School in Sector I-14/3, Islamabad — helping families across Islamabad and Rawalpindi choose the best Playgroup, Nursery, and Kindergarten near you.
          </p>
        </header>

        {/* Featured Full-Length Islamabad Preschool Guides */}
        <section aria-label="Featured Islamabad preschool parent guides" className="mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#BE123C] mb-3">
            New Complete Parent Guides · December 2026
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="/what-to-look-for-preschool-islamabad"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('what-to-look-for-preschool-islamabad');
              }}
              className="group bg-white rounded-3xl border border-stone-200/90 hover:border-sky-300 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/2] w-full bg-amber-50 overflow-hidden">
                <img
                  src="/preschool-near-you-islamabad-guide.webp"
                  alt="What to Look for in a Preschool Near You in Islamabad"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between space-y-3">
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Preschool Checklist · 9-Point Table
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1E3A8A] group-hover:text-[#BE123C] transition-colors leading-snug">
                    What to Look for in a Preschool Near You in Islamabad
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Measure real commute minutes, compare Montessori vs Oxford-based methods, check class size and settling-in plans, and review required admission documents before your visit.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] group-hover:text-[#BE123C] pt-2">
                  <span>Read full guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>

            <a
              href="/schools-near-me-islamabad-preschool-guide"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('schools-near-me-islamabad-preschool-guide');
              }}
              className="group bg-white rounded-3xl border border-stone-200/90 hover:border-sky-300 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              <div className="aspect-[3/2] w-full bg-amber-50 overflow-hidden">
                <img
                  src="/schools-near-me-islamabad-guide.webp"
                  alt="Schools Near Me: What Islamabad Parents Should Look for in a Preschool"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between space-y-3">
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Search, Verify &amp; Compare Fees
                  </div>
                  <h2 className="text-xl font-extrabold text-[#1E3A8A] group-hover:text-[#BE123C] transition-colors leading-snug">
                    Schools Near Me: Islamabad Preschool Guide for Parents
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Cross-check sector directories, verify registration directly with PEIRA or PEPRIS, calculate true first-year preschool costs, and visit morning classes with confidence.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] group-hover:text-[#BE123C] pt-2">
                  <span>Read full guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* Two-Column Editorial Article Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Long-Form Article */}
          <article
            className="lg:col-span-8 bg-white rounded-3xl border border-stone-200/90 shadow-sm p-6 sm:p-10 lg:p-12"
            itemScope
            itemType="https://schema.org/BlogPosting"
          >
            <meta itemProp="datePublished" content={post.publishedDateISO} />
            <meta itemProp="dateModified" content={post.publishedDateISO} />
            <meta itemProp="inLanguage" content="en-PK" />

            {/* Clean Typographic Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200 text-xs font-semibold text-stone-500">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="uppercase tracking-wider text-amber-700 font-bold">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <time dateTime={post.publishedDateISO}>{post.publishedDate}</time>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyBlogLink}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] hover:text-[#F43F5E] transition-colors cursor-pointer"
                aria-label="Copy link to this parenting article"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Link copied</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" />
                    <span>Share article</span>
                  </>
                )}
              </button>
            </div>

            {/* Article Bold Title & Lead Deck */}
            <div className="pt-7 pb-8">
              <h2
                itemProp="headline"
                className="text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold text-stone-950 leading-[1.2] tracking-tight"
              >
                {post.title}
              </h2>

              <p
                itemProp="description"
                className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-medium"
              >
                {post.subtitle}
              </p>

              {/* Author Byline */}
              <div
                className="mt-6 flex items-center gap-3 pt-5 border-t border-stone-100"
                itemProp="author"
                itemScope
                itemType="https://schema.org/Organization"
              >
                <div className="w-12 h-12 rounded-full bg-white p-0.5 border border-amber-300 overflow-hidden shrink-0 flex items-center justify-center shadow-xs">
                  <picture className="w-full h-full flex items-center justify-center">
                    <source srcSet="/little-nest-logo-256.png" type="image/png" />
                    <img
                      src="/assets/aistudio/Sleeping_Bird_Family_in_Nest_8a72f227.png"
                      alt="Little Nest Montessori School"
                      width={256}
                      height={256}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLElement).style.display = 'none';
                      }}
                    />
                  </picture>
                </div>
                <div className="text-xs leading-snug">
                  <div className="font-bold text-stone-900" itemProp="name">
                    {post.authorName}
                  </div>
                  <div className="text-stone-500">{post.authorRole}</div>
                </div>
              </div>
            </div>

            {/* Hero Cover Figure */}
            <figure className="mb-9">
              <div className="w-full aspect-video rounded-2xl overflow-hidden bg-amber-50 border border-stone-200 shadow-xs">
                {!failedImages[post.coverImage.key] ? (
                  <img
                    src={getImageSrc(post.coverImage.key)}
                    alt={post.coverImage.alt}
                    itemProp="image"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(post.coverImage.key)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-500 text-sm p-6 text-center">
                    Warm morning welcome at Little Nest Montessori School, Sector I-14/3 Islamabad
                  </div>
                )}
              </div>
              <figcaption className="mt-2.5 text-xs text-stone-500 italic leading-relaxed">
                {post.coverImage.caption}
              </figcaption>
            </figure>

            {/* Opening Lead Excerpt & Article Body */}
            <div
              className="max-w-2xl text-stone-800 text-base sm:text-[17px] leading-[1.82] space-y-6"
              itemProp="articleBody"
            >
              <p className="text-stone-800 font-medium text-base sm:text-lg leading-[1.78] first-letter:text-4xl first-letter:font-extrabold first-letter:text-[#1E3A8A] first-letter:float-left first-letter:mr-2.5 first-letter:mt-1">
                {post.excerpt}
              </p>

              {/* Article Chapters with Bold Headings */}
              {post.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={`blog-chapter-${section.id}`}
                  className="pt-7 scroll-mt-28 space-y-4 border-t border-stone-100"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-stone-400">
                    0{idx + 1} / Chapter
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A] leading-snug tracking-tight">
                    {section.heading}
                  </h3>

                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-stone-700 leading-[1.82]">
                      {para}
                    </p>
                  ))}

                  {section.pullQuote && (
                    <blockquote className="my-7 py-5 border-y border-stone-200 text-stone-900 text-lg sm:text-xl font-bold italic leading-relaxed text-center px-2">
                      “{section.pullQuote}”
                    </blockquote>
                  )}

                  {section.subheading && (
                    <h4 className="text-base sm:text-lg font-extrabold text-stone-950 pt-2">
                      {section.subheading}
                    </h4>
                  )}

                  {section.bulletPoints && section.bulletPoints.length > 0 && (
                    <ul className="space-y-3 pt-1 pb-2">
                      {section.bulletPoints.map((point, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-stone-700 leading-[1.75] bg-[#FFFDF9] border border-stone-200/80 rounded-2xl p-4 text-sm sm:text-[15px]"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                          <span>{renderBoldLeadBullet(point)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.image && (
                    <figure className="my-7">
                      <div
                        className={`w-full ${
                          section.image.aspectClass || 'aspect-[4/3]'
                        } rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 shadow-xs`}
                      >
                        {!failedImages[section.image.key] ? (
                          <img
                            src={getImageSrc(section.image.key)}
                            alt={section.image.alt}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            onError={() => handleImageError(section.image!.key)}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-stone-500 text-sm p-6 text-center">
                            {section.image.alt}
                          </div>
                        )}
                      </div>
                      <figcaption className="mt-2.5 text-xs text-stone-500 italic leading-relaxed">
                        {section.image.caption}
                      </figcaption>
                    </figure>
                  )}
                </section>
              ))}

              {/* Warm Closing Invitation */}
              <div className="mt-10 pt-7 border-t border-stone-200 space-y-5">
                <h3 className="text-xl font-extrabold text-stone-950">
                  Come See the Classroom Yourself
                </h3>
                <p className="text-stone-800 font-medium leading-[1.82]">
                  {post.closingNote}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onScrollTo('book-visit')}
                    className="px-6 py-3 rounded-full font-bold text-sm text-white bg-[#E11D48] hover:bg-[#BE123C] transition-all shadow-sm hover:shadow-md cursor-pointer inline-flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a Morning Visit</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenApply}
                    className="px-6 py-3 rounded-full font-bold text-sm text-[#1E3A8A] bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>Apply for Session 2026</span>
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Sticky Editorial Margin Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Chapter Jump Guide */}
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 shadow-xs">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-stone-500 mb-4">
                In This Guide
              </h3>
              <nav aria-label="Article chapters" className="space-y-2.5">
                {post.sections.map((sec, i) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="w-full text-left flex items-start gap-3 py-1.5 text-sm text-stone-700 hover:text-[#1E3A8A] transition-colors group cursor-pointer"
                  >
                    <span className="text-xs font-extrabold text-stone-400 group-hover:text-[#F43F5E] tabular-nums mt-0.5">
                      0{i + 1}
                    </span>
                    <span className="font-bold leading-snug group-hover:underline">
                      {sec.heading}
                    </span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Parent Takeaways Summary */}
            <div className="bg-[#FFF9F0] rounded-3xl border border-amber-200/80 p-6 space-y-4">
              <h3 className="text-lg font-extrabold text-stone-950">
                {post.parentChecklistTitle}
              </h3>
              <ul className="space-y-3">
                {post.parentChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-amber-200/80 text-amber-950 flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-extrabold">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Local Campus Context Card */}
            <div className="bg-sky-50/70 rounded-3xl border border-sky-200/80 p-6 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-widest text-sky-800">
                Observe a Live Morning Class
              </div>
              <h3 className="text-xl font-extrabold text-[#1E3A8A]">
                Little Nest Montessori Campus
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                Serving Playgroup (2–3), Nursery (3–4), and Kindergarten (4–6) families across Sector I-14, I-15, I-16, H-13, G-13 Islamabad &amp; Rawalpindi.
              </p>
              <div className="pt-1 space-y-1.5 text-xs text-stone-700 font-medium">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F43F5E] shrink-0 mt-0.5" />
                  <span>{SCHOOL_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                  <span>Mon–Fri · {SCHOOL_INFO.officeHours}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onScrollTo('book-visit')}
                className="mt-2 w-full py-2.5 px-4 rounded-full font-bold text-xs text-white bg-[#1E3A8A] hover:bg-blue-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Schedule Campus Tour</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dedicated Islamabad School Guides */}
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-stone-500">
                Program &amp; Admission Guides
              </h3>
              <ul className="space-y-2">
                {DEDICATED_ROUTE_LIST.map((route) => (
                  <li key={route.slug}>
                    <a
                      href={`/${route.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollTo(route.slug);
                      }}
                      className="flex items-center justify-between gap-2 text-xs font-bold text-[#1E3A8A] hover:text-[#BE123C] py-1 transition-colors"
                    >
                      <span>{route.navLabel}</span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Supplemental Parent Guides for High-Intent Islamabad & Pakistan Searches */}
        <section aria-label="More Montessori parenting guides for Islamabad" className="mt-14 space-y-6">
          <div className="max-w-3xl">
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#BE123C] mb-1">
              More Guides for Parents
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E3A8A] tracking-tight">
              Choosing Playgroup, Nursery &amp; Montessori in Islamabad
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUPPLEMENTAL_BLOG_ARTICLES.map((article) => (
              <article
                key={article.id}
                id={article.id}
                className="bg-white rounded-3xl border border-stone-200/90 p-6 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-bold text-amber-800 uppercase tracking-wider">
                    <span>{article.category}</span>
                    <span className="text-stone-500">{article.publishedDate}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-stone-950 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 font-medium leading-relaxed">
                    {article.summary}
                  </p>
                  {article.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-xs text-stone-600 leading-relaxed">
                      {p}
                    </p>
                  ))}
                  <ul className="space-y-1.5 pt-1">
                    {article.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs text-stone-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`/${article.relatedSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onScrollTo(article.relatedSlug);
                  }}
                  className="pt-3 border-t border-stone-100 inline-flex items-center justify-between gap-2 text-xs font-extrabold text-[#1E3A8A] hover:text-[#BE123C] transition-colors"
                >
                  <span>{article.relatedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </article>
            ))}
          </div>

          {/* Scannable Comparison Table for Parents */}
          <div className="bg-white rounded-3xl border border-sky-200 p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E3A8A]">
                Quick Comparison: Neighborhood Montessori vs Regular Nursery &amp; Chain Preschools
              </h2>
              <a
                href="/montessori-vs-nursery-islamabad"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollTo('montessori-vs-nursery-islamabad');
                }}
                className="text-xs font-extrabold text-[#BE123C] hover:underline"
              >
                Read Full Comparison Guide →
              </a>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-sky-50 text-[#1E3A8A] border-b border-stone-200">
                    <th scope="col" className="px-4 py-3 font-extrabold">Comparison Point</th>
                    <th scope="col" className="px-4 py-3 font-extrabold">Little Nest Montessori (I-14/3)</th>
                    <th scope="col" className="px-4 py-3 font-extrabold">Regular Rote Nursery</th>
                    <th scope="col" className="px-4 py-3 font-extrabold">Large Commercial Chains</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  <tr className="bg-white">
                    <td className="px-4 py-3 font-bold text-stone-900">Learning Method</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Hands-on Montessori trays + Oxford syllabus</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Board copying &amp; early memorization</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Workbooks with variable Montessori trays</td>
                  </tr>
                  <tr className="bg-[#FFFDF9]">
                    <td className="px-4 py-3 font-bold text-stone-900">Class Size &amp; Shy Child Care</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Small ratios, gentle age-2+ Playgroup transition</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Standard desk seating</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Larger commercial campus groups</td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-3 font-bold text-stone-900">Fee Value</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Affordable residential I-14/3 fees + 2026–27 discount</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Low fees, minimal tactile materials</td>
                    <td className="px-4 py-3 text-stone-700 font-medium">Higher commercial &amp; franchise tuition</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
