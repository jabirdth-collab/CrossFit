import { Program, Trainer, Review, MembershipPlan, TransformationStory, EquipmentItem } from './types';

// Let's reference the exact generated premium assets
export const IMAGES = {
  heroBg: '/src/assets/images/gym_hero_1780919749435.png',
  trainerCoach: '/src/assets/images/trainer_coach_1780919766153.png',
  trainerInstructor: '/src/assets/images/trainer_instructor_1780919782533.png',
  gymEquipment: '/src/assets/images/gym_equipment_1780919799884.png',
  transformationBig: '/src/assets/images/transformation_story_1780919817957.png',
  placeholder1: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop', // CrossFit weights
  placeholder2: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop', // Athletics
  placeholder3: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop', // Powerlifting
  placeholder4: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=600&auto=format&fit=crop'  // Yoga/Zumba
};

export const CONTACT_DETAILS = {
  phone: '+919876543210', // Patna support dial number
  phoneDisplay: '+91 98765 43210',
  whatsapp: '919876543210', // direct API whatsapp number
  whatsappText: 'Hi Cross Fit Studio! I visited your website and would like to register for a FREE Trial Session in Patna.',
  address: 'Plot No. 42, 2nd & 3rd Floor, Patliputra Kurji Road, Near Patliputra golambar, Patliputra Industrial Area, Patna, Bihar 800013',
  googleMapsUrl: 'https://maps.google.com/?q=CrossFit+Studio+Patliputra+Patna',
  iframeMapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14389.283188501258!2d85.10173711718048!3d25.627447990597143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58167fcf9ea7%3A0x6b876fcaff294e5a!2sPatliputra%20Colony%2C%20Patna%2C%20Bihar%20800013!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin',
  email: 'join@crossfitstudiopatna.club',
  hours: [
    { days: 'Monday - Saturday', timings: '5:00 AM - 10:00 PM' },
    { days: 'Sunday (Special Sessions)', timings: '7:00 AM - 12:00 PM' }
  ]
};

export const CORE_STATS = [
  { value: '10+', label: 'Years of Excellence', detail: 'Patna\'s first established CrossFit box' },
  { value: '543+', label: 'Google Reviews', detail: '4.8★ Highly Rated Community' },
  { value: '1,500+', label: 'Transformations', detail: 'Real members with life-altering results' },
  { value: '15+', label: 'Certified Elite Trainers', detail: 'CrossFit L1 & L2 and Diet Experts' }
];

export const PROGRAMS: Program[] = [
  {
    id: 'prog-crossfit',
    title: 'CrossFit Box Sessions',
    description: 'High-intensity functional movements scaled to your ability. Master Olympic lifts, gymnastics, and endurance thresholds.',
    accentTitle: 'CrossFit',
    features: ['Olympic Weightlifting Station', 'WOD (Workout of the Day)', 'Cardio Boxing Rig', 'L1 Certified Coaches'],
    duration: '60 Min Sessions',
    intensity: 'Extreme',
    iconName: 'Flame'
  },
  {
    id: 'prog-hiit',
    title: 'HIIT High Octane',
    description: 'Tabata, AMRAP, and EMOM protocols designed for high metabolic burns. Keep melting fat up to 36 hours post-workout.',
    accentTitle: 'HIIT',
    features: ['Heart Rate Guided Cardio', 'Plyometric Anchors', 'Rapid Fat Loss System', 'Active Recovery Triggers'],
    duration: '45 Min Sessions',
    intensity: 'High',
    iconName: 'Zap'
  },
  {
    id: 'prog-pt',
    title: 'Elite Personal Training',
    description: '1-to-1 focused coaching with bespoke performance tracking. Perfect for structural recovery, athletic goals or custom schedules.',
    accentTitle: '1:1 PT',
    features: ['Custom Mobility Drills', 'Bi-weekly Bioscans', 'Pre & Post Rehab Metrics', 'Dedicated Progression Plan'],
    duration: 'Flexible Slots',
    intensity: 'High',
    iconName: 'Award'
  },
  {
    id: 'prog-diet',
    title: 'Strategic Diet Consultation',
    description: 'Clinical-grade nutritional profiling. Fuel your lifts, optimize hormone baselines, and match your unique food availability in Patna.',
    accentTitle: 'Diet',
    features: ['Macro & Micronutrient Audits', 'Patna Market Food Substitutes', 'Gut Health Alignment', 'Weekly Check-in Audits'],
    duration: '1-on-1 Monthly',
    intensity: 'Medium',
    iconName: 'Apple'
  },
  {
    id: 'prog-weight',
    title: 'Premium Weight Loss Program',
    description: 'A scientifically backed, holistic system combining thermogenic movement patterns with sustainable satiety tracking.',
    accentTitle: 'Weight Loss',
    features: ['Fat-to-Muscle Recomposition', 'Group Support Circles', 'Strength-based Metcons', 'Sustained Satiety Drills'],
    duration: '12 Week Program',
    intensity: 'High',
    iconName: 'Gauge'
  },
  {
    id: 'prog-yoga',
    title: 'Athletic Yoga & Mobility',
    description: 'Decompress neural pathways, extend primary range of motions, and ground your breathing cycles using restorative Vinyasa.',
    accentTitle: 'Yoga',
    features: ['Restorative Yoga Sequences', 'Deep Tissue Self-Myofascial', 'Asymmetric Strength Holds', 'Vagal Nerve Core Breathwork'],
    duration: '60 Min Sessions',
    intensity: 'Medium',
    iconName: 'Wind'
  },
  {
    id: 'prog-zumba',
    title: 'Zumba Fit & Rhythm',
    description: 'Shatter cardiovascular monotony with high-tempo Latin rhythms and high-calorie full body fat burn choreography.',
    accentTitle: 'Zumba',
    features: ['De-stress Groove Sequences', 'Endorphin Elevators', 'Full Body Core Activation', 'High-Octane Community Vibe'],
    duration: '50 Min Sessions',
    intensity: 'Medium',
    iconName: 'Smile'
  },
  {
    id: 'prog-kickboxing',
    title: 'Cardio Kickboxing',
    description: 'Learn striking mechanics, enhance spatial reflex matrixes, and burn maximum calories with high-velocity heavy bag drills.',
    accentTitle: 'Kickboxing',
    features: ['Heavy Bag Combination Work', 'Footwork Coordination Mat', 'High Core Power Outputs', 'Hand-eye Alignment'],
    duration: '60 Min Sessions',
    intensity: 'Extreme',
    iconName: 'Target'
  }
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'why-1',
    title: 'Patna\'s Biggest CrossFit Box',
    description: 'Sprawling luxury industrial design spanning 7,500+ sq ft with dedicated zones for HIIT, Olympic Lifting, CrossFit WOD and Diet Cafe.',
    iconName: 'Boxes'
  },
  {
    id: 'why-2',
    title: '4.8★ Rating & 543+ Google Reviews',
    description: 'Widely praised by Patna\'s professional crowd for zero crowded queuing, immaculate hygiene, and highly cooperative certified elite trainers.',
    iconName: 'Star'
  },
  {
    id: 'why-3',
    title: 'American Premium Gear & Rigs',
    description: 'No generic local equipment. Featuring custom-milled high carbon steel barbells, bumper plates, air bikes, and mechanical rowers.',
    iconName: 'Dumbbell'
  },
  {
    id: 'why-4',
    title: 'CrossFit L1 / L2 Certified Coaches',
    description: 'Your safety is absolute. Our trainers aren\'t just gym helpers; they are certified professionals guiding posture, scaling, and recovery protocols.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'why-5',
    title: 'Comprehensive Biometric Auditing',
    description: 'We don\'t guess—we measure. Step onto our clinical body scanner every 15 days to map skeletal muscle fat ratio and hydration index.',
    iconName: 'Activity'
  },
  {
    id: 'why-6',
    title: 'Flexible premium time packages',
    description: 'Open from 5:00 AM to 10:00 PM. Book classes dynamically via WhatsApp or call and fit workouts seamlessly into busy work hours.',
    iconName: 'Clock'
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: 'trainer-1',
    name: 'Coach Rajeev Singh',
    role: 'Co-Founder & Head CrossFit Coach',
    expertise: ['CrossFit WOD Programming', 'Olympic Weightlifting', 'Athletic Strength Conditioning'],
    certifications: ['CrossFit Level 2 Coach (CF-L2)', 'ISSA Certified Strength Specialist', 'CPR/AED RedCross Certified'],
    experience: '12+ Years of Coaching Experience',
    image: IMAGES.trainerCoach,
    instagram: 'rajeev_crossfit_patna'
  },
  {
    id: 'trainer-2',
    name: 'Dr. Ananya Misra (PT)',
    role: 'Nutrition Director & Lead Yoga Therapist',
    expertise: ['Sports Diet Plans', 'Asymmetric Postural Alignment', 'HIIT Fat Loss Conditioning'],
    certifications: ['Masters in Clinical Nutrition', 'Advanced Yoga Therapist Certification', 'YACEP 500H Registered'],
    experience: '8+ Years Fitness & Wellness Specialist',
    image: IMAGES.trainerInstructor,
    instagram: 'ananya_diet_mobility'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Vikram Aditya Sen',
    rating: 5,
    date: '1 week ago',
    text: 'Hands down the best fitness investment in Patna! The space is massive and the equipment is outstanding. Coach Rajeev fixed my deadlift posture on day 3. I have lost 11 kg in 3 months here and gained raw lifting strength. Highly recommend their premium CrossFit sessions!',
    type: 'Google Review',
    initials: 'VS',
    avatarColor: 'from-[#39FF14]/30 to-[#39FF14]/10'
  },
  {
    id: 'rev-2',
    author: 'Priya Ranjan',
    rating: 5,
    date: '3 weeks ago',
    text: 'Most premium gym environment I have ever seen in Bihar. Very safe and highly respectful crowd for female fitness enthusiasts. The diet coaching with Dr. Ananya is extremely thorough. She maps local Patna store ingredients which makes sticking to the calories very simple.',
    type: 'Verified Member',
    initials: 'PR',
    avatarColor: 'from-amber-500/30 to-amber-500/10'
  },
  {
    id: 'rev-3',
    author: 'Aditya Raj Verma',
    rating: 5,
    date: '1 month ago',
    text: 'CrossFit Studio Patliputra is in a league of its own. High carbon steel bars, bumper plates, rowing machines are top quality. The group CrossFit WOD pushes you to a whole new level of mental grit. The gym remains spotlessly clean and fresh throughout.',
    type: 'Google Review',
    initials: 'AV',
    avatarColor: 'from-indigo-500/30 to-indigo-500/10'
  },
  {
    id: 'rev-4',
    author: 'Sneha Kumari',
    rating: 5,
    date: '1 month ago',
    text: 'Excellent Zumba and HIIT workouts. The music, lights, and energy are infectious! It is highly luxury but worth every single rupee. The trainer actually walks up, corrects your posture, and cheers you through the last reps. Glad to have found this spot in Patna!',
    type: 'Verified Member',
    initials: 'SK',
    avatarColor: 'from-[#39FF14]/30 to-[#39FF14]/10'
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-basic',
    name: 'BASIC PRO',
    price: '₹2,999',
    period: 'Monthly',
    tagline: 'Great for getting started & regular gym conditioning',
    features: [
      'Access to Premium Gym Floor Area',
      'High-Performance Modern Strength Rigs',
      '1x Clinical Body Composition Audit',
      'Locker room & Luxury Shower facilities',
      'Free general posture coaching orientation'
    ],
    popular: false,
    ctaText: 'Activate Pro Plan'
  },
  {
    id: 'plan-premium',
    name: 'CROSSFIT UNLIMITED',
    price: '₹4,499',
    period: 'Monthly',
    tagline: 'Best value for dedicated CrossFit & high-intensity, transformation-focused lifters',
    features: [
      'Unlimited access to All CrossFit Box Classes',
      'Free Access to high-tempo HIIT & Zumba classes',
      'Custom Diet & Satiety plan updated fortnightly',
      'Access to WOD leaderboard & special Patna competitions',
      'Bi-weekly Body Composition scans with deep audits',
      '24/7 Trainer advice support over WhatsApp'
    ],
    popular: true,
    ctaText: 'Claim Free Trial Now',
    neonBorder: true
  },
  {
    id: 'plan-elite',
    name: 'ELITE 1:1 VIP ATHLETE',
    price: '₹14,999',
    period: 'Monthly',
    tagline: 'Hyper-personalized strength coaching & absolute high-touch lifestyle overhaul',
    features: [
      '12 Private 1-to-1 Personal Training slots / Month',
      'Bespoke medical-focused rehab & posture correction',
      'Highly customized hyper-specific Diet Masterplan',
      'VIP locker privileges & active performance tracking',
      'Priority scheduling for premium workouts',
      'All group classes: CrossFit, Yoga, Kickboxing included'
    ],
    popular: false,
    ctaText: 'Enquire VIP Access'
  }
];

export const TRANSFORMATION_STORIES: TransformationStory[] = [
  {
    id: 'ts-1',
    name: 'Sanjeev Kumar',
    age: 34,
    program: 'HIIT & Weight Loss Recomp',
    timeframe: '12 Weeks',
    beforeWeight: '94 kg',
    afterWeight: '78 kg',
    achievement: 'Lost 16kg Fat, Gained Significant Muscle',
    quote: '"The culture at CrossFit Studio is what drives you. Best coaches in Patna. They don\'t let you slack, but ensure your lifting posture is perfect."',
    statHeading: 'FAT LOSS RATING',
    statValue: '-16 kg'
  },
  {
    id: 'ts-2',
    name: 'Anjali Prasad',
    age: 28,
    program: 'CrossFit WOD & Diet Coaching',
    timeframe: '6 Months',
    beforeWeight: '72 kg',
    afterWeight: '61 kg',
    achievement: 'First Pull-up & Perfect Olympic Overhead Snatch',
    quote: '"I was intimidated by barbell lifting, but the certified trainers here scaled the workouts beautifully. I am in the best shape of my life today!"',
    statHeading: 'LIFT POWER INCREMENT',
    statValue: '+45%'
  },
  {
    id: 'ts-3',
    name: 'Rahul Varma',
    age: 41,
    program: '1-on-1 VIP Personal Training',
    timeframe: '16 Weeks',
    beforeWeight: '88 kg',
    afterWeight: '79 kg',
    achievement: 'Cured Severe Lower Back Ache & Doubled Core Endurance',
    quote: '"Due to heavy sitting jobs, my back was compromised. Trainer Rajeev programmed selective posterior chain rehab work. Pain is gone. Real professionals."',
    statHeading: 'CORE STABILITY SCORE',
    statValue: '2x High'
  }
];

export const GALLERY_PHOTOS = [
  {
    id: 'g-1',
    url: IMAGES.placeholder1,
    title: 'CrossFit Olympic Barbells',
    tag: 'BARBELL WEIGHTS'
  },
  {
    id: 'g-2',
    url: IMAGES.placeholder2,
    title: 'High Intensity AMRAP Box',
    tag: 'HIIT CARDIO'
  },
  {
    id: 'g-3',
    url: IMAGES.placeholder3,
    title: 'Premium Rig Gym Aesthetics',
    tag: 'TRAINING GROUND'
  },
  {
    id: 'g-4',
    url: IMAGES.placeholder4,
    title: 'Mobility Stretch and Vinyasa Yoga',
    tag: 'YOGA MOBILITY'
  },
  {
    id: 'g-5',
    url: IMAGES.gymEquipment,
    title: 'Elite Rogue Rowers & Bikes',
    tag: 'ELITE EQUIPMENT'
  },
  {
    id: 'g-6',
    url: IMAGES.trainerCoach,
    title: 'Coached Workout Progression Patna',
    tag: 'MEMBERS CLINIC'
  }
];

export const EQUIPMENT_SPECS: EquipmentItem[] = [
  {
    id: 'eq-1',
    name: 'Rogue Rogue RML-390F Power Rack',
    category: 'Heavy Duty Structural Rig',
    description: 'Flat foot power cage design milled in USA from heavy 11-gauge 3x3" structural steel. Perfect for squats, presses, and pull-up drills without requiring bolting.',
    brand: 'ROGUE FITNESS',
    rating: '5.0 / 5.0 Precision',
    specs: ['11-Gauge Structural Steel Frame', 'Westside hole pattern spacing', 'Matte black premium powder coat', 'Includes heavy-duty J-cups & pins']
  },
  {
    id: 'eq-2',
    name: 'Assault Fitness AirBike Elite',
    category: 'Meta Cardio System',
    description: 'Constructed from massive high-tensile steel frame with dual-sealed cartridge bearings. Generates custom wind resistance dynamically tailored to member effort.',
    brand: 'ASSAULT FITNESS',
    rating: '4.9 / 5.0 High Burn',
    specs: ['Heavy-Duty steel frame fan design', 'Integrated Bluetooth console metrics', 'Isolated HIIT metabolic drive mode', 'Customized bio-feedback monitors']
  },
  {
    id: 'eq-3',
    name: 'Concept2 Model D PM5 Ergometer Rower',
    category: 'Full-Body Conditioning Engine',
    description: 'The global gold-standard in cardiovascular rowing. Provides active air resistance flywheels to track structural pace splits, power peaks, and stroke rates.',
    brand: 'CONCEPT2 (USA)',
    rating: '4.9 / 5.0 Olympic Std',
    specs: ['Air-resistance responsive damper flywheels', 'Interactive PM5 monitor with gaming telemetry', 'Ergonomic 10-degree handle grip', 'Immaculate aluminum track gliding']
  }
];
