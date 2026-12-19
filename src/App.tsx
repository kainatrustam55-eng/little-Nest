import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const loadWhyLittleNest = () =>
  import('./components/WhyLittleNest').then((m) => ({ default: m.WhyLittleNest }));
const loadProgramsSection = () =>
  import('./components/ProgramsSection').then((m) => ({ default: m.ProgramsSection }));
const loadLearningAreasSection = () =>
  import('./components/LearningAreasSection').then((m) => ({ default: m.LearningAreasSection }));
const loadDayAtLittleNestSection = () =>
  import('./components/DayAtLittleNestSection').then((m) => ({ default: m.DayAtLittleNestSection }));
const loadWatchMeGrowSection = () =>
  import('./components/WatchMeGrowSection').then((m) => ({ default: m.WatchMeGrowSection }));
const loadGoogleReviewsSection = () =>
  import('./components/GoogleReviewsSection').then((m) => ({ default: m.GoogleReviewsSection }));
const loadAdmissionSection = () =>
  import('./components/AdmissionSection').then((m) => ({ default: m.AdmissionSection }));
const loadBookVisitSection = () =>
  import('./components/BookVisitSection').then((m) => ({ default: m.BookVisitSection }));
const loadContactSection = () =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }));
const loadFaqSection = () =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }));
const loadFooter = () =>
  import('./components/Footer').then((m) => ({ default: m.Footer }));

const WhyLittleNest = lazy(loadWhyLittleNest);
const ProgramsSection = lazy(loadProgramsSection);
const LearningAreasSection = lazy(loadLearningAreasSection);
const DayAtLittleNestSection = lazy(loadDayAtLittleNestSection);
const WatchMeGrowSection = lazy(loadWatchMeGrowSection);
const GoogleReviewsSection = lazy(loadGoogleReviewsSection);
const AdmissionSection = lazy(loadAdmissionSection);
const BookVisitSection = lazy(loadBookVisitSection);
const ContactSection = lazy(loadContactSection);
const FaqSection = lazy(loadFaqSection);
const Footer = lazy(loadFooter);

import { DEDICATED_ROUTE_MAP, isDedicatedRouteSlug } from './data/dedicatedRoutes';
import type { DedicatedPageSlug } from './data/dedicatedPagesData';

const DedicatedSeoPage = lazy(() =>
  import('./components/DedicatedSeoPage').then((m) => ({ default: m.DedicatedSeoPage }))
);
const BlogsPage = lazy(() =>
  import('./components/BlogsPage').then((m) => ({ default: m.BlogsPage }))
);
const ApplyModal = lazy(() =>
  import('./components/ApplyModal').then((m) => ({ default: m.ApplyModal }))
);
const AdmissionsNewsletterPopup = lazy(() =>
  import('./components/AdmissionsNewsletterPopup').then((m) => ({
    default: m.AdmissionsNewsletterPopup,
  }))
);

const BLOG_SLUG = 'montessori-school-blog-islamabad';
type AppPage = 'home' | 'blogs' | DedicatedPageSlug;

function getPageFromLocation(): AppPage {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const path = window.location.pathname.toLowerCase();
  const cleanPath = path.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
  const hash = window.location.hash.toLowerCase();
  if (
    cleanPath === BLOG_SLUG ||
    cleanPath === 'blogs' ||
    path.startsWith('/blogs/') ||
    hash === '#blogs'
  ) {
    return 'blogs';
  }
  if (isDedicatedRouteSlug(cleanPath)) {
    return cleanPath;
  }
  return 'home';
}

export default function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<AppPage>(() => getPageFromLocation());
  const [showBelowFold, setShowBelowFold] = useState(() => getPageFromLocation() !== 'home');

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = getPageFromLocation();
      setCurrentPage(nextPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let activated = false;
    const reveal = () => {
      if (activated) return;
      activated = true;
      setShowBelowFold(true);
    };

    const events: Array<keyof WindowEventMap> = ['scroll', 'pointerdown', 'touchstart', 'keydown'];
    events.forEach((evt) => {
      window.addEventListener(evt, reveal, { once: true, passive: true });
    });

    const timer = window.setTimeout(reveal, 120);
    return () => {
      window.clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, reveal));
    };
  }, []);

  useEffect(() => {
    const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDesc = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');

    if (currentPage === 'blogs') {
      const blogCanonical = `https://www.littlenestschool.com/${BLOG_SLUG}`;
      const blogTitle = 'Montessori School Blog in Islamabad | Little Nest Montessori';
      const blogDesc =
        'Explore Little Nest Montessori school blog guides in Islamabad on toddler drop-off, Playgroup, Nursery & Kindergarten admissions in Sector I-14.';
      if (window.location.pathname !== `/${BLOG_SLUG}`) {
        window.history.replaceState({}, '', `/${BLOG_SLUG}${window.location.hash || ''}`);
      }
      document.title = blogTitle;
      if (canonicalLink) canonicalLink.href = blogCanonical;
      if (metaDesc) metaDesc.content = blogDesc;
      if (ogTitle) ogTitle.content = blogTitle;
      if (ogDesc) ogDesc.content = blogDesc;
      if (ogUrl) ogUrl.content = blogCanonical;
      if (ogImage) ogImage.content = 'https://www.littlenestschool.com/little-nest-montessori-morning-welcome.jpg';
    } else if (isDedicatedRouteSlug(currentPage)) {
      const routeMeta = DEDICATED_ROUTE_MAP[currentPage];
      const canonicalUrl = `https://www.littlenestschool.com/${routeMeta.slug}`;
      document.title = routeMeta.title;
      if (canonicalLink) canonicalLink.href = canonicalUrl;
      if (metaDesc) metaDesc.content = routeMeta.metaDescription;
      if (ogTitle) ogTitle.content = routeMeta.title;
      if (ogDesc) ogDesc.content = routeMeta.metaDescription;
      if (ogUrl) ogUrl.content = canonicalUrl;
      if (ogImage) ogImage.content = 'https://www.littlenestschool.com/little-nest-classroom-shapes.png';
    } else {
      const homeTitle = 'Little Nest Montessori | Preschool in I-14/3 Islamabad';
      const homeDesc =
        'Little Nest Montessori in I-14/3 Islamabad offers Playgroup (2–3), Nursery (3–4) & Kindergarten (4–6) with an Oxford-based syllabus & Montessori learning.';
      document.title = homeTitle;
      if (canonicalLink) canonicalLink.href = 'https://www.littlenestschool.com/';
      if (metaDesc) metaDesc.content = homeDesc;
      if (ogTitle) ogTitle.content = homeTitle;
      if (ogDesc) ogDesc.content = homeDesc;
      if (ogUrl) ogUrl.content = 'https://www.littlenestschool.com/';
      if (ogImage) ogImage.content = 'https://www.littlenestschool.com/little-nest-classroom-shapes.png';
    }
  }, [currentPage]);

  const handleScrollTo = (id: string) => {
    if (id === 'blogs' || id === BLOG_SLUG) {
      setShowBelowFold(true);
      if (currentPage !== 'blogs') {
        setCurrentPage('blogs');
        window.history.pushState({}, '', `/${BLOG_SLUG}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (isDedicatedRouteSlug(id)) {
      setShowBelowFold(true);
      if (currentPage !== id) {
        setCurrentPage(id);
        window.history.pushState({}, '', `/${id}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setShowBelowFold(true);
      window.history.pushState({}, '', '/');
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    setShowBelowFold(true);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    let attempts = 0;
    const scrollToTarget = () => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (attempts < 15) {
        attempts += 1;
        window.setTimeout(scrollToTarget, 100);
      }
    };
    scrollToTarget();
  };

  return (
    <div
      data-prerendered="true"
      className="min-h-screen bg-[#FFFDF9] text-stone-900 font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-200 selection:text-emerald-950 flex flex-col antialiased"
    >
      {/* Navigation Header */}
      <Navbar
        onOpenApply={() => setIsApplyModalOpen(true)}
        onScrollTo={handleScrollTo}
        currentPage={currentPage === 'blogs' ? 'blogs' : 'home'}
      />

      <main className="grow">
        {currentPage === 'blogs' ? (
          <Suspense fallback={<div className="py-24 text-center text-sm font-semibold text-stone-600">Loading parenting guides...</div>}>
            <BlogsPage
              onOpenApply={() => setIsApplyModalOpen(true)}
              onScrollTo={handleScrollTo}
            />
          </Suspense>
        ) : isDedicatedRouteSlug(currentPage) ? (
          <Suspense fallback={<div className="py-24 text-center text-sm font-semibold text-stone-600">Loading school guide...</div>}>
            <DedicatedSeoPage
              slug={currentPage}
              onOpenApply={() => setIsApplyModalOpen(true)}
              onScrollTo={handleScrollTo}
            />
          </Suspense>
        ) : (
          <>
            {/* 1. Hero: Top Logo Banner + LITTLE NEST where little minds grow + Apply Now | Book a Visit */}
            <HeroBanner
              onOpenApply={() => setIsApplyModalOpen(true)}
              onScrollTo={handleScrollTo}
            />

            {showBelowFold && (
              <Suspense fallback={null}>
                {/* 2. Why Little Nest? */}
                <WhyLittleNest
                  onOpenApply={() => setIsApplyModalOpen(true)}
                  onScrollTo={handleScrollTo}
                />

                {/* 3. 🧸 Our Classes (Playgroup, Nursery, Kindergarten) */}
                <ProgramsSection
                  onOpenApply={() => setIsApplyModalOpen(true)}
                  onScrollTo={handleScrollTo}
                />

                {/* 4. 📚 Our Learning Areas (9 Experiential Areas) */}
                <LearningAreasSection />

                {/* 5. ⭐ A Day at Little Nest (Interactive Morning Rhythm) */}
                <DayAtLittleNestSection />

                {/* 6. 📏 Watch Me Grow (6-Step Developmental Journey) */}
                <WatchMeGrowSection />

                {/* 6.5. ⭐ Verified 5.0 Google Reviews */}
                <GoogleReviewsSection
                  onOpenApply={() => setIsApplyModalOpen(true)}
                  onScrollTo={handleScrollTo}
                />

                {/* 7. 📝 Online Admission (Simple: Child Name, Age, Parent Name, Phone, Program) */}
                <AdmissionSection />

                {/* 8. 📅 Book a Visit (Preferred Date, Time, Parent Name, Phone) */}
                <BookVisitSection />

                {/* 9. 📍 Location + Contact (I-14/3 Islamabad Campus, Map, Phones) */}
                <ContactSection
                  onOpenApply={() => setIsApplyModalOpen(true)}
                  onScrollTo={handleScrollTo}
                />

                {/* 10. Frequently Asked Questions */}
                <FaqSection />
              </Suspense>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      {showBelowFold && (
        <Suspense fallback={null}>
          <Footer
            onScrollTo={handleScrollTo}
            onOpenApply={() => setIsApplyModalOpen(true)}
          />
        </Suspense>
      )}

      {/* Floating Ask Little Nest & Call Action Widget */}
      <FloatingWhatsApp
        onOpenApply={() => setIsApplyModalOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {(isApplyModalOpen || showBelowFold) && (
        <Suspense fallback={null}>
          {isApplyModalOpen && (
            <ApplyModal
              isOpen={isApplyModalOpen}
              onClose={() => setIsApplyModalOpen(false)}
            />
          )}

          {showBelowFold && (
            <AdmissionsNewsletterPopup
              isMainPage={currentPage === 'home'}
              onOpenApply={() => setIsApplyModalOpen(true)}
              onScrollTo={handleScrollTo}
            />
          )}
        </Suspense>
      )}
    </div>
  );
}
