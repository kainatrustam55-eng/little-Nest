import { Program, LearningAreaItem, DailyRhythmStep, GrowthJourneyStage, FAQItem } from '../types';
export { SCHOOL_INFO } from './schoolInfo';

export const PROGRAMS: Program[] = [
  {
    id: 'playgroup',
    name: 'PLAYGROUP',
    tagline: 'Explore & Discover',
    age: '2 – 3 Years',
    learningFocus: 'Sensory exploration, bilingual language awakening, social comfort & joyful practical life independence in a nurturing home-like nest in Sector I-14/3, Islamabad.',
    activities: [
      'Tactile Montessori sensorial apparatus, knobbed cylinders & sorting trays',
      'Daily circle singing, English & Urdu nursery rhymes & finger puppets',
      'Water pouring, grain scooping, spooning & gentle practical life',
      'Chunky wooden puzzles, stackable blocks & gentle balance steps',
      'Mess-free finger paint, modeling clay & textured tactile discovery',
    ],
    skillsDeveloped: [
      'Confident emotional separation, settling & secure attachment',
      'Expressive bilingual vocabulary in Urdu and English (200+ words)',
      'Fine motor pincer grasp, hand-eye coordination & physical control',
      'Joy in self-dressing, tidying up work mats & washing hands',
      'Courteous sharing, friendly peer interaction & gentle manners (Adab)',
    ],
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    accentColor: 'from-amber-600 to-amber-700',
    description:
      'Our Playgroup in Sector I-14/3, Islamabad provides a loving, gentle transition from home into a welcoming community of little explorers. In a bright environment prepared with authentic Montessori sensorial apparatus, toddlers satisfy their boundless curiosity under the caring supervision of certified early childhood educators.',
    imageKey: 'learningActivity',
  },
  {
    id: 'nursery',
    name: 'NURSERY',
    tagline: 'Learn & Create',
    age: '3 – 4 Years',
    learningFocus: 'Bilingual phonics blending, concrete early mathematics, practical life autonomy & rich artistic expression through hands-on materials in Islamabad.',
    activities: [
      'Sandpaper letters, phonetic sound baskets & moveable letter building',
      'Montessori counting rods, spindle boxes & concrete quantity cards',
      'Practical life: water pouring, button frames, fruit slicing & table care',
      'Easel painting, colorful collage making & clay sculpting',
      'Nature observation, planting seeds & mini scientific discovery trays',
    ],
    skillsDeveloped: [
      'Early letter-sound phonetic mastery & conversational speaking confidence',
      'Concrete mathematical understanding of quantities and counting 1 to 20',
      'Sustained 20–30 minute uninterrupted concentration and self-directed focus',
      'Refined fine motor control for pencil grip, scissor handling & art crafts',
      'Respectful communication (Salam, Shukriya, taking turns, peer empathy)',
    ],
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    accentColor: 'from-emerald-700 to-emerald-800',
    description:
      'Nursery at Little Nest is the magical window where children discover the joy of early reading, tactile counting with rods and beads, and creative expression. Guided by the Montessori method in Sector I-14 Islamabad, each child builds genuine self-reliance, inquisitive thinking, and joy in learning.',
    imageKey: 'artCreative',
  },
  {
    id: 'kindergarten',
    name: 'KINDERGARTEN',
    tagline: 'Think & Grow',
    age: '4 – 6 Years',
    learningFocus: 'Reading fluency, multi-digit arithmetic, scientific inquiry, Pakistani cultural awareness, Islamic values & primary school readiness in Islamabad.',
    activities: [
      'Moveable alphabet word building, guided reading & creative journal writing',
      'Montessori Golden Beads (units, tens, hundreds place-value operations)',
      'Geography puzzle maps, continents, oceans & Pakistani heritage',
      'Hands-on science experiments (magnetic forces, buoyancy, botanical cycles)',
      'Show-and-tell, public speaking, leadership & cooperative group projects',
    ],
    skillsDeveloped: [
      'Fluent sentence reading, phonics blending & neat handwriting posture',
      'Place-value math operations (addition, subtraction) using concrete beads',
      'Critical thinking, hypothesis testing & natural scientific inquiry',
      'Polite public speaking, leadership, active listening & team collaboration',
      'Strong moral character, respect for peers and elders, and Islamic values',
    ],
    badgeColor: 'bg-teal-100 text-teal-900 border-teal-300',
    accentColor: 'from-teal-700 to-teal-800',
    description:
      'In Kindergarten (Prep) at Little Nest Montessori I-14/3 Islamabad, children emerge as confident, compassionate young scholars ready to excel in Islamabad’s leading primary schools. With fluent reading, strong mathematical logic, and independent problem-solving skills, they step forward with pride.',
    imageKey: 'outdoorPlay',
  },
];

export const LEARNING_AREAS: LearningAreaItem[] = [
  {
    id: 'language',
    title: 'Language & Communication',
    icon: '🗣️',
    subtitle: 'Listening, Speaking, Phonics & Storytelling',
    experience: 'Children explore spoken English and Urdu through rich picture-book circles, Montessori sandpaper letters, sound baskets, and joyful daily show-and-tell discussions that celebrate every child’s voice.',
    color: 'text-amber-800',
    borderColor: 'border-amber-200 hover:border-amber-400',
    lightBg: 'bg-amber-50/70',
  },
  {
    id: 'math',
    title: 'Early Mathematics',
    icon: '🔢',
    subtitle: 'Concrete Numbers, Quantities & Patterns',
    experience: 'Math is felt before it is written. Using tactile number rods, spindle boxes, and glowing golden beads, children discover quantities, sorting, and place-value operations naturally without anxiety.',
    color: 'text-emerald-800',
    borderColor: 'border-emerald-200 hover:border-emerald-400',
    lightBg: 'bg-emerald-50/70',
  },
  {
    id: 'nature',
    title: 'Nature & Discovery',
    icon: '🌱',
    subtitle: 'Botany, Living Things & Earth Wonder',
    experience: 'Little botanists tend to herb pots, study seasonal leaf puzzles, watch seeds germinate, and examine insect life with magnifying glasses, cultivating deep love for Pakistan’s living world.',
    color: 'text-teal-800',
    borderColor: 'border-teal-200 hover:border-teal-400',
    lightBg: 'bg-teal-50/70',
  },
  {
    id: 'art',
    title: 'Art & Creativity',
    icon: '🎨',
    subtitle: 'Sensory Painting, Clay, Collage & Design',
    experience: 'Free from rigid coloring templates, children express their inner world on tall wooden easels with non-toxic tempera paints, clay sculpting, mosaic paper tearing, and vibrant textured collage.',
    color: 'text-rose-800',
    borderColor: 'border-rose-200 hover:border-rose-400',
    lightBg: 'bg-rose-50/70',
  },
  {
    id: 'music',
    title: 'Music & Movement',
    icon: '🎵',
    subtitle: 'Rhythm, Percussion, Rhymes & Melody',
    experience: 'Rhythmic clapping, wooden shakers, bells, and folk children’s songs develop auditory discrimination, melodic pattern awareness, and graceful physical balance in harmony with joyful movement.',
    color: 'text-purple-800',
    borderColor: 'border-purple-200 hover:border-purple-400',
    lightBg: 'bg-purple-50/70',
  },
  {
    id: 'practical-life',
    title: 'Practical Life Skills',
    icon: '🧩',
    subtitle: '“Help me do it by myself!”',
    experience: 'The cornerstone of authentic Montessori education: pouring water, buttoning, table polishing, cutting fruit, and folding mats. These daily rituals build razor-sharp focus and proud self-reliance.',
    color: 'text-orange-800',
    borderColor: 'border-orange-200 hover:border-orange-400',
    lightBg: 'bg-orange-50/70',
  },
  {
    id: 'social-emotional',
    title: 'Social & Emotional Learning',
    icon: '💛',
    subtitle: 'Empathy, Sharing, Patience & Friendship',
    experience: 'Children learn to recognize and name their feelings, resolve gentle peer conflicts peacefully, wait courteously for materials, and extend heartfelt comfort to a classmate in need.',
    color: 'text-yellow-800',
    borderColor: 'border-yellow-200 hover:border-yellow-400',
    lightBg: 'bg-yellow-50/70',
  },
  {
    id: 'physical',
    title: 'Physical Development',
    icon: '🏃',
    subtitle: 'Gross Motor, Balance, Agility & Health',
    experience: 'Active outdoor play in our secure garden featuring balance beams, soft climbing apparatus, ball catching, skipping, and obstacle stepping stones that fuel strong, healthy little bodies.',
    color: 'text-lime-800',
    borderColor: 'border-lime-200 hover:border-lime-400',
    lightBg: 'bg-lime-50/70',
  },
  {
    id: 'character',
    title: 'Values & Character Building',
    icon: '🕌',
    subtitle: 'Kindness, Truthfulness, Adab & Care',
    experience: 'Rooted in timeless Islamic values and universal adab: welcoming with Salam, expressing gratitude (Shukr), truthfulness, caring for elders and animals, and respecting our classroom family.',
    color: 'text-emerald-800',
    borderColor: 'border-emerald-300 hover:border-emerald-500',
    lightBg: 'bg-emerald-50/70',
  },
];

export const DAILY_RHYTHM: DailyRhythmStep[] = [
  {
    time: '8:30 AM',
    title: 'Welcome & Free Exploration',
    description: 'Warm, smiling greetings at the door. Children hang up their bags, put on classroom slippers, and choose their first tactile morning work independently.',
    icon: '☀️',
    badge: 'Gentle Arrival',
  },
  {
    time: '9:00 AM',
    title: 'Circle Time',
    description: 'The whole nest gathers on the soft rug for morning Salam, calendar, weather observations, joyful bilingual singing, and thoughtful group discussions.',
    icon: '⭕',
    badge: 'Community & Voice',
  },
  {
    time: '9:30 AM',
    title: 'Hands-on Learning',
    description: 'Uninterrupted Montessori work cycle. Children immerse themselves in language sandpaper letters, math beads, sensory apparatus, and practical life trays at their pace.',
    icon: '🧩',
    badge: 'Deep Concentration',
  },
  {
    time: '10:15 AM',
    title: 'Snack & Social Time',
    description: 'Children practice graceful table manners: setting placemats, pouring water, peeling fruits, sharing snacks, and pleasant conversation with friends.',
    icon: '🍎',
    badge: 'Grace & Courtesy',
  },
  {
    time: '10:45 AM',
    title: 'Creative Corner',
    description: 'Expressive freedom with easel painting, finger paints, playdough modeling, music percussion shakers, and imaginative sensory stations.',
    icon: '🎨',
    badge: 'Arts & Music',
  },
  {
    time: '11:30 AM',
    title: 'Outdoor Play',
    description: 'Fresh air in our secure garden. Running, climbing, sand digging, nature scavenger hunts, and active physical play in the warm Islamabad sunshine.',
    icon: '🌿',
    badge: 'Gross Motor & Sun',
  },
  {
    time: '12:00 PM',
    title: 'Story & Reflection',
    description: 'Calm closing circle. A heartwarming bilingual storybook, reflection on the day’s discoveries, joyful goodbye rhymes, and orderly home departure.',
    icon: '📖',
    badge: 'Peaceful Departure',
  },
];

export const GROWTH_JOURNEY: GrowthJourneyStage[] = [
  {
    step: 1,
    pillar: 'Confidence',
    label: 'Settling with Joy & Trust',
    description: 'Children feel deeply loved, secure, and valued from day one, stepping eagerly away from separation anxiety into self-assurance.',
    howWeNurture: 'Loving caregivers, reassuring rituals, and low shelves where every child has freedom of choice.',
    icon: '🌟',
    color: 'bg-amber-100 text-amber-900 border-amber-300',
  },
  {
    step: 2,
    pillar: 'Communication',
    label: 'Speaking, Listening & Asking “Why?”',
    description: 'Expressing thoughts, desires, and curiosity with clear bilingual speech, rich vocabulary, and respectful listening.',
    howWeNurture: 'Daily circle discussions, phonics baskets, storytelling, and patient adult listeners who never rush a child’s words.',
    icon: '💬',
    color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  },
  {
    step: 3,
    pillar: 'Independence',
    label: '“I Can Do It Myself!”',
    description: 'From unbuttoning shirts and washing hands to choosing learning materials and pouring water without spilling.',
    howWeNurture: 'Child-proportioned furniture, self-correcting Montessori materials, and guided practical life exercises.',
    icon: '🌱',
    color: 'bg-teal-100 text-teal-900 border-teal-300',
  },
  {
    step: 4,
    pillar: 'Creativity',
    label: 'Imagination Without Boundaries',
    description: 'Transforming natural raw materials, clay, watercolors, and open-ended blocks into boundless expressions of personal wonder.',
    howWeNurture: 'Open art easels, tactile craft stations, natural loose parts, and celebrating original ideas rather than rigid templates.',
    icon: '🎨',
    color: 'bg-rose-100 text-rose-900 border-rose-300',
  },
  {
    step: 5,
    pillar: 'Social Skills',
    label: 'Empathy, Kindness & True Friendship',
    description: 'Learning to take turns with favorite materials, comfort upset peers, resolve gentle disputes, and share heartfelt smiles.',
    howWeNurture: 'Montessori Grace & Courtesy lessons, cooperative snack setups, and shared community circle games.',
    icon: '🤝',
    color: 'bg-indigo-100 text-indigo-900 border-indigo-300',
  },
  {
    step: 6,
    pillar: 'Problem Solving',
    label: 'Curious, Resilient Young Thinkers',
    description: 'Viewing mistakes as joyful clues, persevering through challenging puzzles, and discovering scientific cause and effect.',
    howWeNurture: 'Self-correcting sensorial apparatus, golden bead math calculations, and hands-on nature discovery trays.',
    icon: '💡',
    color: 'bg-yellow-100 text-yellow-900 border-yellow-300',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Why do families comparing Montessori schools in Islamabad choose Little Nest (ages 2–6)?',
    answer:
      'Among Montessori schools in Islamabad, Little Nest Montessori (House No. 1460, Street 76, Sector I-14/3) serves ages 2 to 6 across Playgroup (2–3), Nursery (3–4), and Kindergarten (4–6) under one roof. Rated 5.0 stars across 4 verified Google reviews, it combines an Oxford-based syllabus, hands-on Montessori learning, small classes, and daily WhatsApp updates.',
    category: 'General',
  },
  {
    question: 'What are the best nursery classes in Pakistan for a child starting school for the first time?',
    answer:
      'For a child starting school for the first time in Pakistan, the best nursery classes offer small class ratios, gentle gradual settling, trained female teachers, hands-on Montessori learning instead of rote drills, manageable half-day hours, and regular parent updates. In Sector I-14/3, Islamabad, Little Nest Montessori welcomes first-time Nursery starters (ages 3–4, no Playgroup required) Mon–Fri, 8:30 AM – 12:00 PM, with Oxford-based phonics, Children’s House trays, daily WhatsApp updates, and a 5.0 Google rating.',
    category: 'Programs',
  },
  {
    question: 'Where can I find an affordable Montessori school and fee structure in I-14 Islamabad?',
    answer:
      'Little Nest Montessori offers an affordable, neighborhood fee structure in Sector I-14/3 Islamabad without inflated corporate school chain charges. Tuition covers classroom Montessori apparatus, craft activities, and daily WhatsApp updates, with 25% OFF on the Session 2026–27 admission fee available via WhatsApp on +92 344 0555262.',
    category: 'Admissions',
  },
  {
    question: 'Which Montessori schools in Islamabad offer Children’s House style learning and hands-on activities?',
    answer:
      'Across Nursery (ages 3–4) and Kindergarten (ages 4–6), Little Nest Montessori covers classic Children’s House early-years learning alongside Toddler Playgroup (ages 2–3). Children develop focus, reading, and math through hands-on Practical Life pouring, Pink Tower blocks, Sandpaper Letters, Spindle Boxes, and Golden Beads.',
    category: 'Programs',
  },
  {
    question: 'Which Montessori in Islamabad follows the Oxford syllabus?',
    answer:
      'Little Nest Montessori pairs a structured Oxford-based English and mathematics syllabus with Montessori-inspired hands-on learning, creative arts, and Islamic values (Adab), helping young learners transition confidently into primary school.',
    category: 'Programs',
  },
  {
    question: 'What should I look for when choosing a preschool for my 2-year-old or shy child in Islamabad?',
    answer:
      'Look for small teacher-to-child ratios, warm female educators, gentle drop-off support, child-sized furniture, and screen-free tactile trays. Little Nest accepts children under 3 starting at age 2 into calm Playgroup classes ideal for shy or first-time learners.',
    category: 'General',
  },
  {
    question: 'Do Montessori preschools in Islamabad offer half-day classes and daily parent updates?',
    answer:
      'Yes. Little Nest Montessori conducts half-day morning classes Monday to Friday from 8:30 AM to 12:00 PM—balancing welcome trays, circle time, hands-on Montessori work, snack manners, creative arts, and garden play—plus daily WhatsApp updates for parents.',
    category: 'General',
  },
  {
    question: 'What is the difference between a Montessori preschool and a regular nursery in Pakistan?',
    answer:
      'A regular nursery often relies on passive sitting, whiteboard copying, and memorization. A Montessori preschool uses self-correcting wooden sensorial and math apparatus, practical life stations, and sound-based phonics. Little Nest blends Montessori learning with an Oxford-based syllabus.',
    category: 'Programs',
  },
  {
    question: 'What age should a child start Montessori school in Pakistan?',
    answer:
      'Children can start at age 2 in Playgroup (2–3 years), progress to Nursery (3–4 years), and graduate after Kindergarten (4–6 years). Ages 2 to 6 represent Dr. Maria Montessori’s Absorbent Mind window for joyful speech, motor control, and curiosity.',
    category: 'Programs',
  },
  {
    question: 'What is usually included in preschool fees and what documents are required for admission?',
    answer:
      'In-class Montessori materials, guided activities, and daily WhatsApp updates are part of tuition, while grade-level Oxford books and home-packed morning snacks are separate. Admission documents typically include the child’s Birth Certificate or B-Form, parent CNIC copy, and 2 passport photographs.',
    category: 'Admissions',
  },
  {
    question: 'How can parents visit the Sector I-14/3 campus or apply for 2026–27 admissions?',
    answer:
      'Submit the online admission form or schedule a live morning visit Monday through Friday (8:30 AM – 12:00 PM) at House No. 1460, Street 76, Sector I-14/3 by calling or WhatsApping +92 344 0555262 or emailing littlenestschool55@gmail.com.',
    category: 'Admissions',
  },
];
