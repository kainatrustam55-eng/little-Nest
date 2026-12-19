export type DedicatedPageSlug =
  | 'montessori-i14-islamabad'
  | 'preschool-i14-islamabad'
  | 'playgroup-i14-islamabad'
  | 'nursery-i14-islamabad'
  | 'kindergarten-i14-islamabad'
  | 'montessori-curriculum'
  | 'montessori-fees-islamabad'
  | 'montessori-vs-nursery-islamabad'
  | 'what-to-look-for-preschool-islamabad'
  | 'schools-near-me-islamabad-preschool-guide'
  | 'admissions-2026-27'
  | 'about-little-nest';

export type PagePhotoSource =
  | 'classroomShapes'
  | 'cloudBanner'
  | 'admissionsPoster'
  | 'learningActivity'
  | 'outdoorPlay'
  | 'artCreative'
  | 'blogMorningWelcome'
  | 'blogMontessoriMaterials'
  | 'blogCalmClassroom'
  | 'preschoolGuide'
  | 'schoolsNearMeGuide';

export interface DedicatedPageSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface DedicatedPageFAQ {
  question: string;
  answer: string;
}

export interface DedicatedPageComparisonTable {
  heading: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DedicatedPageData {
  slug: DedicatedPageSlug;
  navLabel: string;
  breadcrumbLabel: string;
  searchIntent: string;
  title: string; // <= 68 chars for Bing & Google
  metaDescription: string;
  h1: string;
  eyebrow: string;
  lead: string;
  directAnswer: string; // 40-60 word concise answer for AI extraction
  photoSource: PagePhotoSource;
  photoAlt: string;
  photoCaption: string;
  highlights: { label: string; value: string }[];
  comparisonTable?: DedicatedPageComparisonTable;
  sections: DedicatedPageSection[];
  faqs: DedicatedPageFAQ[];
  relatedSlugs: DedicatedPageSlug[];
  ogImagePath?: string;
  datePublished?: string;
  dateModified?: string;
}

export const DEDICATED_PAGES: DedicatedPageData[] = [
  {
    slug: 'montessori-i14-islamabad',
    navLabel: 'Montessori in I-14/3 Islamabad',
    breadcrumbLabel: 'Montessori in I-14/3 Islamabad',
    searchIntent: 'School discovery',
    title: 'Montessori School in I-14/3 Islamabad | Little Nest',
    metaDescription:
      'Discover Little Nest Montessori at House 1460, Street 76, Sector I-14/3 Islamabad. Playgroup, Nursery & Kindergarten with Oxford-based syllabus & hands-on Montessori learning.',
    h1: 'Montessori School in I-14/3 Islamabad — Little Nest Montessori',
    eyebrow: 'Sector I-14/3, Islamabad • Ages 2 to 6',
    lead:
      'Little Nest Montessori is a warm, purpose-built early childhood institution at House No. 1460, Street 76, Sector I-14/3, Islamabad, serving families across I-14, I-15, I-16, H-13, G-13, and nearby Rawalpindi neighborhoods.',
    directAnswer:
      'Little Nest Montessori at House 1460, Street 76, Sector I-14/3, Islamabad offers Playgroup (ages 2–3), Nursery (3–4), and Kindergarten (4–6) Monday–Friday from 8:30 AM to 12:00 PM. Rated 5.0 stars on Google, it pairs an Oxford-based syllabus with Children’s House hands-on Montessori learning, small classes, and daily WhatsApp updates.',
    photoSource: 'blogMontessoriMaterials',
    photoAlt:
      'Montessori learning materials and wooden sensorial tools at Little Nest Montessori in Sector I-14/3 Islamabad',
    photoCaption:
      'Prepared Montessori shelves designed for calm, focused exploration in Sector I-14/3, Islamabad.',
    highlights: [
      { label: 'Campus Address', value: 'House No. 1460, Street 76, Sector I-14/3, Islamabad' },
      { label: 'Programs Offered', value: 'Playgroup (2–3), Nursery (3–4), Kindergarten (4–6)' },
      { label: 'Learning Approach', value: 'Oxford-based syllabus with Montessori-inspired hands-on learning' },
      { label: 'Parent Communication', value: 'Daily WhatsApp classroom & progress updates' },
    ],
    sections: [
      {
        heading: 'A Neighborhood Montessori Campus Close to Home in I-14/3',
        paragraphs: [
          'For young children aged 2 to 6, long daily commutes in city traffic drain energy before the school day even begins. Little Nest Montessori was founded right inside Sector I-14/3, Islamabad so toddlers and preschoolers can arrive calm, alert, and happy within minutes of leaving home.',
          'Families from I-14/1, I-14/2, I-14/3, I-14/4, Sector I-15, Sector I-16, H-13, and nearby Peshawar Road / Westridge Rawalpindi reach our campus cleanly along a quiet residential street without crowded commercial traffic at drop-off.',
        ],
        bullets: [
          'Half-day morning schedule: Monday to Friday, 8:30 AM – 12:00 PM',
          'Child-sized furniture, tactile wooden Montessori trays, and safe outdoor play garden',
          'Trained female educators maintaining small class ratios—ideal for shy or first-time learners',
          'Transparent parent partnership with daily WhatsApp updates on classroom activities',
        ],
      },
      {
        heading: 'Children’s House Style Early Years & Hands-On Montessori Activities',
        paragraphs: [
          'Parents searching in Islamabad for an authentic Children’s House (Casa dei Bambini) style experience for ages 3 to 6 alongside toddler Playgroup (ages 2–3) value real tactile learning over rote memory drills. Across Nursery and Kindergarten, our prepared shelves cover all classic Montessori early-years domains: Practical Life, Sensorial discrimination, phonetic Language, concrete Mathematics, and Cultural wonder.',
          'Paired smoothly with our Oxford-based English and numeracy syllabus, children work directly with Pink Tower cubes, Knobbed Cylinders, Sandpaper Letters, Counting Rods, and Golden Beads so confidence develops naturally before primary school.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where exactly is Little Nest Montessori located in Islamabad?',
        answer:
          'We are located at House No. 1460, Street 76, Sector I-14/3, Islamabad, Pakistan—minutes from I-14/1, I-14/2, I-15, I-16, H-13, and Peshawar Road Rawalpindi.',
      },
      {
        question: 'Does Little Nest Montessori follow Children’s House style hands-on activities?',
        answer:
          'Yes. Nursery (3–4) and Kindergarten (4–6) cover the classic Montessori early-years Children’s House domains—practical life, sensorial apparatus, phonics, concrete math, and cultural learning—alongside Toddler Playgroup (2–3) and an Oxford-based syllabus.',
      },
      {
        question: 'How can parents visit the Sector I-14/3 campus before applying?',
        answer:
          'Parents can schedule a morning tour (Monday–Friday, 8:30 AM – 12:00 PM) via our Book Visit form or by calling/WhatsApp at +92 344 0555262.',
      },
    ],
    relatedSlugs: ['preschool-i14-islamabad', 'montessori-curriculum', 'montessori-fees-islamabad', 'admissions-2026-27'],
  },
  {
    slug: 'preschool-i14-islamabad',
    navLabel: 'Preschool in I-14 Islamabad',
    breadcrumbLabel: 'Preschool in I-14 Islamabad',
    searchIntent: 'Preschool search',
    title: 'Preschool in I-14 Islamabad | Little Nest Montessori',
    metaDescription:
      'Looking for a caring preschool in I-14 Islamabad? Little Nest Montessori offers Playgroup, Nursery & KG (ages 2–6), Oxford-based syllabus, and daily WhatsApp updates.',
    h1: 'Preschool in I-14 Islamabad — Safe, Joyful Early Learning',
    eyebrow: 'Preschool in I-14 Islamabad • Ages 2 to 6 Years',
    lead:
      'Little Nest Montessori gives children in Sector I-14 Islamabad a calm, loving first school experience built around hands-on discovery, language confidence, Islamic manners, and daily WhatsApp communication with parents.',
    directAnswer:
      'Little Nest Montessori is a warm neighborhood preschool in Sector I-14/3, Islamabad for children aged 2 to 6 across Playgroup, Nursery, and Kindergarten. Morning classes run Monday to Friday (8:30 AM – 12:00 PM) with trained female teachers, Children’s House hands-on trays, an Oxford-based syllabus, and daily WhatsApp parent updates.',
    photoSource: 'classroomShapes',
    photoAlt:
      'Preschool students exploring wooden shapes and early learning workbooks at Little Nest Montessori in I-14 Islamabad',
    photoCaption:
      'Hands-on shape matching and early workbook readiness in our I-14/3 preschool classroom.',
    highlights: [
      { label: 'Preschool Stages', value: 'Playgroup (2–3 Yrs) • Nursery (3–4 Yrs) • Kindergarten (4–6 Yrs)' },
      { label: 'Location', value: 'Sector I-14/3, Islamabad (near I-15, I-16 & Rawalpindi)' },
      { label: 'Daily Hours', value: 'Monday – Friday, 8:30 AM – 12:00 PM' },
      { label: 'Syllabus & Approach', value: 'Oxford-based syllabus + Montessori hands-on learning' },
    ],
    sections: [
      {
        heading: 'What Parents Should Expect From a Quality Preschool in I-14',
        paragraphs: [
          'A great preschool is measured by how safe a child feels walking through the door each morning. At Little Nest Montessori, our classrooms are thoughtfully scaled to a young child’s height, free from harsh noise or screen dependency, and guided by patient female educators who know every child’s temperament.',
          'Each morning balances calm Montessori work time, circle-time storytelling, outdoor fresh-air play, creative art, and respectful Islamic social habits (Adab) such as greeting with Salam, sharing kindly, and saying Shukriya.',
        ],
        bullets: [
          'Warm settling-in routine for first-time preschoolers',
          'Practical life skills: pouring, fastening, tidying up, and personal hygiene',
          'Bilingual spoken confidence alongside Oxford English phonics & early math',
          'Daily WhatsApp updates keeping parents informed without waiting for term reports',
        ],
      },
      {
        heading: 'Seamless Progression From Playgroup to Kindergarten',
        paragraphs: [
          'Because all three early-years stages—Playgroup, Nursery, and Kindergarten—operate under one roof in Sector I-14/3, children never have to switch schools between ages 2 and 6. Educators coordinate closely across levels so each student steps up when ready.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Little Nest Montessori accept beginners who have never been to preschool before?',
        answer:
          'Yes! Most toddlers join us as their very first preschool at age 2 or 3. Our gentle separation approach allows children to bond comfortably with their classroom guide.',
      },
      {
        question: 'Do parents receive regular updates about their preschooler’s day?',
        answer:
          'Yes, parents receive daily WhatsApp updates sharing highlights of activities, routines, and milestones.',
      },
      {
        question: 'What are the preschool timings in Sector I-14/3?',
        answer:
          'Morning preschool hours run Monday through Friday from 8:30 AM to 12:00 PM.',
      },
    ],
    relatedSlugs: ['playgroup-i14-islamabad', 'nursery-i14-islamabad', 'kindergarten-i14-islamabad', 'admissions-2026-27'],
  },
  {
    slug: 'playgroup-i14-islamabad',
    navLabel: 'Playgroup in I-14 Islamabad',
    breadcrumbLabel: 'Playgroup in I-14 Islamabad',
    searchIntent: 'Toddler admission',
    title: 'Playgroup in I-14 Islamabad (Ages 2–3) | Little Nest',
    metaDescription:
      'Gentle Playgroup admission in Sector I-14/3 Islamabad for toddlers ages 2–3 years. Sensory play, spoken language, fine motor growth & daily WhatsApp parent updates.',
    h1: 'Playgroup in I-14 Islamabad for Toddlers (Ages 2–3 Years)',
    eyebrow: 'Playgroup Program • Ages 2 to 3 Years',
    lead:
      'Our Playgroup program in Sector I-14/3, Islamabad welcomes 2-to-3-year-olds with patience, gentle sensory stations, circle songs, and calm separation support designed around how toddlers actually learn.',
    directAnswer:
      'Little Nest Montessori’s Playgroup in Sector I-14/3, Islamabad welcomes toddlers aged 2 to 3 years into calm, small-ratio morning classes (8:30 AM – 12:00 PM, Mon–Fri). Trained female teachers guide gentle separation transitions, sensory Montessori pouring and sorting trays, spoken English and Urdu vocabulary, outdoor play, and daily WhatsApp parent updates.',
    photoSource: 'learningActivity',
    photoAlt:
      'Toddlers in Playgroup working with colorful Montessori sensorial cylinders and sorting materials in I-14 Islamabad',
    photoCaption:
      'Toddler sensorial exploration and joyful fine-motor activities in Playgroup at Sector I-14/3.',
    highlights: [
      { label: 'Age Group', value: '2 – 3 Years (Toddlers)' },
      { label: 'Core Focus', value: 'Emotional comfort, spoken vocabulary, sensory play & motor control' },
      { label: 'Classroom Hours', value: '8:30 AM – 12:00 PM (Monday – Friday)' },
      { label: 'Parent Peace of Mind', value: 'Gentle settling routine + daily WhatsApp updates' },
    ],
    sections: [
      {
        heading: 'Gentle Separation Support for First-Time School Parents',
        paragraphs: [
          'Letting go of a two-year-old at the school gate is an emotional milestone for parents as well as toddlers. At Little Nest Montessori, teachers greet each child at eye level, invite them toward an engaging water-pouring or wooden cylinder tray, and send parents timely WhatsApp reassurance once their toddler settles into play.',
          'We never force toddlers into silent sitting or premature pencil holding. Instead, Playgroup builds the hand strength, spoken curiosity, and emotional trust that make Nursery and Kindergarten effortless later.',
        ],
        bullets: [
          'Montessori practical life trays: spooning, pouring, transferring, and folding',
          'Tactile sensorial puzzles, stacking blocks, and color matching baskets',
          'Action rhymes, picture books, and everyday English & Urdu vocabulary building',
          'Safe outdoor garden time, group snack manners, and cooperative play',
        ],
      },
      {
        heading: 'Skills Toddlers Gain in Playgroup',
        paragraphs: [
          'By the end of the Playgroup year, parents notice calmer morning routines, richer two-to-four-word sentences, better pincer grasp from pegging and clay work, and genuine excitement to greet friends and teachers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the minimum age for Playgroup admission in I-14 Islamabad?',
        answer:
          'Children can join Playgroup starting at 2 years old (2–3 years bracket).',
      },
      {
        question: 'Is Playgroup focused on writing or play-based Montessori activities?',
        answer:
          'Playgroup focuses on sensory play, practical life coordination, spoken language, songs, and finger-strengthening activities—giving tiny hands strong pre-writing readiness without stressful drills.',
      },
      {
        question: 'How do I know if my toddler stops crying after drop-off?',
        answer:
          'Our teachers provide prompt WhatsApp updates and photos so parents have complete peace of mind during the settling-in days.',
      },
    ],
    relatedSlugs: ['nursery-i14-islamabad', 'preschool-i14-islamabad', 'montessori-curriculum', 'admissions-2026-27'],
  },
  {
    slug: 'nursery-i14-islamabad',
    navLabel: 'Nursery School in I-14 Islamabad',
    breadcrumbLabel: 'Nursery School in I-14 Islamabad',
    searchIntent: 'Nursery admission & first-time school starters',
    title: 'Nursery School in I-14 Islamabad (Ages 3–4) | Little Nest',
    metaDescription:
      'Looking for nursery classes in Pakistan for a first-time starter? Little Nest (I-14/3 Islamabad) offers gentle Nursery (3–4), Montessori & Oxford phonics.',
    h1: 'Nursery School in I-14 Islamabad (Ages 3–4 Years)',
    eyebrow: 'Nursery Program • First-Time School Starters • Ages 3 to 4',
    lead:
      'Designed for 3-to-4-year-olds—including children starting school for the very first time—our Nursery in Sector I-14/3 Islamabad blends gentle settling-in support, small classes, Oxford-based phonics, and hands-on Montessori learning.',
    directAnswer:
      'For a child starting school for the first time in Pakistan, the best nursery classes combine small ratios, gentle gradual settling, trained female teachers, hands-on Montessori learning, and half-day timings. In Sector I-14/3 Islamabad, Little Nest Montessori welcomes first-time Nursery starters (ages 3–4, no Playgroup required) with Oxford-based phonics, daily WhatsApp updates, and outdoor play.',
    photoSource: 'artCreative',
    photoAlt:
      'Nursery students engaging in creative art, phonics, and Montessori hands-on activities at Little Nest Islamabad',
    photoCaption:
      'Gentle first-time school settling, creative expression, and phonetic discovery in Nursery.',
    datePublished: '2026-11-15',
    dateModified: '2026-12-19',
    highlights: [
      { label: 'Age & Entry', value: '3–4 Years (First-time starters welcome; no Playgroup needed)' },
      { label: 'Settling Support', value: 'Gentle gradual drop-off + daily WhatsApp parent updates' },
      { label: 'Curriculum', value: 'Oxford-based syllabus + Children’s House Montessori trays' },
      { label: 'Campus & Hours', value: 'Sector I-14/3, Islamabad · Mon–Fri, 8:30 AM – 12:00 PM' },
    ],
    comparisonTable: {
      heading: 'What to Look for in Nursery Classes in Pakistan for First-Time Starters',
      caption: 'A practical checklist for parents enrolling a 3-to-4-year-old into school for the very first time.',
      headers: ['What First-Time Starters Need', 'Why It Matters', 'At Little Nest Montessori (I-14/3)'],
      rows: [
        ['Gentle settling-in plan', 'First-day tears are normal; rushing separation creates anxiety', 'Patient female teachers greet children at eye level with gradual adjustment'],
        ['Direct Nursery entry', 'Not every family starts school at age 2 in Playgroup', 'Ages 3–4 can join Nursery directly with zero prior preschool required'],
        ['Small class size & calm room', 'Shy or sensitive beginners need individual attention', 'Small teacher-to-child ratios on a quiet residential campus'],
        ['Hands-on learning vs rote drills', 'Early forced tracing frustrates little hands', 'Sandpaper Letters, Number Rods, Pink Tower & practical life before worksheets'],
        ['Half-day morning schedule', 'Young beginners tire quickly on long commercial schedules', 'Mon–Fri, 8:30 AM – 12:00 PM with snack manners & outdoor garden play'],
        ['Daily parent reassurance & clear fees', 'Toddlers cannot always describe their morning day', 'Daily WhatsApp updates + 25% off Session 2026–27 admission fee (confirm terms)'],
      ],
    },
    sections: [
      {
        heading: 'Best Nursery Classes in Pakistan for a Child Starting School for the First Time',
        paragraphs: [
          'Across Pakistan, there is no single "best" nursery school for every family—the strongest nursery class for a first-time starter is one that matches your child’s temperament, keeps classes small, communicates clearly with parents, and runs a realistic morning commute. Always verify registration directly (PEIRA for Islamabad, PEPRIS for Rawalpindi) and request written first-year fees before paying.',
          'At Little Nest Montessori in Sector I-14/3, Islamabad, Nursery (ages 3–4) is specifically designed to welcome first-time beginners alongside continuing Playgroup students. Even if your child has never attended Playgroup, our trained female teachers help them settle gently into classroom routines without formal entry tests or stressful board-copying drills.',
        ],
        bullets: [
          'Small residential campus away from noisy commercial traffic—ideal for first-time commuters from I-14, I-15, I-16, H-13, G-13, and nearby Rawalpindi',
          'Half-day morning hours (8:30 AM – 12:00 PM, Mon–Fri) suited to 3-to-4-year-old stamina',
          'Trained female educators providing prompt, daily WhatsApp classroom updates for parents’ peace of mind',
          'Bilingual English and Urdu phonics paired with Islamic Adab and Pakistani cultural awareness',
        ],
      },
      {
        heading: 'First-Week Settling-In Routine for Nursery Beginners',
        paragraphs: [
          'For a child stepping into a classroom for the first time, the first morning focuses on comfort, trust, and curiosity—not worksheets. Teachers invite beginners toward welcoming sensory trays (pouring, clay, wooden puzzles, color sorting), circle rhymes, and outdoor garden play so school begins to feel like a calm second home.',
          'Parents are encouraged to bring a familiar healthy home snack and water bottle, share any comfort routines during drop-off, and watch for daily WhatsApp highlights as their child adjusts over days or weeks at their own pace.',
        ],
      },
      {
        heading: 'From Spoken Words to Joyful Phonics & Counting',
        paragraphs: [
          'Between ages 3 and 4, children enter an extraordinary sensitive period for sounds, patterns, and independence. In Nursery at Little Nest Montessori, students trace sandpaper letter shapes with their fingers while hearing crisp phonetic sounds alongside structured Oxford English reading foundations.',
          'In mathematics, children handle Montessori number rods and spindle boxes so quantities from 1 to 20 carry real physical meaning before they write numerals in workbooks.',
        ],
        bullets: [
          'Oxford-aligned English letter sounds, picture-word association, and oral blending',
          'Tactile number rods, spindle boxes, and shape geometry cabinets',
          'Practical life skills: buttoning, zipping, pouring, cleaning spills, and caring for plants',
          'Painting, scissor skills, clay modeling, Islamic stories, and daily WhatsApp updates',
        ],
      },
      {
        heading: 'Developing Calm Focus & Classroom Independence',
        paragraphs: [
          'Nursery children learn how to select an activity from a low shelf, carry it respectfully to a work mat, complete the task independently, and return every piece neatly—habits that benefit both academics and home life.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What are the best nursery classes in Pakistan for a child starting school for the first time?',
        answer:
          'The best nursery classes for first-time starters in Pakistan offer small class sizes, gentle gradual settling, trained female teachers, hands-on Montessori learning over rote drills, manageable half-day hours, and clear parent communication. In Sector I-14/3, Islamabad, Little Nest Montessori welcomes first-time Nursery beginners (ages 3–4, no Playgroup required) Mon–Fri, 8:30 AM – 12:00 PM, with Oxford-based phonics, Children’s House trays, daily WhatsApp updates, and a 5.0 Google rating.',
      },
      {
        question: 'Can my 3-year-old join Nursery directly without Playgroup?',
        answer:
          'Yes! Children aged 3 to 4 years can enroll directly in Nursery even if they did not attend Playgroup previously.',
      },
      {
        question: 'What syllabus do Nursery students follow at Little Nest Montessori?',
        answer:
          'Nursery combines an Oxford-based early-years syllabus for English and numeracy with Montessori-inspired hands-on practical life and sensorial apparatus.',
      },
      {
        question: 'Are Islamic values included in the Nursery daily routine?',
        answer:
          'Yes, children practice gentle everyday Adab—short morning Duas, gratitude, honesty, cleanliness, and kindness toward classmates.',
      },
    ],
    relatedSlugs: ['playgroup-i14-islamabad', 'kindergarten-i14-islamabad', 'what-to-look-for-preschool-islamabad', 'admissions-2026-27'],
  },
  {
    slug: 'kindergarten-i14-islamabad',
    navLabel: 'Kindergarten in I-14 Islamabad',
    breadcrumbLabel: 'Kindergarten in I-14 Islamabad',
    searchIntent: 'KG admission',
    title: 'Kindergarten in I-14 Islamabad (Ages 4–6) | Little Nest',
    metaDescription:
      'Kindergarten (KG) in I-14/3 Islamabad for ages 4–6. Oxford-based reading fluency, Montessori math operations, science discovery & Grade 1 readiness at Little Nest.',
    h1: 'Kindergarten in I-14 Islamabad (Ages 4–6 Years)',
    eyebrow: 'Kindergarten Program • Ages 4 to 6 Years',
    lead:
      'Little Nest Montessori’s Kindergarten (KG) in Sector I-14/3, Islamabad equips 4-to-6-year-olds with confident English reading, concrete arithmetic operations, expressive writing, Islamic values, and seamless readiness for Grade 1.',
    directAnswer:
      'Kindergarten at Little Nest Montessori in Sector I-14/3, Islamabad prepares children aged 4 to 6 for Grade 1 across Islamabad and Rawalpindi. Combining an Oxford-based English and mathematics syllabus with Montessori Golden Beads, phonics fluency, Urdu reading, science curiosity, and Islamic Adab, morning classes run Monday–Friday, 8:30 AM – 12:00 PM.',
    photoSource: 'blogCalmClassroom',
    photoAlt:
      'Kindergarten students focused on independent reading, writing, and Montessori activities in Sector I-14/3 Islamabad',
    photoCaption:
      'Confident reading, math comprehension, and joyful preparation for primary school.',
    highlights: [
      { label: 'Age Group', value: '4 – 6 Years' },
      { label: 'Academic Foundation', value: 'Oxford-based syllabus with Montessori concrete learning' },
      { label: 'Primary Readiness', value: 'Reading fluency, addition/subtraction, sentence writing & Urdu' },
      { label: 'Daily Updates', value: 'Ongoing parent communication via daily WhatsApp updates' },
    ],
    sections: [
      {
        heading: 'Confident Readers, Thinkers, and Problem Solvers',
        paragraphs: [
          'Kindergarten parents want reassurance that their child will transition effortlessly into primary school interviews and Grade 1 classrooms in Islamabad or Rawalpindi. Rather than dry memorization, Little Nest Kindergarten bridges Montessori concrete apparatus with an Oxford-based English and mathematics syllabus.',
          'Students blend digraphs and sight words into independent reading, write neat short sentences with proper spacing, and explore place value, addition, and subtraction through hands-on bead materials and structured practice.',
        ],
        bullets: [
          'English reading comprehension, storytelling, dictation, and neat handwriting',
          'Mathematics: numbers up to 100+, concrete addition/subtraction, time, and geometry',
          'Urdu reading and simple sentence recognition alongside English confidence',
          'Science & Cultural Studies: plants, seasons, maps, solar system, and Islamic character',
        ],
      },
      {
        heading: 'Poised Communication & Positive School Habits',
        paragraphs: [
          'By graduation, Little Nest Kindergarteners can articulate ideas clearly in front of peers, organize their own stationery and bags, collaborate respectfully, and look forward to primary school with confidence.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Kindergarten prepare children for reputable primary schools in Islamabad?',
        answer:
          'Yes. Our combination of an Oxford-based syllabus, phonics fluency, concrete mathematics, and confident spoken communication prepares Kindergarten graduates smoothly for Grade 1.',
      },
      {
        question: 'What ages are eligible for Kindergarten at Little Nest Montessori?',
        answer:
          'Kindergarten serves children aged 4 to 6 years.',
      },
      {
        question: 'How are parents kept updated on Kindergarten progress?',
        answer:
          'Along with regular parent check-ins, families receive daily WhatsApp updates highlighting lessons, creative work, and classroom milestones.',
      },
    ],
    relatedSlugs: ['nursery-i14-islamabad', 'montessori-curriculum', 'admissions-2026-27', 'about-little-nest'],
  },
  {
    slug: 'montessori-curriculum',
    navLabel: 'Montessori Curriculum',
    breadcrumbLabel: 'Montessori Curriculum',
    searchIntent: 'Learning approach',
    title: 'Montessori & Oxford Curriculum | Little Nest Islamabad',
    metaDescription:
      'Explore Little Nest Montessori’s curriculum in I-14/3 Islamabad: Oxford-based syllabus, Montessori hands-on learning, practical life, sensorial, English, math, Islamic values & daily WhatsApp updates.',
    h1: 'Our Montessori & Oxford Curriculum — How Children Learn',
    eyebrow: 'Learning Approach • Playgroup, Nursery & Kindergarten',
    lead:
      'At Little Nest Montessori in Sector I-14/3, Islamabad, every school morning pairs a structured Oxford-based syllabus with authentic, Montessori-inspired hands-on learning—plus daily WhatsApp updates so parents stay connected every step of the way.',
    directAnswer:
      'Little Nest Montessori’s curriculum in Sector I-14/3, Islamabad integrates an Oxford-based English and math syllabus with authentic Children’s House hands-on Montessori learning for ages 2 to 6. Students explore Practical Life, Sensorial trays, Sandpaper Letters, and Golden Beads alongside creative art, outdoor garden play, Islamic values (Adab), and daily WhatsApp updates.',
    photoSource: 'blogMorningWelcome',
    photoAlt:
      'Montessori teacher welcoming student and guiding hands-on materials at Little Nest Montessori Islamabad',
    photoCaption:
      'Guided discovery combining Oxford foundations, Montessori materials, and warm teacher mentorship.',
    highlights: [
      { label: 'Core Syllabus', value: 'Oxford-based English & numeracy foundations' },
      { label: 'Pedagogy', value: 'Montessori-inspired, hands-on activity-based learning' },
      { label: 'Character & Creativity', value: 'Art, crafts, outdoor play & gentle Islamic values (Adab)' },
      { label: 'Parent Updates', value: 'Daily WhatsApp updates sharing real classroom moments' },
    ],
    comparisonTable: {
      heading: 'Program Progression Comparison (Ages 2 to 6)',
      caption: 'How Little Nest Montessori scales hands-on Montessori materials alongside the Oxford-based syllabus across every stage.',
      headers: ['Stage', 'Ages', 'Core Montessori Materials', 'Oxford & Skill Focus', 'Schedule'],
      rows: [
        ['Playgroup', '2–3 Years', 'Pouring trays, Pink Tower, Knobbed Cylinders, sorting', 'Spoken vocabulary, sensory motor control & gentle separation', 'Mon–Fri, 8:30–12:00'],
        ['Nursery', '3–4 Years', 'Sandpaper Letters, Number Rods, Spindle Boxes', 'Oxford early phonics, counting 1–20 & practical life habits', 'Mon–Fri, 8:30–12:00'],
        ['Kindergarten', '4–6 Years', 'Movable Alphabet, Golden Beads, Puzzle Maps', 'Reading fluency, +/- operations, Urdu & Grade 1 readiness', 'Mon–Fri, 8:30–12:00'],
      ],
    },
    sections: [
      {
        heading: 'Oxford-Based Syllabus with Montessori-Inspired Hands-On Learning',
        paragraphs: [
          'Children learn deepest when their hands and minds work together. Rather than asking toddlers and preschoolers to memorize pages blindly, we follow a carefully paced Oxford-based syllabus brought alive through Montessori-inspired, hands-on materials.',
          'Before a child writes a letter or solves a sum on paper in their Oxford workbook, they touch the texture, manipulate wooden shapes or counting rods, and understand the concept physically.',
        ],
      },
      {
        heading: 'Practical Life Activities & Sensorial Learning',
        paragraphs: [
          'Practical life exercises sit at the heart of every Montessori classroom because real-world independence builds concentration and self-respect. Children pour water calmly without spilling, scoop grains, polish, button dressing frames, fold cloths, and care for plants and shared shelves.',
          'Sensorial learning trays—pink towers, knobbed cylinders, color tablets, geometric solids, and sound boxes—sharpen observation, size comparison, pattern recognition, and fine motor coordination.',
        ],
      },
      {
        heading: 'English & Mathematics Foundations',
        paragraphs: [
          'Language development progresses from rich bilingual conversation and nursery rhymes in Playgroup, through sandpaper phonics and sound blending in Nursery, to confident reading comprehension, vocabulary building, and neat sentence writing in Kindergarten.',
          'Mathematics starts with tactile quantity awareness (number rods, spindle boxes, bead bars) and advances smoothly into place value, number operations, comparisons, and shapes aligned with our Oxford-based progression.',
        ],
      },
      {
        heading: 'Children’s House Stages (Ages 3–6) & Playgroup (Ages 2–3)',
        paragraphs: [
          'Traditional Montessori divides early education into toddler readiness (ages 2–3) and the Children’s House (ages 3–6) phase. At Little Nest Montessori, Playgroup welcomes 2-year-olds into calm sensory and spoken language discovery, while Nursery and Kindergarten build Children’s House skills across Practical Life, Sensorial awareness, phonetic Language, concrete Mathematics, and Cultural studies.',
        ],
      },
      {
        heading: 'Hands-On Montessori Activities vs. Passive Preschool Drills',
        paragraphs: [
          'Before writing words or solving sums on paper in their Oxford-aligned workbooks, children handle tactile Pink Tower blocks, Knobbed Cylinders, Sandpaper Letters, Spindle Boxes, and Golden Beads. Because children physically see and touch concepts first, early reading and math click without frustration.',
        ],
      },
      {
        heading: 'Creative Activities, Islamic Values & Daily WhatsApp Updates',
        paragraphs: [
          'Childhood belongs to imagination and moral warmth. Every week includes painting, clay work, storytelling, garden play, and joyful Islamic character education—practicing short daily Duas, truthfulness, gratitude, respect for elders, and caring for friends.',
          'To keep families genuinely involved, parents receive daily WhatsApp updates sharing classroom activities, learning highlights, and cheerful photos—so you always feel close to your child’s morning at Little Nest.',
        ],
        bullets: [
          'Oxford-based syllabus paced naturally to each age stage (2–3, 3–4, 4–6 years)',
          'Montessori practical life stations for independence, patience, and coordination',
          'Sensorial trays building focus, logic, and pre-math perception',
          'Phonetic English & concrete math foundations without stressful rote cramming',
          'Creative crafts, outdoor gross-motor play, and gentle Islamic values (Adab)',
          'Daily WhatsApp updates straight from our Sector I-14/3 campus',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why combine an Oxford-based syllabus with Montessori learning?',
        answer:
          'Montessori materials build real conceptual understanding, focus, and motor control, while the Oxford-based syllabus provides structured English and math progression recognized by primary schools across Islamabad.',
      },
      {
        question: 'Which hands-on Montessori activities teach early skills at Little Nest?',
        answer:
          'Children work daily with pouring and scooping practical life trays, Pink Tower and knobbed cylinders, tactile sandpaper phonics letters, and Montessori counting rods and golden beads before workbook writing.',
      },
      {
        question: 'How do daily WhatsApp updates work for parents?',
        answer:
          'Teachers share daily classroom updates and highlights directly with parents via WhatsApp so you know what your child explored, practiced, and enjoyed each morning.',
      },
    ],
    relatedSlugs: ['playgroup-i14-islamabad', 'nursery-i14-islamabad', 'montessori-fees-islamabad', 'admissions-2026-27'],
  },
  {
    slug: 'montessori-fees-islamabad',
    navLabel: 'Montessori Fees & Value Guide',
    breadcrumbLabel: 'Montessori Fees & Value',
    searchIntent: 'Affordable Montessori fees inquiry',
    title: 'Affordable Montessori Fees I-14 Islamabad | Little Nest',
    metaDescription:
      'Transparent Montessori fee guide for Sector I-14 Islamabad. Learn what is included in Little Nest’s affordable Playgroup, Nursery & Kindergarten programs and 2026–27 discounts.',
    h1: 'Affordable Montessori School Fees in Sector I-14 Islamabad',
    eyebrow: 'Transparent Parent Fee Guide • Session 2026–27',
    lead:
      'Many Islamabad families feel priced out by high-overhead private school chains or confused by hidden charges. Little Nest Montessori in Sector I-14/3 is structured to keep quality Oxford-based and Montessori hands-on early education genuinely affordable for local families.',
    directAnswer:
      'Little Nest Montessori in Sector I-14/3, Islamabad keeps preschool fees affordable for local families by operating a calm residential campus without commercial chain markups. Tuition includes daily classroom Montessori apparatus, art supplies, outdoor play, and WhatsApp updates during morning hours (8:30 AM – 12:00 PM), with Session 2026–27 admission discounts available via +92 344 0555262.',
    photoSource: 'admissionsPoster',
    photoAlt:
      'Little Nest Montessori affordable early childhood admissions 2026-27 in Sector I-14/3 Islamabad',
    photoCaption:
      'Honest, neighborhood Montessori education with discounted Session 2026–27 admission seats.',
    highlights: [
      { label: 'Program Structure', value: 'Monthly Tuition + Session 2026–27 Admission Discount' },
      { label: 'Included In Campus Morning', value: 'Montessori apparatus, craft supplies & daily WhatsApp updates' },
      { label: 'Ages Served', value: 'Playgroup (2–3), Nursery (3–4) & Kindergarten (4–6)' },
      { label: 'Get Exact Fee Sheet', value: 'Call or WhatsApp +92 344 0555262 (Mon–Fri, 8:30–12:00)' },
    ],
    comparisonTable: {
      heading: 'Fee Transparency: What Tuition Covers vs. Optional Items',
      caption: 'Clear cost comparison between Little Nest Montessori’s residential I-14/3 campus and typical high-overhead city school chains.',
      headers: ['Cost / Provision Item', 'Little Nest Montessori (I-14/3)', 'Large Chain Preschools in Islamabad'],
      rows: [
        ['Campus Overhead Model', 'Calm residential street (no commercial markup)', 'High commercial building & franchise royalties'],
        ['Classroom Montessori Materials', 'Included (Pink Tower, Sandpaper Letters, Golden Beads)', 'Often limited to shared display sets or add-on activity fees'],
        ['Routine Crafts & Outdoor Play', 'Included inside daily morning program', 'Frequently billed under annual activity/resource charges'],
        ['Parent Updates & Class Size', 'Daily WhatsApp updates & small teacher ratio included', 'Often relies on brief term-end parent-teacher meetings'],
        ['Books & Daily Snacks', 'Grade-level Oxford books & home-packed healthy snack', 'Uniform bundles, books & compulsory canteen/cafeteria fees'],
      ],
    },
    sections: [
      {
        heading: 'How Our Fee Structure Keeps Quality Montessori Affordable in I-14',
        paragraphs: [
          'Across Islamabad, monthly preschool tuition varies widely depending on sector, commercial overhead, and brand markups. Because Little Nest operates out of a dedicated, peaceful residential campus right inside Sector I-14/3 rather than an expensive multi-acre commercial complex, parents do not pay inflated corporate branding markups.',
          'Families enrolling early for Session 2026–27 across Playgroup, Nursery, and Kindergarten can also avail 25% OFF on the admission fee, keeping initial enrollment straightforward and budget-friendly.',
        ],
        bullets: [
          'No misleading commercial surcharge—clear breakdown shared before any commitment',
          'Playgroup (ages 2–3), Nursery (ages 3–4), and Kindergarten (ages 4–6) under one roof',
          'Full use of wooden Montessori sensorial, practical life, and concrete math materials in class',
          'Classroom art materials, outdoor garden supervision, and daily WhatsApp parent updates included',
        ],
      },
      {
        heading: 'What Is Usually Covered vs. Brought From Home in Islamabad Preschools',
        paragraphs: [
          'When comparing Montessori school fees in Islamabad, always ask admissions teams what sits outside tuition. At Little Nest Montessori, tactile Montessori apparatus and classroom art supplies are provided in class, while Oxford-based syllabus books/stationery lists are shared transparently by grade level.',
          'Like most half-day morning preschools in Pakistan (8:30 AM – 12:00 PM), parents pack a fresh, healthy home snack and water bottle each morning so families stay in complete control of their toddler’s nutrition and allergies.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do parents get the exact monthly fee and 2026–27 discounted admission details?',
        answer:
          'Message us directly on WhatsApp at +92 344 0555262 or visit House No. 1460, Street 76, Sector I-14/3 between 8:30 AM and 12:00 PM Monday–Friday for the current Playgroup, Nursery, and Kindergarten fee breakdown.',
      },
      {
        question: 'Are classroom Montessori materials and craft activities included in tuition?',
        answer:
          'Yes. Daily use of wooden Montessori practical life, sensorial, phonics, and concrete math apparatus plus routine art supplies and daily WhatsApp updates are included in the campus program.',
      },
      {
        question: 'Do you offer a morning trial visit before paying admission fees?',
        answer:
          'Yes! Parents are encouraged to tour classrooms during morning class hours (8:30 AM – 12:00 PM) and meet teachers before completing enrollment.',
      },
    ],
    relatedSlugs: ['admissions-2026-27', 'montessori-vs-nursery-islamabad', 'montessori-i14-islamabad', 'montessori-curriculum'],
  },
  {
    slug: 'montessori-vs-nursery-islamabad',
    navLabel: 'Montessori vs Nursery & Chains',
    breadcrumbLabel: 'Montessori vs Nursery & Chains',
    searchIntent: 'Comparison & alternatives query',
    title: 'Montessori vs Regular Nursery Islamabad | Little Nest',
    metaDescription:
      'Compare Little Nest Montessori in I-14/3 Islamabad against regular rote nurseries and expensive chain preschools across fees, class size, curriculum & shy-child care.',
    h1: 'Montessori vs Regular Nursery & Chain Schools in Islamabad',
    eyebrow: 'Honest Parent Comparison • Ages 2 to 6',
    lead:
      'Parents comparing preschool options in Islamabad often weigh neighborhood Montessori campuses against large private school chains or traditional rote-memory nurseries. Here is a clear, side-by-side comparison to help you choose what suits your child.',
    directAnswer:
      'Unlike crowded chain schools with high fees or traditional rote nurseries focused on early memorizing, Little Nest Montessori in Sector I-14/3, Islamabad combines authentic hands-on Montessori trays with a structured Oxford-based syllabus. Small classes, half-day morning timings (8:30 AM – 12:00 PM), gentle shy-child care, and residential affordability deliver stronger early readiness.',
    photoSource: 'blogMontessoriMaterials',
    photoAlt:
      'Hands-on Montessori wooden blocks, pouring trays, and phonics tools compared to traditional rote worksheets at Little Nest Islamabad',
    photoCaption:
      'Tactile Montessori learning builds genuine focus and curiosity without stressful rote drills.',
    highlights: [
      { label: 'Method', value: 'Montessori hands-on trays + Oxford-based syllabus' },
      { label: 'Class Environment', value: 'Small groups with caring female teachers' },
      { label: 'Value vs Chains', value: 'Residential I-14/3 fees without franchise overhead' },
      { label: 'Transition Readiness', value: 'Confident Grade 1 entry across Islamabad & Rawalpindi' },
    ],
    comparisonTable: {
      heading: 'Side-by-Side Comparison for Islamabad Parents',
      caption: 'Evaluating Little Nest Montessori (I-14/3) against traditional rote nurseries and large commercial preschool chains.',
      headers: ['Key Parent Priority', 'Little Nest Montessori (I-14/3)', 'Regular Rote Nursery', 'Large Commercial School Chains'],
      rows: [
        ['How Children Learn', 'Children’s House hands-on trays + Oxford syllabus', 'Static sitting, board copying & rote memorization', 'Structured worksheets + varying hands-on time'],
        ['Toddler & Shy-Child Care', 'Small ratios, under-3 Playgroup (age 2+) & gentle drop-off', 'Often larger groups with strict desk compliance', 'Higher student volume per campus section'],
        ['Commute & Traffic Stress', 'Calm residential street inside I-14/3 (near I-15/H-13/Rwp)', 'Neighborhood access varies by street', 'Busy main-road commercial gates & long drives'],
        ['Monthly Fee Affordability', 'Accessible neighborhood fee + 2026–27 admission discount', 'Low–moderate fees, minimal tactile apparatus', 'Significantly higher tuition & registration charges'],
        ['Parent Updates', 'Daily WhatsApp classroom updates directly to parents', 'Infrequent diary notes only', 'Formal portals or term-end PTMs'],
      ],
    },
    sections: [
      {
        heading: 'Why Many Islamabad Parents Prefer a Neighborhood Montessori Alternative to Big Chains',
        paragraphs: [
          'Large private school networks carry recognizable names, but between ages 2 and 6 a toddler does not benefit from a multi-acre commercial campus or heavy highway commute. What shapes early brain development is emotional safety, low noise, small teacher-to-child ratios, and unhurried time with real wooden Montessori apparatus.',
          'At Little Nest Montessori in Sector I-14/3, parents get the academic structure of an Oxford-based English and mathematics progression without paying franchise markups—making it a practical alternative for families seeking quality over branding.',
        ],
        bullets: [
          'Accepts toddlers under 3 starting at age 2 in calm Playgroup classrooms',
          'Supports shy or hesitant first-time learners gently at their own pace',
          'Half-day morning schedule (8:30 AM – 12:00 PM) prevents toddler fatigue and preserves family afternoons',
          'Graduates transition confidently into Grade 1 across reputable Islamabad and Rawalpindi schools',
        ],
      },
      {
        heading: 'Montessori Hands-On Learning vs. Early Rote Memorization',
        paragraphs: [
          'In traditional nurseries, three-year-olds often spend mornings tracing letters before finger strength develops or chanting numbers without understanding quantity. By introducing Pink Tower, Knobbed Cylinders, Sandpaper Letters, and Golden Beads first, Little Nest children actually enjoy reading, counting, and independent problem solving.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a neighborhood Montessori in I-14 prepare my child for top primary schools in Islamabad?',
        answer:
          'Yes. Pairing authentic Children’s House Montessori foundations with an Oxford-based English, phonics, and math syllabus equips Kindergarten graduates to clear primary school assessments and thrive in Grade 1.',
      },
      {
        question: 'Is Little Nest Montessori better for shy or under-3 toddlers than a big school chain?',
        answer:
          'For many 2-to-4-year-olds, yes—intimate residential classrooms, patient female educators, quiet sensory routines, and daily WhatsApp parent updates help sensitive toddlers settle much faster than crowded campuses.',
      },
      {
        question: 'How do parents verify the difference before enrolling?',
        answer:
          'Visit our Sector I-14/3 campus during live morning hours (Monday–Friday, 8:30 AM – 12:00 PM) by calling or WhatsApping +92 344 0555262 so you can observe real classroom warmth yourself.',
      },
    ],
    relatedSlugs: ['montessori-fees-islamabad', 'montessori-curriculum', 'playgroup-i14-islamabad', 'admissions-2026-27'],
  },
  {
    slug: 'admissions-2026-27',
    navLabel: 'School Admissions 2026–27',
    breadcrumbLabel: 'Admissions 2026–27',
    searchIntent: 'Admission information',
    title: 'School Admissions 2026–27 I-14 Islamabad | Little Nest',
    metaDescription:
      'Apply for Session 2026–27 at Little Nest Montessori, Sector I-14/3 Islamabad. Open seats in Playgroup (2–3), Nursery (3–4) & Kindergarten (4–6) with morning campus tours.',
    h1: 'School Admissions 2026–27 — Little Nest Montessori Islamabad',
    eyebrow: 'Session 2026–27 Admissions Open • Sector I-14/3',
    lead:
      'Admissions are now open for Session 2026–27 at Little Nest Montessori (House No. 1460, Street 76, Sector I-14/3, Islamabad) across Playgroup, Nursery, and Kindergarten—with limited discounted admission fee seats available.',
    directAnswer:
      'Admissions for Session 2026–27 are open at Little Nest Montessori, House 1460, Street 76, Sector I-14/3, Islamabad for Playgroup (2–3), Nursery (3–4), and Kindergarten (4–6). Enroll in three simple steps with no stressful toddler test, discounted admission seats, and morning campus tours Monday–Friday (8:30 AM – 12:00 PM) via +92 344 0555262.',
    photoSource: 'admissionsPoster',
    photoAlt:
      'Little Nest Montessori Admissions Open 2026-27 poster for Playgroup, Nursery and Kindergarten in Sector I-14/3 Islamabad',
    photoCaption:
      'Session 2026–27 admissions open for ages 2 to 6 at Little Nest Montessori, Sector I-14/3.',
    highlights: [
      { label: 'Open Programs', value: 'Playgroup (2–3 Yrs) • Nursery (3–4 Yrs) • Kindergarten (4–6 Yrs)' },
      { label: 'Campus Address', value: 'House No. 1460, Street 76, Sector I-14/3, Islamabad' },
      { label: 'Tour & Office Hours', value: 'Monday – Friday, 8:30 AM – 12:00 PM' },
      { label: 'Direct Phone / WhatsApp', value: '+92 344 0555262' },
    ],
    sections: [
      {
        heading: 'Simple 3-Step Admission Process for Parents',
        paragraphs: [
          'Enrolling a young child should feel welcoming—not bureaucratic. Families can submit a 1-minute admission inquiry online, visit our Sector I-14/3 classrooms during morning hours (8:30 AM – 12:00 PM) to meet our teachers, and complete registration smoothly.',
          'We keep class sizes intentionally small so every toddler and preschooler receives attentive care. Early applicants for Session 2026–27 can also avail 25% OFF on the admission fee.',
        ],
        bullets: [
          'Step 1: Call/WhatsApp +92 344 0555262 or submit the online admission inquiry form',
          'Step 2: Visit House No. 1460, Street 76, Sector I-14/3 with your child for a friendly tour',
          'Step 3: Confirm placement in Playgroup, Nursery, or Kindergarten and start settling in',
        ],
      },
      {
        heading: 'Age Placement Guidelines for 2026–27',
        paragraphs: [
          'Placement is guided gently by age and developmental readiness: Playgroup welcomes 2–3 year olds, Nursery serves 3–4 year olds, and Kindergarten prepares 4–6 year olds for Grade 1.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I book a morning campus visit before paying fees?',
        answer:
          'Call or WhatsApp us at +92 344 0555262 (or click Book a Visit below) to reserve a tour between 8:30 AM and 12:00 PM Monday through Friday.',
      },
      {
        question: 'Is there an admission test for Playgroup or Nursery?',
        answer:
          'No stressful test! We hold a gentle, friendly meet-and-greet so your child feels comfortable with the teachers and classroom space.',
      },
      {
        question: 'What documents are needed when confirming admission?',
        answer:
          'Typically a copy of the child’s Birth Certificate / B-Form, parent CNIC copy, and 2 passport-size photographs of the child.',
      },
    ],
    relatedSlugs: ['playgroup-i14-islamabad', 'nursery-i14-islamabad', 'kindergarten-i14-islamabad', 'about-little-nest'],
  },
  {
    slug: 'about-little-nest',
    navLabel: 'About Little Nest Montessori',
    breadcrumbLabel: 'About Little Nest',
    searchIntent: 'School credibility',
    title: 'About Little Nest Montessori | I-14/3 Islamabad',
    metaDescription:
      'Learn about Little Nest Montessori in Sector I-14/3 Islamabad: our nurturing team, Oxford-based & Montessori approach, verified 5.0 parent reviews & campus details.',
    h1: 'About Little Nest Montessori — Where Little Minds Grow',
    eyebrow: 'Our Story, Values & Campus • I-14/3 Islamabad',
    lead:
      'Founded to give families in Sector I-14 Islamabad and nearby Rawalpindi a warm, trustworthy early-years sanctuary, Little Nest Montessori combines genuine Montessori care, an Oxford-based syllabus, and verified 5.0-star parent trust.',
    directAnswer:
      'Founded in Sector I-14/3, Islamabad, Little Nest Montessori is an early childhood school for ages 2 to 6 holding a 5.0-star rating across 4 Google reviews. Small class sizes, loving female teachers, an Oxford-based syllabus, authentic Montessori apparatus, and daily WhatsApp updates serve families across I-14, I-15, H-13, G-13, and Rawalpindi.',
    photoSource: 'outdoorPlay',
    photoAlt:
      'Happy children enjoying safe outdoor play in the garden at Little Nest Montessori Sector I-14/3 Islamabad',
    photoCaption:
      'Safe outdoor sunshine and joyful friendships at our Sector I-14/3 Islamabad campus.',
    highlights: [
      { label: 'Official School Name', value: 'Little Nest Montessori' },
      { label: 'Campus Address', value: 'House No. 1460, Street 76, Sector I-14/3, Islamabad' },
      { label: 'Contact & Email', value: '+92 344 0555262 · littlenestschool55@gmail.com' },
      { label: 'Parent Rating', value: '5.0 / 5.0 Verified Google Reviews' },
    ],
    sections: [
      {
        heading: 'Built Around How Young Children Actually Thrive',
        paragraphs: [
          'Little Nest Montessori was created around a simple belief: early childhood should feel secure, curious, and joyful—never hurried or intimidating. Our classrooms in Sector I-14/3, Islamabad are bright, clean, child-proofed, and intentionally small-ratio.',
          'Dedicated female educators guide Playgroup (2–3 years), Nursery (3–4 years), and Kindergarten (4–6 years) students through practical life independence, sensorial learning, Oxford-based English and mathematics, creative expression, and loving Islamic values (Adab).',
        ],
        bullets: [
          'Official Campus: House No. 1460, Street 76, Sector I-14/3, Islamabad, Pakistan',
          'Verified 5.0-star Google rating from local parents highlighting clean rooms and kind teachers',
          'Open parent communication with daily WhatsApp updates',
          'Academic & visiting hours: Monday – Friday, 8:30 AM – 12:00 PM',
        ],
      },
      {
        heading: 'Official School Information & Community Trust',
        paragraphs: [
          'We believe parents deserve complete transparency. You are welcome to visit our campus in person during school hours, inspect our Montessori trays and Oxford books, speak directly with our teachers, and read real parent testimonials before making a decision for your child.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What makes Little Nest Montessori different from crowded commercial schools?',
        answer:
          'Intentionally small class sizes, caring female teachers, authentic hands-on Montessori apparatus paired with an Oxford-based syllabus, daily WhatsApp updates, and a calm Sector I-14/3 residential campus.',
      },
      {
        question: 'Can parents from Rawalpindi also enroll at Little Nest Montessori?',
        answer:
          'Yes! Many families from Westridge, Peshawar Road, and nearby Rawalpindi areas join us because Sector I-14/3 sits right along the Islamabad–Rawalpindi junction.',
      },
      {
        question: 'How can I contact the Little Nest admissions office directly?',
        answer:
          'Call or WhatsApp +92 344 0555262, or email littlenestschool55@gmail.com Monday through Friday (8:30 AM – 12:00 PM).',
      },
    ],
    relatedSlugs: ['montessori-i14-islamabad', 'montessori-curriculum', 'admissions-2026-27', 'preschool-i14-islamabad'],
  },
  {
    slug: 'what-to-look-for-preschool-islamabad',
    navLabel: 'What to Look for in a Preschool',
    breadcrumbLabel: 'What to Look for in a Preschool Islamabad',
    searchIntent: 'Preschool selection checklist guide',
    title: 'What to Look for in a Preschool Islamabad | Little Nest',
    metaDescription:
      'Checklist for Islamabad parents choosing a preschool near you: age fit, Montessori approach, class size, timings, fees, documents, and visit tips.',
    h1: 'What to Look for in a Preschool Near You in Islamabad',
    eyebrow: 'Complete Parent Checklist • Islamabad & Rawalpindi',
    lead:
      'If you have searched "school near me" while navigating Islamabad or Rawalpindi traffic, this practical guide from Little Nest Montessori (Sector I-14/3) gives you a calm, honest checklist, questions to carry on your visit, and a clear table to compare every preschool on your shortlist.',
    directAnswer:
      'The best preschool near you in Islamabad fits your child’s age, teaches in a way your child responds to, keeps classes small, runs manageable morning timings, and stays close enough that the daily commute feels calm. Check those five things, request written fees, and visit during live class hours before enrolling.',
    photoSource: 'preschoolGuide',
    photoAlt:
      'Teacher guiding smiling preschoolers with wooden blocks in Islamabad showing qualified teachers, safe nurturing environment, and play-based learning',
    photoCaption:
      'A practical guide to choosing a nurturing, play-based preschool near you in Islamabad and Rawalpindi.',
    ogImagePath: '/preschool-near-you-islamabad-guide.jpg',
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    highlights: [
      { label: 'Measure in Minutes', value: 'Test the real drive at morning drop-off hour, not just map distance' },
      { label: 'Age Programmes', value: 'Playgroup (2–3), Nursery (3–4) & Kindergarten (4–6)' },
      { label: 'Teaching Method', value: 'Authentic Montessori trays paired with Oxford-based syllabus' },
      { label: 'Written Fees', value: 'Get full cost up front (25% off Session 2026–27 admission fee)' },
    ],
    comparisonTable: {
      heading: 'Preschool Comparison Checklist for Islamabad Parents',
      caption: 'Carry this table on your morning visits to compare every school on your shortlist fairly.',
      headers: ['Criteria', 'What to ask', 'A good sign'],
      rows: [
        ['Age programmes', 'Which classes cover my child’s age?', 'Activities and support that suit each stage, in separate or mixed groups'],
        ['Teaching approach', 'How do children learn day to day?', 'Hands-on materials plus a clear syllabus'],
        ['Class size', 'What is the teacher-to-child ratio?', 'An exact number, given without hesitation'],
        ['Timings', 'What are the hours and days?', 'Hours that suit your child’s energy'],
        ['Travel time', 'How long is the drive at drop-off?', 'A commute you can repeat daily'],
        ['Language', 'How are English and Urdu taught?', 'Phonics in both languages'],
        ['Values', 'How are manners practised?', 'Examples from real classroom moments'],
        ['Parent communication', 'How will I hear about my child’s day?', 'Regular, scheduled updates'],
        ['Fees and admission charges', 'What does the written schedule include?', 'Every charge listed up front'],
      ],
    },
    sections: [
      {
        heading: 'Key Takeaways Before You Start Visiting Schools',
        paragraphs: [
          'One morning in a classroom tells you far more than ten brochures, though settling in can take days or weeks. Keep these five essentials in mind as you compare preschools across Islamabad and Rawalpindi.',
        ],
        bullets: [
          'Measure in minutes: Test the drive at real drop-off time, not straight-line distance on a map.',
          'Match the age: Look for programmes with activities and furniture that suit your child’s developmental stage, whether rooms are separated by age or mixed.',
          'Verify the label: Ask what "Montessori" means in practice—trained teachers, real materials, and uninterrupted work time.',
          'Ask about settling: Class size, gradual separation plans, and daily updates matter more than the brochure.',
          'Get fees in writing: Compare the full cost up front, then visit during live class hours.',
        ],
      },
      {
        heading: 'How to Narrow Down a Preschool Near You in Islamabad and Rawalpindi',
        paragraphs: [
          'Narrow your list with three filters: travel time, age fit, and timings. Anything that fails one of them comes off the list before you ever pick up the phone.',
          'Map each school against your real morning route—whether that is I-14, I-15, I-16, H-13, G-13, or the Rawalpindi side—and drive it at drop-off hour. Think about your toddler’s stamina, because you will make that trip twice a day.',
          'In Pakistan, Playgroup usually covers ages 2 to 3, Nursery 3 to 4, and Kindergarten (sometimes called Prep) roughly 4 to 5. These are general ranges, not national rules, so always confirm age cut-off dates. Little Nest Montessori runs Playgroup (ages 2 to 3), Nursery (ages 3 to 4), and Kindergarten (ages 4 to 6). Shortlist three schools, not ten, so you have energy to notice how a teacher kneels to speak to a child.',
        ],
      },
      {
        heading: 'Which Teaching Approach Suits Your Child: Montessori, Oxford-Based or a Mix?',
        paragraphs: [
          'For many families, the strongest fit is a blend: child-led Montessori learning alongside a structured syllabus. Montessori classrooms emphasise hands-on materials over worksheets—the Pink Tower and Knobbed Cylinders build sensorial skills, Sandpaper Letters introduce language, and Golden Beads make maths something a child can hold. Little Nest Montessori uses all of these.',
          'On your visit, look for children choosing work from low shelves and concentrating calmly rather than drifting from table to table. For primary school readiness, our model pairs an Oxford-based English and mathematics syllabus with Montessori methods for a smooth move into Grade 1.',
          'Never rely solely on the word "Montessori" on a signboard. Ask whether teachers are trained, whether authentic Children’s House materials are used daily, and whether children receive long stretches of uninterrupted work time. A confident school can show you its timetable.',
        ],
      },
      {
        heading: 'Class Size, Teachers and Settling-In Support',
        paragraphs: [
          'Ask for the exact teacher-to-child ratio, who the teachers are, and how the school handles a child’s first difficult morning—then watch how adults respond when a child cries. In a smaller class, staff notice each child, including the quiet one at the back.',
          'As an international reference (not a Pakistani legal requirement), NAEYC best-practice standards suggest 1:6 for toddlers aged 12 to 36 months and 1:10 for preschoolers aged 30 months to 5 years, with a maximum preschool class of 20. Younger two-year-olds generally benefit from the smaller end of that range.',
          'First-day tears are completely normal. Ask whether a parent can stay briefly during the first days, whether hours extend gradually, and how staff comfort upset children. At Little Nest Montessori, our educators are trained female teachers who send daily WhatsApp classroom updates so you are never left guessing about your child’s morning.',
        ],
      },
      {
        heading: 'English & Urdu Phonics, Islamic Values and Daily Routines',
        paragraphs: [
          'Language, values, and routines only count if you can see them alive in the classroom. Ask how both languages are taught—we teach bilingual phonics in English and Urdu so children build early reading confidence moving comfortably between home and school.',
          'At preschool age, character building happens in small, daily habits: courtesy, gratitude, and greeting respectfully. At Little Nest Montessori, this is practised through Adab alongside Pakistani cultural awareness. Ask any school for real classroom examples rather than slogans on a wall.',
          'Compare half-day and full-day timings honestly against your child’s stamina. Our half-day morning classes run Monday to Friday, 8:30 AM to 12:00 PM, from a home-like residential campus with outdoor garden play rather than a crowded commercial building.',
        ],
      },
      {
        heading: 'Full Written Cost, Admission Documents & 5-Step Visit Plan',
        paragraphs: [
          'Fees come in layers: admission fee, monthly tuition, annual charges, materials, uniform, and any transport. Request a written fee schedule from every shortlisted school so you compare like for like. Little Nest Montessori is an affordable residential campus alternative to high-overhead commercial chains, offering a 25% discount on the Session 2026–27 admission fee (please confirm current eligibility and end date directly with us before deciding).',
          'Bring originals and photocopies when applying, and confirm each campus’s exact checklist beforehand by phone so you avoid a second trip.',
        ],
        bullets: [
          'Documents commonly requested: completed admission form, child’s B-Form or birth certificate, passport-size photographs, parents’ CNIC copies, and immunisation/medical record (if requested)',
          'Step 1: Book a visit during live morning class hours so you see the school at work',
          'Step 2: Watch the children, not the brochure',
          'Step 3: Ask every question from the comparison table above',
          'Step 4: Notice how your child reacts to the room and teachers',
          'Step 5: Compare notes the same evening while details are fresh',
        ],
      },
      {
        heading: 'Conclusion: Choosing a Preschool Where Your Child Can Settle and Grow',
        paragraphs: [
          'Finding the right preschool near you comes down to age fit, teaching approach, class size, timings, realistic travel time, values, and clear parent communication. Some children walk in happily on day one and others need a few weeks—so look for a school with a gentle plan for settling in.',
          'If you live in or near Sector I-14, I-15, I-16, H-13, or G-13 Islamabad, get in touch with Little Nest Montessori to observe a morning class. One last question to carry on every tour: what does my child need to feel safe enough to be curious?',
        ],
      },
    ],
    faqs: [
      {
        question: 'At what age can my child join Playgroup at Little Nest Montessori?',
        answer:
          'Your child can join our Playgroup between ages 2 and 3. We also offer Nursery for ages 3 to 4 and Kindergarten for ages 4 to 6.',
      },
      {
        question: 'How long can it take for a child to settle into preschool?',
        answer:
          'Your child may take days or weeks to settle into preschool. First-day tears are normal, so ask the school how it supports gradual separation and handles difficult mornings.',
      },
      {
        question: 'What are the timings at Little Nest Montessori?',
        answer:
          'Our half-day morning classes run from 8:30 AM to 12:00 PM, Monday to Friday. Consider whether those hours and the daily commute suit your child’s energy.',
      },
      {
        question: 'Is there an admission fee discount at Little Nest Montessori?',
        answer:
          'We offer a 25% discount on the Session 2026–27 admission fee. Please confirm the details, including eligibility and any end date, with us before you decide.',
      },
    ],
    relatedSlugs: [
      'schools-near-me-islamabad-preschool-guide',
      'preschool-i14-islamabad',
      'montessori-fees-islamabad',
      'admissions-2026-27',
    ],
  },
  {
    slug: 'schools-near-me-islamabad-preschool-guide',
    navLabel: 'Schools Near Me Guide (Islamabad)',
    breadcrumbLabel: 'Schools Near Me Islamabad Guide',
    searchIntent: 'Local school search and verification guide',
    title: 'Schools Near Me: Islamabad Preschool Guide | Little Nest',
    metaDescription:
      'Find good preschools near you in Islamabad or Rawalpindi: search sectors, verify PEIRA or PEPRIS registration, compare first-year fees, and visit.',
    h1: 'Schools Near Me: Islamabad Preschool Guide for Parents',
    eyebrow: 'Search, Verify & Compare • Ages 2 to 6',
    lead:
      '"Closest" and "best" are not the same thing. This step-by-step guide walks Islamabad and Rawalpindi parents through searching by sector, verifying official regulator registration, comparing true first-year preschool costs, and visiting the classroom before paying anything.',
    directAnswer:
      'To find good schools near you in Islamabad or Rawalpindi, search a map app with your sector name, cross-check a school directory, and shortlist three preschools. Then verify each school’s registration directly with PEIRA or PEPRIS, compare written first-year costs, and visit during morning class hours before paying any fee.',
    photoSource: 'schoolsNearMeGuide',
    photoAlt:
      'Smiling mother and young daughter in Islamabad beside preschool campus slide showing location, quality, and safe nurturing environment',
    photoCaption:
      'How to move from searching "schools near me" to choosing a verified, calm preschool fit in Islamabad and Rawalpindi.',
    ogImagePath: '/schools-near-me-islamabad-guide.jpg',
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    highlights: [
      { label: 'Step 1 — Search', value: 'Map app + sector name + directories (SKOOLYST, BestSchool.pk, SchoolsPlus)' },
      { label: 'Step 2 — Verify', value: 'Confirm campus registration directly with PEIRA (ISB) or PEPRIS (RWP)' },
      { label: 'Step 3 — Compare', value: 'Ask for complete written first-year cost, not just monthly tuition' },
      { label: 'Step 4 — Visit', value: 'Observe teachers, calm rooms, safety & settling plan in person' },
    ],
    comparisonTable: {
      heading: 'Five Essential Questions to Ask Every Shortlisted Preschool',
      caption: 'Listen closely to both the answer and how openly the school shares details.',
      headers: ['Question', 'What a good answer sounds like', 'Why it matters'],
      rows: [
        ['What is the complete first-year cost?', 'A written, itemised total that labels each charge as compulsory, optional, refundable or not.', 'The monthly figure hides one-off and annual charges.'],
        ['How many children per teacher?', 'A clear number, and a named teacher for your child’s class.', 'Young children need individual attention.'],
        ['How do gate, pick-up and outdoor play work?', 'A specific routine, with adults supervising throughout.', 'You are handing over a very small child.'],
        ['How often will we hear from you?', 'A regular channel, such as daily updates.', 'Toddlers can’t always tell you about their day.'],
        ['Can my child settle in gradually?', 'A described plan for the first weeks.', 'A settling-in plan may help a child adjust to school.'],
      ],
    },
    sections: [
      {
        heading: 'Key Takeaways for Parents Searching "Schools Near Me"',
        paragraphs: [
          'Registration comes first because a school can look lovely and still be absent from official records. Fee clarity comes second because a banner figure rarely shows the full first-year cost. Everything else comes down to how your child actually spends the morning.',
        ],
        bullets: [
          'Treat listings as leads: A map pin or directory entry is a starting point. Confirm address, fees, and vacancies by phone.',
          'Verify registration yourself: Check PEIRA for Islamabad and the PEPRIS Parent Corner for Rawalpindi, not only the school’s paperwork.',
          'Compare first-year cost: Ask for one written total using the same assumptions for every school.',
          'Test the real commute: Drive the route at drop-off hour before shortlisting.',
          'Trust the classroom: Watch how teachers speak to children and how calm the room feels.',
        ],
      },
      {
        heading: 'How to Find Preschools Near You in Islamabad and Rawalpindi',
        paragraphs: [
          'Start with a map app search such as "private schools near me" or "schools in my area" paired with your exact sector—I-14, I-15, I-16, H-13, or G-13. Review address, phone, directions, and parent feedback, then cross-check with school directories and neighbourhood recommendations because each source catches what the others miss.',
          'Remember that listings, fees, and vacancies change (as of 19 December 2026, always call before relying on any entry). Drive the actual route at morning drop-off time—the shortest map route is not always the quickest in rush-hour traffic. At Little Nest Montessori, classes run 8:30 AM to 12:00 PM, Monday to Friday.',
        ],
        bullets: [
          'SKOOLYST lets you filter by city, curriculum, ownership, and school type',
          'BestSchool.pk offers location-based school listings; SchoolsPlus shows nearby schools with distance',
          'For government options, the EMIS school search and FGEI directory list profiles and federal schools by level',
          'Neighbours, mosque committees, and nearby families often know well-regarded schools with smaller online footprints',
        ],
      },
      {
        heading: 'How to Verify That a Preschool Is Registered and Genuine',
        paragraphs: [
          'Request the registration certificate or licence, registration number, validity date, and exact campus name and address in writing. Registration for one campus does not automatically cover another branch, so check the specific campus your child would attend.',
          'In Islamabad, verify directly with the Private Educational Institutions Regulatory Authority (PEIRA) register of Registered / Active & Valid institutions by exact name, branch, address, and sector. Note that "Under process" or "Renewal in progress" does not carry the same confirmation as Active & Valid.',
          'In Rawalpindi, check the Punjab School Education Department’s PEPRIS Parent Corner for private schools with valid eLicences, confirming the registration number and "eLicense Valid Till" expiry date. Board affiliation matters mostly from Grade 1 onwards; for ages 2 to 6, focus on syllabus and where it leads next.',
        ],
        bullets: [
          'Warning sign: The school refuses to share its registration number',
          'Warning sign: Records are expired or do not match the campus you visited',
          'Warning sign: Different names or addresses appear across documents',
          'Warning sign: Logos cannot be verified—keep screenshots and contact the regulator if anything looks mismatched before paying',
        ],
      },
      {
        heading: 'Fees: Compare Complete First-Year Cost, Not Just Monthly Tuition',
        paragraphs: [
          'Separate one-off charges (registration, admission, security deposit) from recurring costs (monthly tuition, annual charges), plus books, uniform, transport, activities, and meals. Ask which items are compulsory, optional, refundable, or non-refundable, and confirm withdrawal or late-joining policies.',
          'First-year cost formula: one-off fees + tuition for the months you will actually pay + annual charges + books + uniform + transport + meals + activities + other applicable costs. Separate refundable deposits from money you will not get back, and compare all three schools with the same assumptions.',
          'According to BestSchool.pk, a December 2026 Islamabad listing reported a median monthly school fee of PKR 13,050 (tuition only). Treat that strictly as a rough reference rather than a quote for any specific preschool. Little Nest Montessori serves as an affordable alternative to high-overhead commercial chains and currently offers a 25% discount on the Session 2026–27 admission fee—confirm current terms directly with us.',
        ],
      },
      {
        heading: 'Class Size, Safety, Daily Updates & Early-Years Programme (Ages 2–6)',
        paragraphs: [
          'Ask how many children share each teacher, how staff are trained, and how gate hand-off, pick-up, outdoor play supervision, and upset mornings work. Little Nest Montessori runs small classes with trained female teachers on a calm residential campus featuring an outdoor garden and daily WhatsApp classroom updates.',
          'A thoughtful early-years programme separates ages cleanly: Playgroup (ages 2–3) focuses on gentle gradual separation; Nursery (3–4) builds routine and independence; Kindergarten (4–6) guides Grade 1 readiness. Children choose hands-on Montessori materials such as the Pink Tower, Knobbed Cylinders, Sandpaper Letters, and Golden Beads rather than relying solely on worksheets.',
          'Little Nest Montessori combines bilingual English and Urdu phonics with an Oxford-based English and mathematics syllabus and Islamic values (Adab) plus Pakistani cultural awareness. No school can guarantee developmental outcomes at this age—be cautious of any that claims to.',
        ],
      },
      {
        heading: 'Documents Checklist, Entry Interactions & Your Visit Plan',
        paragraphs: [
          'Confirm every school’s exact document list and age cut-off date before visiting, and carry originals alongside photocopies. Most early-years schools hold a gentle, play-based or informal interaction rather than a formal entry test—confirm each school’s format in advance.',
          'Visit during active morning hours. Notice whether children look settled and whether a teacher crouches down to speak at eye level. Little Nest Montessori in Sector I-14/3, Islamabad welcomes enquiries from families in I-14, I-15, I-16, H-13, and G-13.',
        ],
        bullets: [
          'Child’s NADRA B-Form (CRC) or birth certificate',
          'Copies of both parents’ CNICs',
          'Passport-size photographs (quantity varies by school)',
          'Completed admission form and immunisation record',
          'Previous report card or leaving certificate (only if transferring)',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does registration for one branch cover all branches of a preschool?',
        answer:
          'Registration for one campus does not necessarily cover another branch. You should check the exact campus name and address with the regulator before you enrol or pay.',
      },
      {
        question: 'What should we do if a school’s registration details do not match?',
        answer:
          'You should contact the regulator before you enrol or pay if the details do not match. Keep screenshots and copies of any confirmation.',
      },
      {
        question: 'How can we compare preschool fees fairly?',
        answer:
          'You can compare preschool fees fairly by asking each school for a written first-year total using the same assumptions. Include one-off charges, tuition for the months you will actually pay and other applicable costs, and separate refundable deposits from non-refundable charges.',
      },
      {
        question: 'Can our child spend some time in the classroom before we decide?',
        answer:
          'You can ask whether your child can spend a short time in the classroom before you decide. During your visit, watch how teachers speak to children and how calm the room feels.',
      },
    ],
    relatedSlugs: [
      'what-to-look-for-preschool-islamabad',
      'montessori-fees-islamabad',
      'montessori-vs-nursery-islamabad',
      'admissions-2026-27',
    ],
  },
];

export const DEDICATED_PAGE_MAP: Record<DedicatedPageSlug, DedicatedPageData> =
  DEDICATED_PAGES.reduce(
    (acc, page) => {
      acc[page.slug] = page;
      return acc;
    },
    {} as Record<DedicatedPageSlug, DedicatedPageData>,
  );

export function isDedicatedPageSlug(value: string): value is DedicatedPageSlug {
  return Object.prototype.hasOwnProperty.call(DEDICATED_PAGE_MAP, value);
}
