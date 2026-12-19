import type { DedicatedPageSlug } from './dedicatedPagesData';

export interface DedicatedRouteMeta {
  slug: DedicatedPageSlug;
  navLabel: string;
  title: string;
  metaDescription: string;
}

export const DEDICATED_ROUTE_LIST: DedicatedRouteMeta[] = [
  {
    slug: 'montessori-i14-islamabad',
    navLabel: 'Montessori School in I-14/3 Islamabad',
    title: 'Montessori School in I-14/3 Islamabad | Little Nest',
    metaDescription:
      'Discover Little Nest Montessori at House 1460, Street 76, Sector I-14/3 Islamabad. Playgroup, Nursery & Kindergarten with Oxford-based syllabus & hands-on Montessori learning.',
  },
  {
    slug: 'preschool-i14-islamabad',
    navLabel: 'Preschool in I-14 Islamabad',
    title: 'Preschool in I-14 Islamabad | Little Nest Montessori',
    metaDescription:
      'Looking for a caring preschool in I-14 Islamabad? Little Nest Montessori offers Playgroup, Nursery & KG (ages 2–6), Oxford-based syllabus, and daily WhatsApp updates.',
  },
  {
    slug: 'playgroup-i14-islamabad',
    navLabel: 'Playgroup in I-14 Islamabad',
    title: 'Playgroup in I-14 Islamabad (Ages 2–3) | Little Nest',
    metaDescription:
      'Gentle Playgroup admission in Sector I-14/3 Islamabad for toddlers ages 2–3 years. Sensory play, spoken language, fine motor growth & daily WhatsApp parent updates.',
  },
  {
    slug: 'nursery-i14-islamabad',
    navLabel: 'Nursery School in I-14 Islamabad',
    title: 'Nursery School in I-14 Islamabad (Ages 3–4) | Little Nest',
    metaDescription:
      'Nursery admission in I-14/3 Islamabad for children ages 3–4 years. Oxford-based English phonics, concrete Montessori math, practical life & creative art at Little Nest.',
  },
  {
    slug: 'kindergarten-i14-islamabad',
    navLabel: 'Kindergarten in I-14 Islamabad',
    title: 'Kindergarten in I-14 Islamabad (Ages 4–6) | Little Nest',
    metaDescription:
      'Kindergarten (KG) in I-14/3 Islamabad for ages 4–6. Oxford-based reading fluency, Montessori math operations, science discovery & Grade 1 readiness at Little Nest.',
  },
  {
    slug: 'montessori-curriculum',
    navLabel: 'Montessori Curriculum',
    title: 'Montessori & Oxford Curriculum | Little Nest Islamabad',
    metaDescription:
      'Explore Little Nest Montessori’s curriculum in I-14/3 Islamabad: Oxford-based syllabus, Montessori hands-on learning, practical life, sensorial, English, math & Islamic values.',
  },
  {
    slug: 'montessori-fees-islamabad',
    navLabel: 'Montessori Fees & Value Guide',
    title: 'Affordable Montessori Fees I-14 Islamabad | Little Nest',
    metaDescription:
      'Transparent Montessori fee guide for Sector I-14 Islamabad. Learn what is included in Little Nest’s affordable Playgroup, Nursery & Kindergarten programs and 2026–27 discounts.',
  },
  {
    slug: 'montessori-vs-nursery-islamabad',
    navLabel: 'Montessori vs Nursery & Chains',
    title: 'Montessori vs Regular Nursery Islamabad | Little Nest',
    metaDescription:
      'Compare Little Nest Montessori in I-14/3 Islamabad against regular rote nurseries and expensive chain preschools across fees, class size, curriculum & shy-child care.',
  },
  {
    slug: 'what-to-look-for-preschool-islamabad',
    navLabel: 'What to Look for in a Preschool',
    title: 'What to Look for in a Preschool Islamabad | Little Nest',
    metaDescription:
      'Checklist for Islamabad parents choosing a preschool near you: age fit, Montessori approach, class size, timings, fees, documents, and visit tips.',
  },
  {
    slug: 'schools-near-me-islamabad-preschool-guide',
    navLabel: 'Schools Near Me Guide (Islamabad)',
    title: 'Schools Near Me: Islamabad Preschool Guide | Little Nest',
    metaDescription:
      'Find good preschools near you in Islamabad or Rawalpindi: search sectors, verify PEIRA or PEPRIS registration, compare first-year fees, and visit.',
  },
  {
    slug: 'admissions-2026-27',
    navLabel: 'School Admissions 2026–27',
    title: 'School Admissions 2026–27 I-14 Islamabad | Little Nest',
    metaDescription:
      'Apply for Session 2026–27 at Little Nest Montessori, Sector I-14/3 Islamabad. Open seats in Playgroup (2–3), Nursery (3–4) & Kindergarten (4–6) with morning campus tours.',
  },
  {
    slug: 'about-little-nest',
    navLabel: 'About Little Nest Montessori',
    title: 'About Little Nest Montessori | I-14/3 Islamabad',
    metaDescription:
      'Learn about Little Nest Montessori in Sector I-14/3 Islamabad: our nurturing team, Oxford-based & Montessori approach, verified 5.0 parent reviews & campus details.',
  },
];

export const DEDICATED_ROUTE_MAP: Record<DedicatedPageSlug, DedicatedRouteMeta> =
  DEDICATED_ROUTE_LIST.reduce(
    (acc, item) => {
      acc[item.slug] = item;
      return acc;
    },
    {} as Record<DedicatedPageSlug, DedicatedRouteMeta>,
  );

export function isDedicatedRouteSlug(value: string): value is DedicatedPageSlug {
  return Object.prototype.hasOwnProperty.call(DEDICATED_ROUTE_MAP, value);
}
