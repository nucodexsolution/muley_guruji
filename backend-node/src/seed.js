const bcrypt = require('bcryptjs');
const { db, initSchema } = require('./db');

const PUJA_VIDHI_LIST = [
  {
    title: 'Ganesh Puja & Ganesh Sthapana',
    slug: 'ganesh-puja-ganesh-sthapana',
    short_description: 'Auspicious invocation of Lord Ganesha for removing obstacles and welcoming harmony at the start of any endeavour.',
    when_performed: 'Ganesh Chaturthi, housewarming, new business, weddings, and before major family Samskaras.',
    why_performed: 'Lord Ganesha is worshipped as Vighnaharta and Pratham Pujya. Performing Ganesh Sthapana establishes sacred focus and invites clarity and peace.',
    related: ['satyanarayan-puja', 'griha-pravesh-puja', 'ganapati-havan']
  },
  {
    title: 'Satyanarayan Puja',
    slug: 'satyanarayan-puja',
    short_description: 'Traditional Vishnu Puja and Katha recitation performed with family in gratitude and devotion.',
    when_performed: 'Purnima, Ekadashi, anniversaries, Griha Pravesh, and auspicious family milestones.',
    why_performed: 'Dedicated to Lord Satyanarayana, the embodiment of truth. The Katha and Prasad foster gratitude, family unity, and spiritual serenity.',
    related: ['ganesh-puja-ganesh-sthapana', 'griha-pravesh-puja', 'lakshmi-puja']
  },
  {
    title: 'Griha Pravesh Puja',
    slug: 'griha-pravesh-puja',
    short_description: 'Sacred housewarming Vidhi to sanctify a new home before the family moves in.',
    when_performed: 'Selected Shubh Muhurta prior to occupying a newly constructed or purchased residence.',
    why_performed: 'Purifies the living space, honours the Vastu Purusha and family deities, and marks a peaceful beginning for the household.',
    related: ['vastu-shanti-puja', 'ganesh-puja-ganesh-sthapana', 'vastu-shanti-havan']
  },
  {
    title: 'Vastu Shanti Puja',
    slug: 'vastu-shanti-puja',
    short_description: 'Vedic ritual to harmonize the five elements and Vastu energies of a home or workplace.',
    when_performed: 'Before moving into a property, after major renovations, or during auspicious Muhurta.',
    why_performed: 'Addresses architectural imbalances through traditional Kalash Sthapana, Navagraha worship, and Vastu Purusha Mandala prayers.',
    related: ['griha-pravesh-puja', 'vastu-shanti-havan', 'residential-vastu']
  },
  {
    title: 'Rudrabhishek Puja',
    slug: 'rudrabhishek-puja',
    short_description: 'Sacred Shiva Abhishek accompanied by Vedic Rudram chanting for inner peace and spiritual strength.',
    when_performed: 'Shravan Mondays, Maha Shivratri, Pradosh, and personal sankalp occasions.',
    why_performed: 'Offering Panchamrit and sacred water to Shiva Lingam with Rudra path calms the mind and deepens devotion.',
    related: ['rudra-yadnya', 'maha-mrityunjaya-havan', 'navagraha-shanti-puja']
  },
  {
    title: 'Navagraha Shanti Puja',
    slug: 'navagraha-shanti-puja',
    short_description: 'Worship of the nine planetary deities to seek balance and steadiness during major life transitions.',
    when_performed: 'On Guruji’s Muhurta guidance, birthdays, or prior to key family ceremonies.',
    why_performed: 'Honours Surya, Chandra, Mangal, Budha, Guru, Shukra, Shani, Rahu, and Ketu with traditional Vedic mantras.',
    related: ['navagraha-havan', 'rudrabhishek-puja', 'ayushya-havan']
  },
  {
    title: 'Lakshmi Puja',
    slug: 'lakshmi-puja',
    short_description: 'Devotional worship of Goddess Mahalakshmi for auspiciousness, ethical prosperity, and gratitude.',
    when_performed: 'Diwali (Ashwin Amavasya), Kojagiri Purnima, Fridays, and new office openings.',
    why_performed: 'Invokes grace, abundance, and clarity in household and business responsibilities.',
    related: ['lakshmi-narayan-yadnya', 'ganesh-puja-ganesh-sthapana', 'satyanarayan-puja']
  },
  {
    title: 'Vivah Sanskar',
    slug: 'vivah-sanskar',
    short_description: 'Complete Vedic wedding ceremony conducted with authentic Mantras, Saptapadi, and clear family guidance.',
    when_performed: 'On verified Vivah Muhurta dates according to Panchang and family Kundali.',
    why_performed: 'One of the core Hindu Samskaras uniting two individuals and families in dharma, companionship, and shared duty.',
    related: ['ganesh-puja-ganesh-sthapana', 'navagraha-shanti-puja', 'satyanarayan-puja']
  },
  {
    title: 'Upanayan / Munj Sanskar',
    slug: 'upanayan-munj-sanskar',
    short_description: 'Traditional sacred thread ceremony marking the beginning of disciplined Vedic learning.',
    when_performed: 'Uttarayana auspicious Muhurtas (Magh to Vaishakh) as per family tradition.',
    why_performed: 'Initiates the student into Gayatri Upasana, self-discipline, and respect for teachers and parents.',
    related: ['ganesh-puja-ganesh-sthapana', 'navagraha-shanti-puja', 'ayushya-havan']
  },
  {
    title: 'Namkaran Sanskar',
    slug: 'namkaran-sanskar',
    short_description: 'Traditional naming ceremony blessing the newborn with an auspicious name and family prayers.',
    when_performed: '12th day after birth or on a Shubh Muhurta advised by Guruji.',
    why_performed: 'Welcomes the child into the family fold with Vedic blessings for health, wisdom, and character.',
    related: ['ayushya-havan', 'ganesh-puja-ganesh-sthapana', 'satyanarayan-puja']
  },
  {
    title: 'Antyeshti / Shraddha Vidhi',
    slug: 'antyeshti-shraddha-vidhi',
    short_description: 'Respectful Vedic rites, Pind Daan, and Shraddha ceremonies honouring departed ancestors.',
    when_performed: '10th–13th day rites, Pitru Paksha, and annual Tithi Shraddha.',
    why_performed: 'Guided with compassion and scriptural accuracy to help families perform ancestral duties with dignity.',
    related: ['rudrabhishek-puja', 'satyanarayan-puja', 'ganesh-puja-ganesh-sthapana']
  },
  {
    title: 'Bhoomi Pujan',
    slug: 'bhoomi-pujan',
    short_description: 'Foundation worship of the earth before beginning residential or commercial construction.',
    when_performed: 'Prior to excavation on an auspicious Muhurta matching the site and owner.',
    why_performed: 'Seeks permission and blessings from Bhumi Devi and Vastu Purusha for safe, unobstructed construction.',
    related: ['vastu-shanti-puja', 'griha-pravesh-puja', 'plot-vastu-guidance']
  }
];

const YADNYA_HAVAN_LIST = [
  {
    title: 'Ganapati Havan',
    slug: 'ganapati-havan',
    short_description: 'Sacred fire offering to Lord Ganapati with Atharvashirsha and Modak/Durva Ahuti.',
    when_performed: 'New ventures, Ganeshotsav, Sankashti, and before major family milestones.',
    why_performed: 'Sanctifies intentions and removes obstacles through Vedic Ganapati Atharvashirsha Havan.',
    related: ['ganesh-puja-ganesh-sthapana', 'navagraha-havan', 'vastu-shanti-havan']
  },
  {
    title: 'Navagraha Havan',
    slug: 'navagraha-havan',
    short_description: 'Nine-planet Vedic Havan using specific Samidha (sacred woods) for each Graha.',
    when_performed: 'Auspicious planetary days, Griha Pravesh, or on Jyotish consultation.',
    why_performed: 'Each planet is offered its prescribed Samidha and mantra to promote equilibrium.',
    related: ['navagraha-shanti-puja', 'rudra-yadnya', 'ayushya-havan']
  },
  {
    title: 'Rudra Yadnya',
    slug: 'rudra-yadnya',
    short_description: 'Elaborate Vedic Rudra Yagna performed by trained Ritviks with Laghu or Maha Rudra chanting.',
    when_performed: 'Shravan, Maha Shivratri, or special family Sankalp.',
    why_performed: 'Combines Rudrabhishek and Rudra Havan for deep spiritual purification and peace.',
    related: ['rudrabhishek-puja', 'maha-mrityunjaya-havan', 'navagraha-havan']
  },
  {
    title: 'Chandi Havan',
    slug: 'chandi-havan',
    short_description: 'Sacred Devi Mahatmya (Durga Saptashati) recitation followed by Chandi Havan.',
    when_performed: 'Navratri, Ashtami, Navami, and auspicious Devi days.',
    why_performed: 'Honours Divine Mother Shakti for courage, protection, and inner resilience.',
    related: ['navchandi-yadnya', 'lakshmi-narayan-yadnya', 'ganapati-havan']
  },
  {
    title: 'Maha Mrityunjaya Havan',
    slug: 'maha-mrityunjaya-havan',
    short_description: 'Vedic Havan dedicated to Lord Shiva (Tryambakam) for strength, serenity, and well-being.',
    when_performed: 'Birthdays, recovery prayers, Mondays, and Pradosh.',
    why_performed: 'Offers traditional Vedic prayers for vitality and peace of mind (non-medical spiritual support).',
    related: ['rudrabhishek-puja', 'ayushya-havan', 'rudra-yadnya']
  },
  {
    title: 'Vastu Shanti Havan',
    slug: 'vastu-shanti-havan',
    short_description: 'Dedicated Agni Havan performed alongside Vastu Shanti to purify the premises.',
    when_performed: 'Griha Pravesh, office inauguration, and post-renovation.',
    why_performed: 'Harmonizes directional energies through Vedic fire offerings.',
    related: ['vastu-shanti-puja', 'griha-pravesh-puja', 'bhoomi-pujan']
  },
  {
    title: 'Lakshmi Narayan Yadnya',
    slug: 'lakshmi-narayan-yadnya',
    short_description: 'Combined worship and Havan for Goddess Lakshmi and Lord Narayana.',
    when_performed: 'Diwali, Akshaya Tritiya, and business milestones.',
    why_performed: 'Invokes dharmic prosperity, stability, and gratitude.',
    related: ['lakshmi-puja', 'satyanarayan-puja', 'ganapati-havan']
  },
  {
    title: 'Ayushya Havan',
    slug: 'ayushya-havan',
    short_description: 'Traditional Vedic Havan performed on a child’s first birthday or family Janmadivas.',
    when_performed: 'Janma Nakshatra or annual birthday as per Hindu Panchang.',
    why_performed: 'Invokes blessings for longevity, wisdom, and positive samskaras.',
    related: ['namkaran-sanskar', 'maha-mrityunjaya-havan', 'ganapati-havan']
  },
  {
    title: 'Navchandi Yadnya',
    slug: 'navchandi-yadnya',
    short_description: 'Nine-fold Durga Saptashati Parayan and Dashansh Havan conducted with full Vedic protocol.',
    when_performed: 'Chaitra/Ashwin Navratri or special family Sankalp.',
    why_performed: 'A revered collective Yadnya seeking harmony, strength, and grace.',
    related: ['chandi-havan', 'rudra-yadnya', 'ganapati-havan']
  }
];

const VASTU_LIST = [
  {
    title: 'Residential Vastu Consultation',
    slug: 'residential-vastu',
    short_description: 'Practical, non-structural Vastu guidance for apartments, bungalows, and family homes.',
    when_performed: 'Before buying, during interior planning, or when seeking harmony in an existing home.',
    why_performed: 'Aligns room usage, entrance, kitchen, and prayer space with traditional Vastu Shastra principles without unnecessary demolition.',
    related: ['vastu-shanti-puja', 'griha-pravesh-puja', 'commercial-vastu']
  },
  {
    title: 'Commercial & Office Vastu',
    slug: 'commercial-vastu',
    short_description: 'Vastu evaluation for offices, clinics, shops, and industrial premises.',
    when_performed: 'Before leasing, setup, or expansion.',
    why_performed: 'Supports organized workflow, welcoming entrances, and balanced workspace zones.',
    related: ['residential-vastu', 'lakshmi-puja', 'vastu-shanti-havan']
  },
  {
    title: 'Plot & Bhoomi Vastu Guidance',
    slug: 'plot-vastu-guidance',
    short_description: 'Pre-purchase site assessment for orientation, slope, surroundings, and Bhoomi Pujan.',
    when_performed: 'Before finalizing land purchase or architectural layout.',
    why_performed: 'Helps families choose and plan a plot aligned with sunlight, directions, and traditional principles.',
    related: ['bhoomi-pujan', 'residential-vastu', 'vastu-shanti-puja']
  }
];

const RASHIS = [
  { name: 'Mesh', english_name: 'Aries', devanagari: 'मेष', slug: 'mesh', element: 'Agni (Fire)', ruling_planet: 'Mangal (Mars)', icon_name: 'Flame', sort_order: 1 },
  { name: 'Vrishabh', english_name: 'Taurus', devanagari: 'वृषभ', slug: 'vrishabh', element: 'Prithvi (Earth)', ruling_planet: 'Shukra (Venus)', icon_name: 'Sprout', sort_order: 2 },
  { name: 'Mithun', english_name: 'Gemini', devanagari: 'मिथुन', slug: 'mithun', element: 'Vayu (Air)', ruling_planet: 'Budha (Mercury)', icon_name: 'Wind', sort_order: 3 },
  { name: 'Karka', english_name: 'Cancer', devanagari: 'कर्क', slug: 'karka', element: 'Jala (Water)', ruling_planet: 'Chandra (Moon)', icon_name: 'Moon', sort_order: 4 },
  { name: 'Simha', english_name: 'Leo', devanagari: 'सिंह', slug: 'simha', element: 'Agni (Fire)', ruling_planet: 'Surya (Sun)', icon_name: 'Sun', sort_order: 5 },
  { name: 'Kanya', english_name: 'Virgo', devanagari: 'कन्या', slug: 'kanya', element: 'Prithvi (Earth)', ruling_planet: 'Budha (Mercury)', icon_name: 'Wheat', sort_order: 6 },
  { name: 'Tula', english_name: 'Libra', devanagari: 'तुला', slug: 'tula', element: 'Vayu (Air)', ruling_planet: 'Shukra (Venus)', icon_name: 'Scale', sort_order: 7 },
  { name: 'Vrishchik', english_name: 'Scorpio', devanagari: 'वृश्चिक', slug: 'vrishchik', element: 'Jala (Water)', ruling_planet: 'Mangal (Mars)', icon_name: 'Shield', sort_order: 8 },
  { name: 'Dhanu', english_name: 'Sagittarius', devanagari: 'धनु', slug: 'dhanu', element: 'Agni (Fire)', ruling_planet: 'Guru (Jupiter)', icon_name: 'Compass', sort_order: 9 },
  { name: 'Makar', english_name: 'Capricorn', devanagari: 'मकर', slug: 'makar', element: 'Prithvi (Earth)', ruling_planet: 'Shani (Saturn)', icon_name: 'Mountain', sort_order: 10 },
  { name: 'Kumbha', english_name: 'Aquarius', devanagari: 'कुंभ', slug: 'kumbha', element: 'Vayu (Air)', ruling_planet: 'Shani (Saturn)', icon_name: 'Waves', sort_order: 11 },
  { name: 'Meen', english_name: 'Pisces', devanagari: 'मीन', slug: 'meen', element: 'Jala (Water)', ruling_planet: 'Guru (Jupiter)', icon_name: 'Sparkles', sort_order: 12 }
];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

function seedDatabase() {
  initSchema();

  const insertCat = db.prepare(`
    INSERT INTO service_categories (name, slug, description, sort_order, active)
    VALUES (?, ?, ?, ?, 1)
    ON CONFLICT(slug) DO UPDATE SET name=excluded.name, description=excluded.description
  `);
  insertCat.run('Puja & Vidhi', 'puja-vidhi', '12 traditional Vedic Pujas and family Samskaras conducted with authentic Vidhi.', 1);
  insertCat.run('Yadnya & Havan', 'yadnya-havan', '9 sacred Vedic Yadnyas and Havans performed with scriptural precision.', 2);
  insertCat.run('Vastu Guidance', 'vastu', 'Traditional Vastu Shastra consultations for homes, offices, and plots.', 3);

  const insertService = db.prepare(`
    INSERT INTO services (
      category_slug, title, slug, short_description, overview, why_performed, when_performed,
      vidhi_steps_json, samagri_json, mantras_json, guruji_guidance, faqs_json, related_slugs_json,
      image_url, seo_title, meta_description, reviewer_name, last_reviewed, status, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO NOTHING
  `);

  const buildServicePayload = (cat, item, idx) => {
    const steps = [
      { step: 1, title: 'Sankalp & Achaman', description: 'Purification, Sankalp (sacred intention) with family Gotra and Nakshatra.' },
      { step: 2, title: 'Ganapati & Kalash Sthapana', description: 'Invocation of Lord Ganesha and establishment of the sacred Kalash.' },
      { step: 3, title: 'Pradhan Devata Puja / Vidhi', description: `Main ${item.title} rituals performed with Vedic Mantras and offerings.` },
      { step: 4, title: 'Aarti, Pushpanjali & Prasad', description: 'Concluding Aarti, Mantra Pushpanjali, and blessings for the family.' }
    ];
    const samagri = [
      { category: 'Core Puja Essentials', items: ['Kalash (Copper/Brass)', 'Coconut with husk', 'Mango leaves', 'Betel leaves & supari', 'Haldi, Kumkum, Akshata'] },
      { category: 'Offerings & Lamps', items: ['Brass Diya & Ghee/Oil', 'Incense sticks & Camphor', 'Fresh flowers & garlands', 'Fruits & Panchamrit'] }
    ];
    const mantras = [
      { title: 'Vedic Invocation (Sample Reference)', sanskrit: 'ॐ गं गणपतये नमः ॥', meaning: 'Salutations to Lord Ganesha, remover of obstacles. (Full ritual mantras verified by Guruji during ceremony.)' }
    ];
    const faqs = [
      { q: `How long does ${item.title} typically take?`, a: 'Duration depends on family Sankalp and Muhurta, usually between 1.5 to 3 hours. Guruji will confirm the exact schedule upon enquiry.' },
      { q: 'Do we need to arrange Samagri ourselves?', a: 'A complete Samagri checklist is shared after confirmation; Guruji can also guide you on local Nashik sourcing.' }
    ];
    return [
      cat,
      item.title,
      item.slug,
      item.short_description,
      `${item.title} is conducted by Purohit Mukund Muley (Muley Guruji) following traditional Vedic Karmakand observed in Nashik, Maharashtra. Every detail is tailored to the family’s tradition and Panchang Muhurta.`,
      item.why_performed,
      item.when_performed,
      JSON.stringify(steps),
      JSON.stringify(samagri),
      JSON.stringify(mantras),
      'Please keep a clean, quiet space ready facing East or North, along with family Gotra details. Contact Guruji in advance to confirm auspicious Muhurta and Samagri.',
      JSON.stringify(faqs),
      JSON.stringify(item.related),
      cat === 'yadnya-havan' ? '/images/havan-ritual.svg' : '/images/puja-ritual.svg',
      `${item.title} | Muley Guruji Nashik`,
      item.short_description,
      'Purohit Mukund Muley (Draft Reference)',
      '2026-12-31',
      'published',
      idx + 1
    ];
  };

  PUJA_VIDHI_LIST.forEach((item, idx) => insertService.run(...buildServicePayload('puja-vidhi', item, idx)));
  YADNYA_HAVAN_LIST.forEach((item, idx) => insertService.run(...buildServicePayload('yadnya-havan', item, idx)));
  VASTU_LIST.forEach((item, idx) => insertService.run(...buildServicePayload('vastu', item, idx)));

  const insertRashi = db.prepare(`
    INSERT INTO rashis (name, english_name, devanagari, slug, element, ruling_planet, icon_name, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET name=excluded.name, english_name=excluded.english_name
  `);
  RASHIS.forEach((r) => insertRashi.run(r.name, r.english_name, r.devanagari, r.slug, r.element, r.ruling_planet, r.icon_name, r.sort_order));

  const insertPred = db.prepare(`
    INSERT INTO predictions (
      year, rashi_slug, month, title, summary, sections_json, important_dates_json,
      guruji_guidance, author_reviewer, status, publish_date, seo_title, meta_description
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(year, rashi_slug, month) DO NOTHING
  `);

  RASHIS.forEach((r) => {
    const annualSections = {
      overall: `${r.name} (${r.english_name}) 2027 annual overview: Guided by ${r.ruling_planet} and ${r.element} qualities, 2027 encourages steady discipline, thoughtful planning, and grounded family decisions. (Draft template — pending Guruji's final 2027 review.)`,
      career_business: 'Focus on consistent skill-building and clear communication with colleagues and partners. Avoid impulsive mid-year shifts without careful evaluation.',
      finance_wealth: 'Balanced budgeting and long-term savings are favoured over speculative decisions.',
      marriage_relationships: 'Patience and attentive listening strengthen domestic harmony throughout the year.',
      family_personal: 'Family gatherings and traditional observances bring emotional grounding.',
      health_wellbeing: 'Maintain regular sleep, balanced sattvic meals, and mindful daily routine (general non-medical guidance).',
      education: 'Sustained focus supports students preparing for competitive or academic milestones.',
      planetary_movements: `Key transits of Guru (Jupiter) and Shani (Saturn) influence ${r.name} natives differently across the first and second halves of 2027.`,
      guruji_guidance: 'Traditional astrology offers reflective guidance, not guaranteed outcomes. For personalized Kundali review, consult Muley Guruji directly.'
    };
    insertPred.run(
      2027,
      r.slug,
      null,
      `${r.name} (${r.english_name}) Rashibhavishya 2027`,
      `Annual 2027 Vedic Jyotish guidance for ${r.name} (${r.english_name}) Rashi.`,
      JSON.stringify(annualSections),
      JSON.stringify(['Verify specific Muhurta dates with Guruji']),
      annualSections.guruji_guidance,
      'Purohit Mukund Muley (Draft)',
      'published',
      '2026-12-31',
      `${r.name} Rashibhavishya 2027 | Muley Guruji`,
      `Read annual 2027 Rashibhavishya for ${r.name} (${r.english_name}) with career, family, and planetary guidance.`
    );

    for (let m = 1; m <= 12; m++) {
      const mName = MONTHS[m - 1];
      const monthlySections = {
        month_overview: `${mName} 2027 brings a measured rhythm for ${r.name} (${r.english_name}) natives. Prioritize clarity in commitments and calm daily routines.`,
        career_business: `Steady progress in ongoing responsibilities during ${mName}; document important agreements clearly.`,
        finance: 'Review recurring expenses and avoid unnecessary commitments.',
        relationships_family: 'Spend quality time with elders and family members; constructive dialogue resolves minor misunderstandings.',
        education: 'Consistent revision and structured study schedules yield steady confidence.',
        general_wellbeing: 'Prioritize rest, hydration, and morning pranayama (general wellness guidance).',
        planetary_movements: `Lunar and solar transits through ${mName} 2027 highlight reflection around Purnima and Amavasya.`
      };
      insertPred.run(
        2027,
        r.slug,
        m,
        `${r.name} (${r.english_name}) – ${mName} 2027`,
        `${mName} 2027 monthly Rashibhavishya for ${r.name} (${r.english_name}).`,
        JSON.stringify(monthlySections),
        JSON.stringify([]),
        'Use monthly guidance as a reflective compass alongside personal Kundali consultation.',
        'Purohit Mukund Muley (Draft)',
        'published',
        '2026-12-31',
        `${r.name} ${mName} 2027 Rashibhavishya | Muley Guruji`,
        `Monthly ${mName} 2027 Vedic astrology overview for ${r.name} (${r.english_name}).`
      );
    }
  });

  const insertLoc = db.prepare(`
    INSERT INTO calendar_locations (id, name, state, timezone, latitude, longitude, is_default)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO NOTHING
  `);
  insertLoc.run(1, 'Nashik', 'Maharashtra', 'Asia/Kolkata', 19.9975, 73.7898, 1);
  insertLoc.run(2, 'Pune', 'Maharashtra', 'Asia/Kolkata', 18.5204, 73.8567, 0);

  const insertDate = db.prepare(`
    INSERT INTO calendar_dates (
      gregorian_date, year, month, day, location_id, tithi, paksha, hindu_month, convention,
      nakshatra, yoga, karana, sunrise, sunset, rahu_kaal, yamaganda, gulika_kaal, abhijit_muhurta,
      observance, date_type, muhurta_json, related_service_slug, source, reviewer, status, last_reviewed
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(gregorian_date, location_id) DO NOTHING
  `);

  const sampleFestivals2027 = [
    { m: 1, d: 14, obs: 'Makar Sankranti', type: 'festival', tithi: 'Saptami', paksha: 'Shukla', hmonth: 'Pausha', nak: 'Revati', rel: 'satyanarayan-puja' },
    { m: 1, d: 22, obs: 'Pausha Purnima (Shubh)', type: 'auspicious', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Pausha', nak: 'Punarvasu', rel: 'satyanarayan-puja' },
    { m: 2, d: 11, obs: 'Vasant Panchami', type: 'festival', tithi: 'Panchami', paksha: 'Shukla', hmonth: 'Magha', nak: 'Revati', rel: 'ganesh-puja-ganesh-sthapana' },
    { m: 2, d: 20, obs: 'Magha Purnima', type: 'auspicious', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Magha', nak: 'Ashlesha', rel: 'satyanarayan-puja' },
    { m: 3, d: 6, obs: 'Maha Shivratri', type: 'festival', tithi: 'Chaturdashi', paksha: 'Krishna', hmonth: 'Magha', nak: 'Dhanishtha', rel: 'rudrabhishek-puja' },
    { m: 3, d: 22, obs: 'Holi / Phalguna Purnima', type: 'festival', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Phalguna', nak: 'Uttara Phalguni', rel: 'ganapati-havan' },
    { m: 4, d: 7, obs: 'Gudi Padwa / Chaitra Navratri', type: 'festival', tithi: 'Pratipada', paksha: 'Shukla', hmonth: 'Chaitra', nak: 'Ashwini', rel: 'griha-pravesh-puja' },
    { m: 4, d: 15, obs: 'Ram Navami', type: 'festival', tithi: 'Navami', paksha: 'Shukla', hmonth: 'Chaitra', nak: 'Pushya', rel: 'satyanarayan-puja' },
    { m: 5, d: 9, obs: 'Akshaya Tritiya (Muhurta)', type: 'auspicious', tithi: 'Tritiya', paksha: 'Shukla', hmonth: 'Vaishakha', nak: 'Rohini', rel: 'bhoomi-pujan' },
    { m: 6, d: 18, obs: 'Nirjala Ekadashi', type: 'important', tithi: 'Ekadashi', paksha: 'Shukla', hmonth: 'Jyeshtha', nak: 'Swati', rel: 'satyanarayan-puja' },
    { m: 7, d: 18, obs: 'Guru Purnima', type: 'festival', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Ashadha', nak: 'Purva Ashadha', rel: 'rudrabhishek-puja' },
    { m: 8, d: 17, obs: 'Shravan Purnima / Raksha Bandhan', type: 'festival', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Shravana', nak: 'Shravana', rel: 'satyanarayan-puja' },
    { m: 9, d: 4, obs: 'Ganesh Chaturthi', type: 'festival', tithi: 'Chaturthi', paksha: 'Shukla', hmonth: 'Bhadrapada', nak: 'Chitra', rel: 'ganesh-puja-ganesh-sthapana' },
    { m: 9, d: 15, obs: 'Anant Chaturdashi', type: 'festival', tithi: 'Chaturdashi', paksha: 'Shukla', hmonth: 'Bhadrapada', nak: 'Shatabhisha', rel: 'ganapati-havan' },
    { m: 10, d: 1, obs: 'Ashwin Navratri Ghatasthapana', type: 'festival', tithi: 'Pratipada', paksha: 'Shukla', hmonth: 'Ashwin', nak: 'Hasta', rel: 'chandi-havan' },
    { m: 10, d: 10, obs: 'Vijayadashami / Dussehra', type: 'auspicious', tithi: 'Dashami', paksha: 'Shukla', hmonth: 'Ashwin', nak: 'Shravana', rel: 'vastu-shanti-puja' },
    { m: 10, d: 29, obs: 'Lakshmi Puja (Diwali)', type: 'festival', tithi: 'Amavasya', paksha: 'Krishna', hmonth: 'Ashwin', nak: 'Swati', rel: 'lakshmi-puja' },
    { m: 11, d: 14, obs: 'Kartik Purnima', type: 'auspicious', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Kartika', nak: 'Krittika', rel: 'satyanarayan-puja' },
    { m: 12, d: 13, obs: 'Margashirsha Purnima', type: 'important', tithi: 'Purnima', paksha: 'Shukla', hmonth: 'Margashirsha', nak: 'Mrigashirsha', rel: 'satyanarayan-puja' }
  ];

  // Add key dates + 1st & 15th of each month so every month has rich interactive data
  const seenDates = new Set();
  for (const item of sampleFestivals2027) {
    const iso = `2027-${String(item.m).padStart(2, '0')}-${String(item.d).padStart(2, '0')}`;
    seenDates.add(iso);
    insertDate.run(
      iso, 2027, item.m, item.d, 1,
      item.tithi, item.paksha, item.hmonth, 'Amanta (Maharashtra)',
      item.nak, 'Siddha', 'Bava',
      '06:42 AM', '06:18 PM', '10:30 AM – 12:00 PM', '03:00 PM – 04:30 PM', '07:30 AM – 09:00 AM', '11:52 AM – 12:40 PM',
      item.obs, item.type,
      JSON.stringify([{ start: '07:15 AM', end: '09:30 AM', purpose: `${item.obs} Puja Muhurta`, notes: 'Verify exact family Muhurta with Guruji.' }]),
      item.rel,
      'Sample Panchang Reference (Pending Verification)',
      'Purohit Mukund Muley',
      'published',
      '2026-12-31'
    );
  }

  for (let m = 1; m <= 12; m++) {
    for (const d of [1, 8, 15, 23]) {
      const iso = `2027-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      if (seenDates.has(iso)) continue;
      const type = d === 15 ? 'auspicious' : 'regular';
      const obs = d === 15 ? 'Shukla Paksha Auspicious Day' : d === 8 ? 'Ashtami Tithi' : 'Monthly Sankalp Day';
      insertDate.run(
        iso, 2027, m, d, 1,
        d === 15 ? 'Chaturdashi / Purnima' : d === 8 ? 'Ashtami' : 'Pratipada',
        d <= 15 ? 'Shukla' : 'Krishna',
        MONTHS[m - 1],
        'Amanta (Maharashtra)',
        'Rohini', 'Shubha', 'Balava',
        '06:45 AM', '06:20 PM', '09:00 AM – 10:30 AM', '01:30 PM – 03:00 PM', '06:00 AM – 07:30 AM', '11:55 AM – 12:42 PM',
        obs, type,
        JSON.stringify([{ start: '08:00 AM', end: '10:00 AM', purpose: 'General Puja & Sankalp', notes: 'Consult Guruji for personalized Muhurta.' }]),
        'ganesh-puja-ganesh-sthapana',
        'Sample Panchang Reference (Pending Verification)',
        'Purohit Mukund Muley',
        'published',
        '2026-12-31'
      );
    }
  }

  const insertArticle = db.prepare(`
    INSERT INTO articles (title, slug, category, tags_json, summary, content, author, reviewer, status, publish_date, seo_title, meta_description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO NOTHING
  `);
  const sampleArticles = [
    {
      title: 'How to Prepare Your Home for Griha Pravesh Puja',
      slug: 'prepare-home-for-griha-pravesh-puja',
      category: 'Ritual Guides',
      tags: ['Griha Pravesh', 'Vastu', 'Checklist'],
      summary: 'Essential steps for families in Nashik and Maharashtra before welcoming Vedic rituals into a new home.',
      content: 'Preparing for Griha Pravesh begins with selecting a verified Muhurta, cleaning the premises, arranging mango-leaf Toran at the main entrance, and keeping basic Samagri ready. Always consult your Purohit for family-specific customs.'
    },
    {
      title: 'Understanding Panchang: Tithi, Nakshatra, Yoga & Karana',
      slug: 'understanding-panchang-elements',
      category: 'Panchang & Muhurta',
      tags: ['Panchang', 'Muhurta', 'Vedic Tradition'],
      summary: 'A clear, beginner-friendly introduction to the five limbs of the traditional Hindu Panchang.',
      content: 'Panchang literally means five limbs: Tithi (lunar day), Vara (weekday), Nakshatra (lunar mansion), Yoga, and Karana. Together, they help determine auspicious windows for rituals and life events.'
    },
    {
      title: 'Why Ganesh Puja Precedes Every Vedic Ceremony',
      slug: 'why-ganesh-puja-precedes-every-ceremony',
      category: 'Vedic Traditions',
      tags: ['Ganesh Puja', 'Karmakand', 'Samskara'],
      summary: 'The spiritual and practical significance of invoking Lord Ganesha at the start of Pujas and Havans.',
      content: 'In Vedic Karmakand, Lord Ganesha is honoured first as Vighnaharta so that the ceremony proceeds with clarity, devotion, and harmony among all participants.'
    }
  ];
  for (const a of sampleArticles) {
    insertArticle.run(
      a.title, a.slug, a.category, JSON.stringify(a.tags), a.summary, a.content,
      'Muley Guruji Editorial', 'Purohit Mukund Muley', 'published', '2026-12-31',
      `${a.title} | Muley Guruji`, a.summary
    );
  }

  const insertSetting = db.prepare(`
    INSERT INTO site_settings (setting_key, setting_value)
    VALUES (?, ?)
    ON CONFLICT(setting_key) DO NOTHING
  `);
  const defaultSettings = {
    brand_name: 'Purohit Mukund Muley (Muley Guruji)',
    tagline_devanagari: 'परंपरा • श्रद्धा • संस्कार',
    experience_claim: '4 Dashak (40+ Years) • Since 1986 (Pending Client Confirmation)',
    phone: '+91 9822659451',
    whatsapp_number: '919822659451',
    email: 'Contact@mmuleyguruji.com',
    address: 'Nashik, Maharashtra, India',
    social_links: { youtube: '#', facebook: '#', instagram: '#' },
    disclaimer: 'All service names, dates, predictions, and contact details shown in this build are structured templates awaiting final client verification. No prices or online payments are offered.'
  };
  for (const [k, v] of Object.entries(defaultSettings)) {
    insertSetting.run(k, JSON.stringify(v));
  }

  const insertUser = db.prepare(`
    INSERT INTO admin_users (name, email, password_hash, role, active)
    VALUES (?, ?, ?, ?, 1)
    ON CONFLICT(email) DO NOTHING
  `);
  const hash = bcrypt.hashSync('GurujiAdmin@2027', 10);
  insertUser.run('Purohit Mukund Muley (Super Admin)', 'admin@muleyguruji.com', hash, 'super_admin');
  insertUser.run('Content Editor', 'editor@muleyguruji.com', hash, 'content_editor');
  insertUser.run('Reviewer & Publisher', 'reviewer@muleyguruji.com', hash, 'reviewer_publisher');
  insertUser.run('Enquiry Manager', 'enquiries@muleyguruji.com', hash, 'enquiry_manager');

  const countEnq = db.prepare('SELECT COUNT(*) as cnt FROM enquiries').get();
  if (countEnq.cnt === 0) {
    const insertEnq = db.prepare(`
      INSERT INTO enquiries (full_name, mobile, city, interested_service, preferred_date, message, source_page, status, internal_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertEnq.run('Rohit Sharma (Sample)', '9820011223', 'Nashik', 'Satyanarayan Puja', '2027-01-22', 'Looking for Pausha Purnima Satyanarayan Puja at home.', '/puja-vidhi/satyanarayan-puja', 'New', 'Sample enquiry record');
    insertEnq.run('Sneha Patil (Sample)', '9820044556', 'Nashik', 'Griha Pravesh Puja', '2027-04-07', 'Need Muhurta guidance for new flat Griha Pravesh.', '/puja-vidhi/griha-pravesh-puja', 'Contacted', 'Called back regarding Samagri');
    insertEnq.run('Amit Deshmukh (Sample)', '9820077889', 'Pune', 'Residential Vastu Consultation', '2027-02-15', 'Requesting Vastu guidance for 3BHK residence.', '/vastu/residential-vastu', 'Follow-up', 'Awaiting floor plan');
  }
}

if (require.main === module) {
  seedDatabase();
  console.log('Database seeded successfully.');
}

module.exports = { seedDatabase };
