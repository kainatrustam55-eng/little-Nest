import React from 'react';
import {
  DEDICATED_PAGES,
  DEDICATED_PAGE_MAP,
  DedicatedPageSlug,
  PagePhotoSource,
} from '../data/dedicatedPagesData';
import { SCHOOL_IMAGES } from '../assets/images';
import { SCHOOL_INFO } from '../data/schoolInfo';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';

interface DedicatedSeoPageProps {
  slug: DedicatedPageSlug;
  onOpenApply: () => void;
  onScrollTo: (id: string) => void;
}

function resolvePagePhoto(source: PagePhotoSource): string {
  switch (source) {
    case 'classroomShapes':
      return '/little-nest-classroom-shapes.webp';
    case 'cloudBanner':
      return '/little-nest-cloud-banner.webp';
    case 'admissionsPoster':
      return '/little-nest-admissions-2026.webp';
    case 'learningActivity':
      return SCHOOL_IMAGES.learningActivity;
    case 'outdoorPlay':
      return SCHOOL_IMAGES.outdoorPlay;
    case 'artCreative':
      return SCHOOL_IMAGES.artCreative;
    case 'blogMorningWelcome':
      return SCHOOL_IMAGES.blogMorningWelcome;
    case 'blogMontessoriMaterials':
      return SCHOOL_IMAGES.blogMontessoriMaterials;
    case 'blogCalmClassroom':
      return SCHOOL_IMAGES.blogCalmClassroom;
    case 'preschoolGuide':
      return '/preschool-near-you-islamabad-guide.webp';
    case 'schoolsNearMeGuide':
      return '/schools-near-me-islamabad-guide.webp';
  }
}

export const DedicatedSeoPage: React.FC<DedicatedSeoPageProps> = ({
  slug,
  onOpenApply,
  onScrollTo,
}) => {
  const page = DEDICATED_PAGE_MAP[slug];
  const heroImageUrl = resolvePagePhoto(page.photoSource);

  const navigateSlug = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onScrollTo(target);
  };

  return (
    <div className="bg-[#FFFDF9] min-h-screen py-8 sm:py-14 border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Back Control & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-8 border-b border-stone-200/90">
          <a
            href="/"
            onClick={(e) => navigateSlug(e, 'top')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] hover:text-[#BE123C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Little Nest Home</span>
          </a>

          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-stone-600 flex items-center gap-2">
            <a
              href="/"
              onClick={(e) => navigateSlug(e, 'top')}
              className="hover:text-[#1E3A8A] transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-stone-900">{page.breadcrumbLabel}</span>
          </nav>
        </div>

        {/* Hero Section */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-100 text-sky-900 border border-sky-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>{page.eyebrow}</span>
            </div>

            <h1 className="font-child text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#1E3A8A] tracking-tight leading-[1.15]">
              {page.h1}
            </h1>

            <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-medium">
              {page.lead}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenApply}
                className="px-6 py-3 rounded-full font-child font-black text-sm text-white bg-[#E11D48] hover:bg-[#BE123C] transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('book-visit')}
                className="px-6 py-3 rounded-full font-child font-bold text-sm text-[#1E3A8A] bg-white hover:bg-sky-50 border-2 border-sky-200 transition-all shadow-xs flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Morning Visit</span>
              </button>

              <a
                href={`https://wa.me/${SCHOOL_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full font-child font-bold text-sm text-white bg-emerald-700 hover:bg-emerald-800 transition-all shadow-xs flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Admissions</span>
              </a>
            </div>
          </div>

          {/* Authentic Classroom / Campus / Guide Photograph */}
          <div className="lg:col-span-5">
            <figure className="bg-white rounded-3xl p-2.5 border-2 border-amber-200 shadow-xl">
              <div
                className={`${
                  page.photoSource === 'preschoolGuide' || page.photoSource === 'schoolsNearMeGuide'
                    ? 'aspect-[3/2]'
                    : 'aspect-[4/3]'
                } w-full rounded-2xl overflow-hidden bg-amber-50`}
              >
                <img
                  src={heroImageUrl}
                  alt={page.photoAlt}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-stone-700 text-center">
                {page.photoCaption}
              </figcaption>
            </figure>
          </div>
        </header>

        {/* 40–60 Word Direct Answer Summary for Parents & AI Extraction */}
        <section
          aria-label="Direct Answer Summary"
          className="bg-sky-50/90 rounded-3xl p-5 sm:p-6 border-2 border-sky-200 mb-8 shadow-xs"
        >
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1.5">
            Quick Summary
          </div>
          <p className="text-sm sm:text-base font-semibold text-stone-900 leading-relaxed">
            {page.directAnswer}
          </p>
        </section>

        {/* Key Highlights Grid */}
        <section aria-label="Key school details" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {page.highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-5 border border-sky-200 shadow-xs"
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#BE123C] mb-1">
                {item.label}
              </div>
              <div className="text-sm font-bold text-stone-900 leading-snug">
                {item.value}
              </div>
            </div>
          ))}
        </section>

        {/* Main Content + Sidebar Official School Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
          <div className="lg:col-span-8 space-y-8">
            {page.sections.map((section) => (
              <section
                key={section.heading}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xs space-y-4"
              >
                <h2 className="font-child text-2xl sm:text-[1.65rem] font-extrabold text-[#1E3A8A] leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-stone-800 font-medium">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {page.comparisonTable && (
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 shadow-xs space-y-4">
                <div className="space-y-1">
                  <h2 className="font-child text-2xl sm:text-[1.65rem] font-extrabold text-[#1E3A8A] leading-snug">
                    {page.comparisonTable.heading}
                  </h2>
                  {page.comparisonTable.caption && (
                    <p className="text-xs sm:text-sm text-stone-600 font-medium">
                      {page.comparisonTable.caption}
                    </p>
                  )}
                </div>

                <div className="overflow-x-auto rounded-2xl border border-stone-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-sky-50 text-[#1E3A8A] border-b border-stone-200">
                        {page.comparisonTable.headers.map((header) => (
                          <th key={header} scope="col" className="px-4 py-3 font-extrabold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {page.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="odd:bg-white even:bg-[#FFFDF9]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top ${
                                cIdx === 0 ? 'font-bold text-stone-900' : 'text-stone-700 font-medium'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Frequently Asked Questions for this Page */}
            <section className="bg-white rounded-3xl p-6 sm:p-8 border border-sky-200 shadow-xs space-y-5">
              <div className="flex items-center gap-2 text-[#1E3A8A]">
                <HelpCircle className="w-6 h-6 text-[#E11D48]" />
                <h2 className="font-child text-2xl font-extrabold">
                  Common Parent Questions
                </h2>
              </div>

              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] border border-stone-200"
                  >
                    <h3 className="text-base font-extrabold text-stone-900 mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-stone-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Official School Identity Card + Cross-Navigation */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-200 shadow-sm space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                Official School Information
              </div>
              <h2 className="font-child text-xl font-black text-[#1E3A8A]">
                Little Nest Montessori
              </h2>

              <dl className="space-y-3 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-bold text-stone-900">Campus Address</dt>
                    <dd>House No. 1460, Street 76, Sector I-14/3, Islamabad, Pakistan</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-bold text-stone-900">Phone &amp; WhatsApp</dt>
                    <dd>
                      <a href={`tel:${SCHOOL_INFO.phone}`} className="font-bold text-[#1E3A8A] hover:underline">
                        +92 344 0555262
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-bold text-stone-900">Official Email</dt>
                    <dd>
                      <a href={`mailto:${SCHOOL_INFO.email}`} className="text-[#1E3A8A] hover:underline">
                        {SCHOOL_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-bold text-stone-900">School Hours</dt>
                    <dd>Monday – Friday, 8:30 AM – 12:00 PM</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
                  <div>
                    <dt className="font-bold text-stone-900">Programs &amp; Curriculum</dt>
                    <dd>
                      Playgroup (2–3 Years), Nursery (3–4 Years), Kindergarten (4–6 Years) — Oxford-based syllabus with Montessori-inspired, hands-on learning.
                    </dd>
                  </div>
                </div>
              </dl>

              <button
                type="button"
                onClick={onOpenApply}
                className="w-full py-3 rounded-full font-child font-black text-xs text-white bg-[#E11D48] hover:bg-[#BE123C] transition-colors shadow-sm cursor-pointer"
              >
                Start 1-Minute Admission Form
              </button>
            </div>

            {/* Related Parent Guides */}
            <div className="bg-sky-50/80 rounded-3xl p-6 border border-sky-200 space-y-3">
              <h2 className="font-child text-lg font-extrabold text-[#1E3A8A]">
                Explore Related Guides
              </h2>
              <ul className="space-y-2">
                {page.relatedSlugs.map((relSlug) => {
                  const target = DEDICATED_PAGE_MAP[relSlug];
                  return (
                    <li key={relSlug}>
                      <a
                        href={`/${target.slug}`}
                        onClick={(e) => navigateSlug(e, target.slug)}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white hover:bg-sky-100/70 border border-sky-100 text-xs font-bold text-[#1E3A8A] transition-colors"
                      >
                        <span>{target.navLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="/montessori-school-blog-islamabad"
                    onClick={(e) => navigateSlug(e, 'montessori-school-blog-islamabad')}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white hover:bg-rose-50 border border-rose-200 text-xs font-bold text-[#BE123C] transition-colors"
                  >
                    <span>Montessori School Blog &amp; Guides</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Complete School Guide Pages Directory */}
        <section aria-label="All school information pages" className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <h2 className="font-child text-xl font-extrabold text-[#1E3A8A] mb-4">
            Complete Little Nest Montessori Directory (I-14/3 Islamabad)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {DEDICATED_PAGES.map((item) => {
              const isCurrent = item.slug === page.slug;
              return (
                <a
                  key={item.slug}
                  href={`/${item.slug}`}
                  onClick={(e) => navigateSlug(e, item.slug)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`p-3 rounded-2xl border text-xs font-bold transition-colors flex items-center justify-between gap-2 ${
                    isCurrent
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-[#FFFDF9] text-stone-800 border-stone-200 hover:border-sky-300 hover:text-[#1E3A8A]'
                  }`}
                >
                  <span>{item.navLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
