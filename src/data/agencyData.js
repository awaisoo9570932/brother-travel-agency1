export const BUSINESS_INFO = {
  name: 'Brother Travel Agency',
  shortName: 'BROTHER TRAVEL',
  tagline: 'Your Journey, Perfected',
  address: 'Dubai Town, Lahore, Pakistan',
  phoneDisplay: '0300 3434343',
  phoneHref: 'tel:+923003434343',
  whatsappNumber: '923003434343',
  whatsappDisplay: '0300 3434343',
  email: 'brother12345@gmail.com',
  hours: 'Mon – Sun · 9:00 AM – 10:00 PM',
  stats: {
    travelers: '18k+',
    travelersLabel: 'Travelers guided across Pakistan & worldwide',
    satisfaction: '98%'
  }
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const CLIMATE_PRESETS = {
  cold: {
    id: 'cold',
    label: 'Cold',
    temp: 12,
    destination: 'Hunza & Skardu',
    region: 'Karakoram Valley',
    elevation: '2,438 m',
    distance: '615 KM',
    matchScore: '98% Match',
    statusTag: 'Crisp Alpine',
    description: 'Glacier peaks, Attabad Lake & luxury heated resorts',
    routeFrom: 'Lahore',
    routeTo: 'Hunza Valley'
  },
  mild: {
    id: 'mild',
    label: 'Mild',
    temp: 22,
    destination: 'Swat & Naran',
    region: 'Kaghan & Malam Jabba',
    elevation: '2,409 m',
    distance: '418 KM',
    matchScore: '96% Match',
    statusTag: 'Ideal Breeze',
    description: 'Pine valleys, Saif-ul-Malook & scenic family stays',
    routeFrom: 'Lahore',
    routeTo: 'Naran Valley'
  },
  hot: {
    id: 'hot',
    label: 'Hot',
    temp: 32,
    destination: 'Makkah & Dubai',
    region: 'Umrah & Gulf Visas',
    elevation: 'Haram View',
    distance: '4h Flight',
    matchScore: '99% Match',
    statusTag: 'Haram & UAE',
    description: '5-Star Haram-view Umrah suites & express UAE visas',
    routeFrom: 'Lahore LHE',
    routeTo: 'Jeddah / Dubai'
  }
}

export const NORTHERN_DESTINATIONS = [
  {
    id: 'hunza',
    name: 'Hunza Valley',
    subtitle: 'Attabad Lake · Passu Cones · Karimabad',
    days: '5–7 Days',
    temp: '12°C',
    bestFor: ['Family', 'Honeymoon', 'Corporate'],
    transport: 'Luxury Prado / Grand Cabin',
    hotel: 'Serena / Luxury Mountain View Resorts',
    image: '/images/northern-hunza.jpg',
    highlights: [
      'Private guided visit to Baltit & Altit Forts',
      'Attabad Lake boating & Hussaini Suspension Bridge',
      'Khunjerab Pass day excursion with heated transport'
    ]
  },
  {
    id: 'skardu',
    name: 'Skardu & Shangrila',
    subtitle: 'Upper Kachura · Deosai · Shigar Fort',
    days: '6–8 Days',
    temp: '10°C',
    bestFor: ['Honeymoon', 'Group', 'Corporate'],
    transport: 'Return Flights or 4x4 SUV',
    hotel: 'Shangrila Resort / Shigar Heritage',
    image: '/images/hero-karakoram.jpg',
    highlights: [
      'Lower & Upper Kachura Lake sunrise tour',
      'Deosai National Park & Sheosar Lake safari',
      'Katpana Cold Desert & Mantokha Waterfall'
    ]
  },
  {
    id: 'swat',
    name: 'Swat & Kalam',
    subtitle: 'Malam Jabba · Mahodand Lake · Ushu Forest',
    days: '4–5 Days',
    temp: '19°C',
    bestFor: ['Family', 'Group', 'Honeymoon'],
    transport: 'Executive Sedan / Hiace',
    hotel: 'Swat Serena / PC Malam Jabba',
    image: '/images/northern-hunza.jpg',
    highlights: [
      'Malam Jabba chairlift & zipline experience',
      'Kalam Riverfront stays & Ushu Forest drive',
      '4x4 jeep excursion to Mahodand Lake'
    ]
  },
  {
    id: 'naran',
    name: 'Naran & Kaghan',
    subtitle: 'Saif-ul-Malook · Babusar Top · Shogran',
    days: '3–5 Days',
    temp: '17°C',
    bestFor: ['Family', 'Group', 'Corporate'],
    transport: 'Luxury Coaster / Prado',
    hotel: 'Arcadian Sprucewoods / Pine Park',
    image: '/images/luxury-transfer.jpg',
    highlights: [
      'Shogran & Siri Paye meadows jeep ride',
      'Lake Saif-ul-Malook & Lulusar Lake stops',
      'Babusar Pass scenic ridge viewpoint'
    ]
  },
  {
    id: 'kashmir',
    name: 'Neelum Valley, Kashmir',
    subtitle: 'Keran · Arang Kel · Sharda · Taobat',
    days: '4–6 Days',
    temp: '18°C',
    bestFor: ['Family', 'Honeymoon', 'Group'],
    transport: 'Private SUV / Grand Cabin',
    hotel: 'Riverfront Wooden Chalets & Resorts',
    image: '/images/hero-karakoram.jpg',
    highlights: [
      'Dhani Waterfall & Kutton Valley sightseeing',
      'Kel cable car & hike to Arang Kel meadows',
      'Sharda University ruins & Taobat riverfront'
    ]
  }
]

export const UMRAH_PACKAGES = {
  economy: {
    id: 'economy',
    tier: 'Economy Umrah',
    badge: 'Best Value · Complete Guidance',
    duration: '14 / 21 Days Options',
    makkahHotel: 'Shuttle / 600–800m Walk to Masjid al-Haram',
    madinahHotel: 'Markazia Area · 350–500m to Masjid an-Nabawi',
    flights: 'Return Confirmed Airline Tickets (LHE – JED / MED)',
    transport: 'Air-Conditioned Coach Transfers & Ziyarat',
    includes: [
      'Complete Umrah Visa Processing & Insurance',
      'Confirmed Return International Flight Tickets',
      'Clean Family Hotels in Makkah & Madinah',
      'Guided Ziyarat Tours in Both Holy Cities',
      '24/7 Lahore & Saudi Ground Assistance'
    ]
  },
  fiveStar: {
    id: 'fiveStar',
    tier: '5-Star Haram-View Umrah',
    badge: 'Signature Luxury · Steps from Haram',
    duration: '7 / 10 / 14 Days Custom',
    makkahHotel: 'Clock Tower / Jabal Omar · Direct Haram-View Suites',
    madinahHotel: 'Front-Row 5-Star Courtyard View (Masjid an-Nabawi)',
    flights: 'Direct / Business & Premium Economy Flights from Lahore',
    transport: 'Private GMC Yukon / Luxury SUV & VIP Ziyarat',
    includes: [
      'Priority Umrah Visa & Comprehensive Travel Cover',
      'Haram-View 5-Star Rooms with Daily Breakfast Buffet',
      'Direct Return Flights from Allama Iqbal Int’l (Lahore)',
      'Private VIP Ziyarat Transport (Jeddah–Makkah–Madinah)',
      'Dedicated Mutawif & Concierge Support via WhatsApp'
    ]
  }
}

export const VISA_COUNTRIES = [
  {
    id: 'uae',
    country: 'United Arab Emirates',
    code: 'UAE',
    types: '30 & 60 Days Tourist / Visit Visa',
    processing: '2–4 Working Days',
    appointment: 'Direct E-Visa · No Embassy Visit',
    docs: ['Passport scan (6+ months validity)', 'White-background photo', 'CNIC copy', 'Confirmed return ticket & hotel support']
  },
  {
    id: 'saudi',
    country: 'Saudi Arabia',
    code: 'KSA',
    types: 'Umrah, Family Visit & Tourist Visa',
    processing: '24–72 Hours',
    appointment: 'E-Visa & Tasheer Appointment Support',
    docs: ['Original Passport & CNIC', '2x Passport photographs', 'Family invitation / Umrah booking', 'Biometric appointment scheduling']
  },
  {
    id: 'turkey',
    country: 'Turkey',
    code: 'TUR',
    types: 'Sticker Tourist & Business Visa',
    processing: '10–15 Working Days',
    appointment: 'Anatolia / Gateway File & Slot Booking',
    docs: ['Bank statement (6 months) & maintenance letter', 'NTN / Employment or Business proof', 'Confirmed hotel & flight itinerary', 'Travel health insurance']
  },
  {
    id: 'baku',
    country: 'Baku (Azerbaijan)',
    code: 'AZE',
    types: 'ASAN Express & Standard E-Visa',
    processing: '3 Hours – 3 Working Days',
    appointment: '100% Online E-Visa Filing',
    docs: ['Clear passport bio-page scan', 'Digital passport photo', 'Hotel reservation in Baku', 'Return flight booking']
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    code: 'MYS',
    types: 'Single / Multiple Entry E-Visa',
    processing: '3–5 Working Days',
    appointment: 'Digital Submission · Fast Approval',
    docs: ['Passport scan & recent photo', '3-month bank statement', 'Confirmed return air ticket', 'Hotel booking confirmation']
  },
  {
    id: 'thailand',
    country: 'Thailand',
    code: 'THA',
    types: 'Tourist & Family Holiday Visa',
    processing: '5–8 Working Days',
    appointment: 'Complete File Prep & Drop-off Handling',
    docs: ['Original passport & CNIC copy', 'Bank statement with closing balance', 'Employment / Business letterhead', 'Flight & hotel reservation']
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    code: 'UK',
    types: '6-Month / 2-Year Standard Visitor Visa',
    processing: '15 Working Days',
    appointment: 'VFS Global Biometric Slot & Full File Prep',
    docs: ['Online UKVI form & detailed cover letter', '6-month bank statement & income proof', 'Property / FBR tax returns & family ties', 'Sponsorship or hotel itinerary']
  },
  {
    id: 'schengen',
    country: 'Schengen Europe',
    code: 'EU',
    types: 'Short-Stay Tourist & Business Visa',
    processing: '15–21 Working Days',
    appointment: 'BLS / VFS Embassy Appointment Booking',
    docs: ['Embassy-compliant travel medical insurance (€30k)', 'Verified flight & hotel itinerary', 'Financial statements, NTN & job proof', 'Tailored day-by-day travel plan']
  }
]

export const FLEET_VEHICLES = [
  {
    id: 'sedan',
    name: 'Executive Sedan',
    models: 'Toyota Corolla Altis / Honda Civic',
    seats: 'Up to 4 Passengers',
    luggage: '3 Suitcases',
    bestFor: 'Lahore Airport Pick & Drop · City & Motorway',
    features: ['Chauffeur-driven AC cabin', 'On-time flight tracking at LHE', 'Lahore–Islamabad–Multan intercity']
  },
  {
    id: 'suv',
    name: 'Family Crossover / MPV',
    models: 'Honda BR-V / Kia Sportage',
    seats: '6–7 Passengers',
    luggage: '4–5 Suitcases',
    bestFor: 'Family Airport Transfers · Swat & Naran',
    features: ['Spacious 3-row seating', 'Dual-zone climate control', 'Experienced mountain-route drivers']
  },
  {
    id: 'prado',
    name: '4x4 Luxury SUV',
    models: 'Toyota Prado TX / Land Cruiser',
    seats: '6–7 Passengers',
    luggage: '5 Suitcases',
    bestFor: 'Hunza, Skardu, Kashmir & VIP Corporate',
    features: ['High-clearance 4WD mountain capability', 'Plush leather interior', 'Dedicated highway & alpine chauffeur']
  },
  {
    id: 'hiace',
    name: 'Group Van & Coaster',
    models: 'Toyota Grand Cabin / Saloon Coaster',
    seats: '12–26 Passengers',
    luggage: 'Full Group Luggage Rack',
    bestFor: 'Corporate Retreats · Family & University Tours',
    features: ['Reclining tour seats & PA/audio', 'Roof carrier for expedition gear', 'Doorstep pickup in Dubai Town & Lahore']
  }
]

export const TICKETING_PERKS = [
  {
    title: 'Domestic & International Fares',
    detail: 'Instant reservations on PIA, Airblue, SereneAir, Emirates, Qatar Airways, Saudia & Turkish Airlines at competitive agency fares.'
  },
  {
    title: 'Worldwide Hotel Bookings',
    detail: 'Verified city, beach, and mountain hotels across Pakistan, Dubai, Makkah, Madinah, Istanbul, Baku, London & Europe.'
  },
  {
    title: 'Comprehensive Travel Insurance',
    detail: 'Schengen-approved, UK, Gulf, and worldwide medical & trip-protection policies issued within minutes.'
  }
]
