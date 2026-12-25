/* ── Vila Sanja - Language Translations (EN / HR / DE) ── */
const LANG_DATA = {

  en: {
    /* NAV */
    'nav.home':        'Home',
    'nav.accom':       'Accommodations',
    'nav.duplex':      'Duplex Apartment',
    'nav.apartment':   'Apartment',
    'nav.room':        'Room',
    'nav.reviews':     'Reviews',
    'nav.about':       'About Us',
    'nav.rules':       'Rules',
    'nav.contact':     'Contact Us',
    'nav.booknow':     'Book Now!',
    'nav.guide':       'Premantura Guide',

    /* INDEX - hero */
    'idx.hero.title':  'Apartments & Rooms in Premantura, Istria',
    'idx.hero.desc':   'Comfortable apartments and room in Premantura, Istria. Air conditioning, private balconies, free WiFi and parking. Just minutes from the sea and Cape Kamenjak.',
    'idx.hero.cta':    'Book your holiday',
    'idx.hero.scroll': 'Scroll down',

    /* INDEX - about snippet */
    'idx.about.title': "Welcome to Vila Sanja",
    'idx.about.p1':    'Vila Sanja is a family villa in Premantura, just 300 m from the village center and close to the sea. We offer a duplex apartment for 6, an apartment for 4 and a cozy room for 2 - all with private balconies, air conditioning and free WiFi.',
    'idx.about.p2':    "The property has a courtyard, garden and private parking.",
    'idx.about.btn':   'Learn more about us',

    /* INDEX - feature cards */
    'idx.feat.title':      "The property and surroundings",
    'idx.feat.sub':        "Accommodation, nearby beaches and hosts",
    'idx.card.villa.title':'The Villa',
    'idx.card.villa.desc': "Apartments with access to the garden, courtyard and private parking.",
    'idx.card.beach.title':'Beaches Nearby',
    'idx.card.beach.desc': 'Just steps from the Adriatic Sea and the entrance to Cape Kamenjak Nature Park.',
    'idx.card.rooms.title':'Rooms & Apartments',
    'idx.card.rooms.desc': 'Comfortable, air-conditioned units for families, couples and solo travellers.',
    'idx.card.rooms.btn':  'View all',
    'idx.card.rev.title':  "Guest reviews",
    'idx.card.rev.desc':   "Read guest reviews of the accommodation.",
    'idx.card.rev.btn':    'Read reviews',

    'idx.card.villa.btn':  'Learn more',
    'idx.card.beach.btn':  'Explore beaches',

    'idx.card.host.title': 'Meet Your Hosts',
    'idx.card.host.desc':  'Sanja and Matej welcome you personally, speak German and English and are always close by to help.',
    'idx.card.host.btn':   'About us',

    'idx.card.home.title': "A family-run property",
    'idx.card.home.desc':  "The property has a shaded courtyard and garden views. The hosts live on site.",

    /* INDEX - stats */
    'idx.stat.types':   'Accommodation types',
    'idx.stat.guests':  "Guests",
    'idx.stat.dist':    'From village center',
    'idx.stat.rating':  'Guest rating',

    /* INDEX - reviews section */
    'idx.rev.title':    'What Our Guests Say',
    'idx.rev.sub':      "Reviews of Vila Sanja",
    'idx.rev.btn':      'Read all reviews',

    /* INDEX - info cards */
    'idx.info.loc.title':  'Location',
    'idx.info.loc.addr':   'Selo Varoš 70 D, 52100 Premantura, Croatia',
    'idx.info.loc.link':   'View map',
    'idx.info.rules.title':'House Rules',
    'idx.info.rules.desc': 'Simple guidelines for a pleasant stay for everyone.',
    'idx.info.rules.link': 'Read rules',
    'idx.info.rev.title':  'Reviews',
    'idx.info.rev.desc':   "Guest feedback about the property and their stay.",
    'idx.info.rev.link':   'View reviews',
    'idx.info.ct.title':   'Contact Us',
    'idx.info.ct.desc':    "Contact details and location.",
    'idx.info.ct.link':    'Get in touch',

    /* INDEX - host */
    'idx.host.title':  'Meet your hosts',
    'idx.host.p1':     "Sanja and Matej manage the property. Guests have access to the courtyard, garden and parking.",
    'idx.host.langs':  'Staff speaks: German, English',

    /* ABOUT page */
    'abt.hero':        'About Vila Sanja',
    'abt.host.title':  'Hosts: Sanja Volner & Matej Abramović',
    'abt.host.intro':  'We are a mother and son who take care of the house together.',
    'abt.host.p1':     "Vila Sanja is near the village centre, the sea and Cape Kamenjak. The property has a duplex apartment for 6, an apartment for 4 and a room with a bathroom and balcony.",
    'abt.host.p2':     "The property is surrounded by greenery. Private parking is available in the courtyard.",
    'abt.host.p3':     "The hosts live on site and can answer questions about the property and local area.",
    'abt.host.langs':  'Staff speaks: German, English',
    'abt.chip.green':  'Green & Quiet',
    'abt.chip.onsite': 'Always On-site',
    'abt.chip.wifi':   'Free WiFi',
    'abt.chip.park':   'Private Parking',
    'abt.chip.pet':    'Pet Friendly',
    'abt.chip.ac':     'Air Conditioning',
    'abt.chip.fam':    'Family Friendly',
    'abt.love.title':  "Property features",
    'abt.love.1':      "Close to the village centre and sea",
    'abt.love.2':      'Private balconies, air conditioning, free WiFi',
    'abt.love.3':      'Peaceful, green surroundings',
    'abt.love.4':      'Free private parking in the courtyard',
    'abt.love.5':      'Family-friendly and pet-friendly',
    'abt.love.6':      'Hosts always available to help',
    'abt.love.langs':  'Languages spoken',
    'abt.surr.title':  'Surroundings of the Property',
    'abt.tbl.nearby':  'What\'s Nearby',
    'abt.tbl.rest':    'Restaurants & Cafés',
    'abt.tbl.beach':   'Nearby Beaches',
    'abt.tbl.attr':    'Popular Attractions',
    'abt.tbl.trans':   'Public Transport',
    'abt.tbl.air':     'Nearest Airports',
    'abt.tbl.note':    'Shortest estimated distances on foot or by vehicle; actual distances may differ.',
    'abt.fac.title':   'Facilities at Vila Sanja',
    'abt.fac.rating':  "Guest rating: 4.5/5",
    'abt.fac.pop':     'Most popular:',
    'abt.fac.t1':  "Accommodation amenities", 'abt.fac.t2':  'Bathroom',     'abt.fac.t3':  'Bedroom',
    'abt.fac.t4':  'View',               'abt.fac.t5':  'Yard',          'abt.fac.t6':  'Kitchen',
    'abt.fac.t7':  'Internet',           'abt.fac.t8':  'Parking',       'abt.fac.t9':  'Services',
    'abt.fac.t10': 'Media & Technology', 'abt.fac.t11': 'Pets',          'abt.fac.t12': 'General',
    'abt.fac.t13': 'Safety & Security',  'abt.fac.t14': 'Languages spoken',

    'abt.pop.wifi':'✓ Free WiFi', 'abt.pop.fam':'✓ Family rooms', 'abt.pop.nosmo':'✓ Non-smoking rooms',
    'abt.f1.l1':'Free parking',        'abt.f1.l2':'Private bathroom',      'abt.f1.l3':'Air conditioning',
    'abt.f1.l4':'Pets allowed',        'abt.f1.l5':'Balcony / terrace',     'abt.f1.l6':'Family rooms',       'abt.f1.l7':'Flat-screen TV',
    'abt.f2.l1':'Toilet paper, towels','abt.f2.l2':'Bath or shower',        'abt.f2.l3':'Private bathroom & WC','abt.f2.l4':'Hairdryer',
    'abt.f3.l1':'Linen',               'abt.f3.l2':'Wardrobe or closet',
    'abt.f4.l1':'Inner courtyard view','abt.f4.l2':'City view',             'abt.f4.l3':'Garden view',
    'abt.f5.l1':'Outdoor fireplace',   'abt.f5.l2':'Outdoor dining area',   'abt.f5.l3':'Outdoor furniture',
    'abt.f5.l4':'Sun terrace',         'abt.f5.l5':'Balcony, terrace, garden',
    'abt.f6.l1':'Dining table',        'abt.f6.l2':'Kitchenware',           'abt.f6.l3':'Kettle',             'abt.f6.l4':'Fridge',
    'abt.f7.l1':'Free WiFi in all units',
    'abt.f8.l1':'Free private parking on site',
    'abt.f9.l1':'Private check-in/out','abt.f9.l2':'Express check-in/out',
    'abt.f10.l1':'Flat-screen TV',     'abt.f10.l2':'Cable channels',
    'abt.f11.l1':'Pets allowed (charges may apply)',
    'abt.f12.l1':'Air conditioning',   'abt.f12.l2':'Tiled floor',          'abt.f12.l3':'Heating',
    'abt.f12.l4':'Private entrance',   'abt.f12.l5':'Non-smoking rooms',    'abt.f12.l6':'Iron',
    'abt.f13.l1':'Fire extinguishers', 'abt.f13.l2':'Key access',
    'abt.f14.l1':'German',             'abt.f14.l2':'English',

    /* ACCOMMODATIONS page */
    'acc.hero':       'Accommodations',
    'acc.title':      "Accommodation options",
    'acc.sub':        'All accommodations come with air conditioning, flat-screen TV, WiFi, private bathroom and balcony. Apartments include a full kitchen.',
    'acc.duplex.cap': '4 + 2 people | Two floors',
    'acc.duplex.desc':"Two-floor apartment with a kitchen, two balconies and space for up to 6 guests.",
    'acc.apt.cap':    '2 + 2 people',
    'acc.apt.desc':   "Apartment for up to 4 guests with a kitchen, private bathroom and balcony.",
    'acc.room.cap':   '2 people',
    'acc.room.desc':  'Cozy, freshly renovated room with a private bathroom and a balcony.',
    'acc.btn':        'View details',
    'acc.incl.title':  'Included in all units',
    'acc.incl.sub':    "Amenities available in every unit",
    'accom.chip.ac':   'Air Conditioning',
    'accom.chip.wifi': 'Free WiFi',
    'accom.chip.tv':   'Flat-Screen TV',
    'accom.chip.bath': 'Private Bathroom',
    'accom.chip.balc': 'Private Balcony',
    'accom.chip.park': 'Free Parking',
    'accom.chip.pet':  'Pets Allowed',
    'accom.chip.heat': 'Heating',

    /* DUPLEX page */
    'dpl.hero':   'Duplex Apartment',
    'dpl.h2':     'Spacious Two-Floor Apartment',
    'dpl.desc': 'With a private entrance, this air-conditioned 73 m² duplex apartment features 2 separate bedrooms, a living room and 2 bathrooms with shower and hairdryer. The fully equipped kitchen has a stovetop, oven, refrigerator, kettle, coffee/tea maker and kitchenware. A terrace with sea views, flat-screen TV with cable and satellite channels and free WiFi complete the space. The unit sleeps up to 6.',
    'dpl.gal':    'Gallery',
    'dpl.btn':    'Book this apartment',
    'dpl.l1': 'Up to 4 + 2 people',       'dpl.l2': 'Two floors, spacious layout',
    'dpl.l3': 'Full kitchen with dining area','dpl.l4': 'Two private balconies',
    'dpl.l5': 'Air conditioning & heating', 'dpl.l6': 'Private bathroom with hairdryer',
    'dpl.l7': 'Flat-screen TV, WiFi',       'dpl.l8': 'Wardrobe, linen provided',
    'dpl.l9': 'Free private parking',       'dpl.l10': 'Pets welcome (charges may apply)',

    /* DUPLEX - Detailed section */
    'dpl.dtl.h2':      'Apartment Details',
    'dpl.dtl.desc':    'With a private entrance, this air-conditioned 73 m² duplex apartment features 2 separate bedrooms, a living room and 2 bathrooms with shower and hairdryer. The fully equipped kitchen has a stovetop, oven, refrigerator, kettle, coffee/tea maker and kitchenware. A terrace with sea views, flat-screen TV with cable and satellite channels and free WiFi complete the space. The unit sleeps up to 6.',
    'dpl.dtl.sleep':   'Sleeping Arrangements',
    'dpl.dtl.room1':   'Bedroom 1',        'dpl.dtl.bed1': '1 large double bed',
    'dpl.dtl.room2':   'Bedroom 2',        'dpl.dtl.bed2': '2 single beds',
    'dpl.dtl.room3':   'Living Room',      'dpl.dtl.bed3': '1 sofa bed',
    'dpl.dtl.kitch.h': 'Kitchen',
    'dpl.dtl.k1': 'Refrigerator',          'dpl.dtl.k2': 'Stovetop & oven',
    'dpl.dtl.k3': 'Kettle & coffee maker', 'dpl.dtl.k4': 'Kitchenware',
    'dpl.dtl.k5': 'Kitchen table & dining','dpl.dtl.k6': 'Cleaning supplies',
    'dpl.dtl.bath.h':  'Bathrooms (×2)',
    'dpl.dtl.b1': 'Shower',                'dpl.dtl.b2': 'Hairdryer',
    'dpl.dtl.b3': 'Towels',                'dpl.dtl.b4': 'Toilet paper',
    'dpl.dtl.b5': 'Extra WC',
    'dpl.dtl.view.h':  'Views',
    'dpl.dtl.v1': 'Sea view',              'dpl.dtl.v2': 'Garden view',
    'dpl.dtl.v3': 'City view',             'dpl.dtl.v4': 'Landmark view',
    'dpl.dtl.v5': 'Courtyard view',
    'dpl.dtl.amen.h':  'Amenities',
    'dpl.dtl.a1':  'Balcony & terrace',               'dpl.dtl.a2':  'Air conditioning & heating',
    'dpl.dtl.a3':  'Flat-screen TV (cable & satellite)','dpl.dtl.a4':  'Private entrance',
    'dpl.dtl.a5':  'Iron & ironing board',            'dpl.dtl.a6':  'Coffee/tea maker',
    'dpl.dtl.a7':  'Radio',                           'dpl.dtl.a8':  'Outdoor furniture & dining',
    'dpl.dtl.a9':  'Paved courtyard',                 'dpl.dtl.a10': 'Wardrobe',
    'dpl.dtl.a11': 'Sofa bed (pull-out)',              'dpl.dtl.a12': 'Drying rack & clothes stand',
    'dpl.dtl.a13': 'Seating area & dining area',      'dpl.dtl.a14': 'Separate building - upper floor (stairs only)',
    'dpl.dtl.a15': 'Hand sanitizer',

    /* ONE-BEDROOM page */
    'apt.hero':   'One-Bedroom Apartment',
    'apt.h2':     "Apartment for up to 4 guests",
    'apt.desc': 'With a private entrance, this air-conditioned 35 m² apartment features a separate bedroom, living room and bathroom with shower and hairdryer. The fully equipped kitchen includes a stovetop, oven, refrigerator, kettle and kitchenware. A terrace with sea and garden views, flat-screen TV with cable and satellite channels and free WiFi complete the space.',
    'apt.gal':    'Gallery',
    'apt.btn':    'Book this apartment',
    'apt.l1': 'Up to 2 + 2 people',         'apt.l2': 'Full kitchen with dining area',
    'apt.l3': 'Private balcony',             'apt.l4': 'Air conditioning & heating',
    'apt.l5': 'Private bathroom with hairdryer','apt.l6': 'Flat-screen TV, free WiFi',
    'apt.l7': 'Fridge, kettle, kitchenware', 'apt.l8': 'Wardrobe, linen provided',
    'apt.l9': 'Free private parking',        'apt.l10': 'Pets welcome (charges may apply)',

    /* ONE-BEDROOM - Detailed section */
    'apt.dtl.h2':      'Apartment Details',
    'apt.dtl.desc':    'With a private entrance, this air-conditioned 35 m² apartment features a separate bedroom, living room and bathroom with shower and hairdryer. The fully equipped kitchen includes a stovetop, oven, refrigerator, kettle and kitchenware. A terrace with sea and garden views, flat-screen TV with cable and satellite channels and free WiFi complete the space.',
    'apt.dtl.sleep':   'Sleeping Arrangements',
    'apt.dtl.room1':   'Bedroom',         'apt.dtl.bed1': '1 large double bed',
    'apt.dtl.room2':   'Living Room',     'apt.dtl.bed2': '1 sofa bed',
    'apt.dtl.kitch.h': 'Kitchen',
    'apt.dtl.k1': 'Refrigerator',         'apt.dtl.k2': 'Stovetop & oven',
    'apt.dtl.k3': 'Kettle',               'apt.dtl.k4': 'Kitchenware',
    'apt.dtl.k5': 'Kitchen table',        'apt.dtl.k6': 'Cleaning supplies',
    'apt.dtl.bath.h':  'Bathroom',
    'apt.dtl.b1': 'Shower',               'apt.dtl.b2': 'Hairdryer',
    'apt.dtl.b3': 'Towels',               'apt.dtl.b4': 'Toilet paper',
    'apt.dtl.view.h':  'Views',
    'apt.dtl.v1': 'Sea view',             'apt.dtl.v2': 'Garden view',
    'apt.dtl.v3': 'City view',            'apt.dtl.v4': 'Landmark view',
    'apt.dtl.v5': 'Courtyard view',
    'apt.dtl.amen.h':  'Amenities',
    'apt.dtl.a1':  'Balcony & terrace',               'apt.dtl.a2':  'Air conditioning & heating',
    'apt.dtl.a3':  'Flat-screen TV (cable & satellite)','apt.dtl.a4':  'Private entrance',
    'apt.dtl.a5':  'Iron & ironing board',            'apt.dtl.a6':  'Outdoor furniture & dining',
    'apt.dtl.a7':  'Paved courtyard',                 'apt.dtl.a8':  'Wardrobe',
    'apt.dtl.a9':  'Sofa bed (pull-out)',              'apt.dtl.a10': 'Drying rack',
    'apt.dtl.a11': 'Seating area',                    'apt.dtl.a12': 'Separate building',
    'apt.dtl.a13': 'Upper floor - stairs only',       'apt.dtl.a14': 'Smoking allowed',

    /* ROOM page */
    'rm.hero':   'Double Room with Balcony',
    'rm.h2':     "Room for 2 guests",
    'rm.desc': 'This air-conditioned double room of 15 m² features a private bathroom with shower and hairdryer and a terrace with garden views. The room has a flat-screen TV with cable channels, a private entrance, a refrigerator, kettle, kitchenware and free WiFi.',
    'rm.gal':    'Gallery',
    'rm.btn':    'Book this room',
    'rm.l1': '15 m², 2-person room',         'rm.l2': 'Private balcony',
    'rm.l3': 'Private bathroom with shower', 'rm.l4': 'Hairdryer & towels provided',
    'rm.l5': 'Air conditioning & heating',   'rm.l6': 'Flat-screen TV, free WiFi',
    'rm.l7': 'Fridge & electric kettle',     'rm.l8': 'Wardrobe, linen provided',
    'rm.l9': 'Private entrance',             'rm.l10': 'Free parking',

    /* ROOM - Detailed section */
    'rm.dtl.h2':      'Room Details',
    'rm.dtl.desc':    'This air-conditioned double room of 15 m² features a private bathroom with shower and hairdryer and a terrace with garden views. The room has a flat-screen TV with cable channels, a private entrance, a refrigerator, kettle, kitchenware and free WiFi.',
    'rm.dtl.sleep':   'Sleeping Arrangement',
    'rm.dtl.room1':   'Double Room',       'rm.dtl.bed1': '1 large double bed',
    'rm.dtl.bath.h':  'Bathroom',
    'rm.dtl.b1': 'Shower',                 'rm.dtl.b2': 'Hairdryer',
    'rm.dtl.b3': 'Towels',                 'rm.dtl.b4': 'Toilet paper',
    'rm.dtl.view.h':  'Views',
    'rm.dtl.v1': 'Garden view',            'rm.dtl.v2': 'City view',
    'rm.dtl.v3': 'Landmark view',          'rm.dtl.v4': 'Courtyard view',
    'rm.dtl.amen.h':  'Amenities',
    'rm.dtl.a1':  'Balcony & terrace',               'rm.dtl.a2':  'Air conditioning & heating',
    'rm.dtl.a3':  'Flat-screen TV (cable)',           'rm.dtl.a4':  'Private entrance',
    'rm.dtl.a5':  'Iron',                            'rm.dtl.a6':  'Outdoor furniture & dining',
    'rm.dtl.a7':  'Paved courtyard',                 'rm.dtl.a8':  'Wardrobe',
    'rm.dtl.a9':  'Refrigerator',                    'rm.dtl.a10': 'Kettle & kitchenware',
    'rm.dtl.a11': 'Drying rack & clothes stand',     'rm.dtl.a12': 'Seating area',
    'rm.dtl.a13': 'Tiled/marble floor',              'rm.dtl.a14': 'Linen provided',
    'rm.dtl.a15': 'Outlet near bed',                 'rm.dtl.a16': 'Separate building - upper floor (stairs only)',
    'rm.dtl.a17': 'Hand sanitizer',

    /* REVIEWS page */
    'rev.hero':       'Guest Reviews',
    'rev.stat1':      "Guests",
    'rev.stat2':      'Overall rating',
    'rev.stat3':      'Location score',
    'rev.stat4':      'Cleanliness',
    'rev.title':      'What our guests say',
    'rev.sub':        "Guest reviews of the accommodation",
    'rev.cta.title':  "Reservations",
    'rev.cta.sub':    "Check availability or contact the hosts.",
    'rev.cta.btn':    'Book your stay',

    /* CONTACT page */
    'ct.hero':        'Contact Us',
    'ct.title':       'Get in touch',
    'ct.sub':         "Contact the hosts about availability and accommodation.",
    'ct.block1':      'Vila Sanja',
    'ct.owners':      'Owners:',
    'ct.block2':      'Location',
    'ct.block3':      "Accommodation information",
    'ct.why1':        "Family-run accommodation with hosts on site",
    'ct.why2':        'Peaceful location, close to beaches and Cape Kamenjak Nature Park',
    'ct.why3':        'Free private parking and WiFi',
    'ct.why4':        'Terrace and outdoor area to relax',
    'ct.why5':        "Apartments for up to 6 or 4 guests and a room for 2",
    'ct.why6':        'Hosts speak German and English',
    'ct.why.p':       "Contact details are listed above.",
    'ct.book.btn':    'Book your stay',

    /* RULES page */
    'rl.hero':        'House Rules',
    'rl.title':       'House Rules & Information',
    'rl.checkin.h':   'Check-in & Check-out Times',
    'rl.checkin.p1':  'Check-in:',
    'rl.checkin.p2':  'Check-out:',
    'rl.checkin.note1':'A mandatory checkout inspection with property management is required before departure. Please coordinate your checkout time in advance.',
    'rl.checkin.note2':'Guests must present a valid photo ID upon check-in. Please inform Vila Sanja in advance of your expected arrival time.',
    'rl.children.h':  'Children & Beds',
    'rl.children.p1': 'Children of all ages are welcome.',
    'rl.children.p2': 'To see correct prices and occupancy information, please add the number and ages of children in your group to your search.',
    'rl.children.h4': 'Crib and extra bed policy',
    'rl.children.l1': 'Ages 0-5: Baby cot available upon request (free of charge)',
    'rl.children.l2': 'No extra beds available',
    'rl.children.l3': 'All cribs are subject to availability',
    'rl.age.h':       'Age Restriction',
    'rl.age.p':       'Minimum check-in age is 18 years.',
    'rl.pets.h':      'Pets',
    'rl.pets.p':      'Pets are allowed. Additional charges may apply - please contact us in advance.',
    'rl.pay.h':       'Payment Information',
    'rl.pay.p':       'Payment is arranged directly with your hosts. Please ensure you have cash available for any additional charges upon arrival.',
    'rl.quiet.h':     'Quiet Hours & Parties',
    'rl.quiet.p1':    'Quiet hours:',
    'rl.quiet.p2':    'Parties and events are not permitted.',
    'rl.safety.h':    'Health & Safety',
    'rl.safety.l1':   'Enhanced cleaning and safety measures are in place',
    'rl.safety.l2':   'Physical distancing measures apply',
    'rl.safety.l3':   'Please ensure your booking complies with local guidelines',
    'rl.safety.l4':   'This property cannot be used for quarantine purposes',
    'rl.faq.title':   'Frequently Asked Questions',
    'rl.faq.q1':      'What accommodation types are available at Vila Sanja?',
    'rl.faq.a1':      'Vila Sanja offers three options: Duplex Apartment (up to 4+2), One-Bedroom Apartment (up to 2+2), Double Room with Balcony (2 people).',
    'rl.faq.q2':      'How far is Vila Sanja from Premantura center?',
    'rl.faq.a2':      'Vila Sanja is located approximately 200-300 meters from the Premantura village center.',
    'rl.faq.q3':      'How far is the nearest beach?',
    'rl.faq.a3':      'The nearest beach is approximately 600-900 meters from Vila Sanja. Cape Kamenjak Nature Park entrance is also nearby.',
    'rl.faq.q4':      'What are the prices at Vila Sanja?',
    'rl.faq.a4':      'Prices vary depending on your stay dates, accommodation type and group size. Contact us directly for current availability and prices.',
    'rl.faq.q5':      'Is parking available?',
    'rl.faq.a5':      'Yes, free private parking is available on site in the villa\'s courtyard.',

    /* NAV - Near Us */
    'nav.nearus':   'Near Us',
    'nav.beaches':  'Cape Kamenjak',
    'nav.attr':     'Local Attractions',
    'nav.towns':    'Nearby Towns',

    /* PREMANTURA hub page */
    'prem.hero':               'Premantura & Surroundings',
    'prem.intro.p1':           "Premantura is a coastal village at the southern tip of Istria, next to Cape Kamenjak.",
    'prem.intro.p2':           "Information about beaches, attractions and nearby towns:",
    'prem.card.beach.title':   'Beaches at Cape Kamenjak',
    'prem.card.beach.desc':    "Coves, rocky beaches, water sports and beach bars at Cape Kamenjak.",
    'prem.card.beach.btn':     'Explore beaches',
    'prem.card.attr.title':    'Local Attractions',
    'prem.card.attr.desc':     'Ancient ruins, medieval fortresses, dinosaur trails, aqua parks and more, Premantura and the Pula riviera are packed with things to see and do.',
    'prem.card.attr.btn':      'See attractions',
    'prem.card.towns.title':   'Nearby Towns',
    'prem.card.towns.desc':    "Information about Pula, Rovinj, Motovun and other Istrian towns.",
    'prem.card.towns.btn':     'Discover towns',
    'prem.stat1':              'Hidden coves',
    'prem.stat2':              'Cape Kamenjak length',
    'prem.stat3':              'From Pula airport',
    'prem.stat4':              'Orchid species in park',
    'prem.about.title':        'About the Village',
    'prem.about.p1':           "Premantura is a coastal village at the southern tip of Istria, next to Cape Kamenjak. The village has shops, restaurants and cafés.",
    'prem.about.p2':           "Cape Kamenjak can be reached by car, bicycle or on foot from the village.",
    'prem.about.p3':           "Vila Sanja is 300 m from the village centre.",
    'prem.about.stay':         'Explore accommodation options at Vila Sanja.',
    'prem.chk1':               'Supermarket, bakery & pharmacy in village',
    'prem.chk2':               'Restaurants and cafés along the seafront',
    'prem.chk3':               'Pula city centre ~20 min by car',
    'prem.chk4':               'Cape Kamenjak entrance ~5 min by car',
    'prem.chk5':               'Rovinj ~45 min, Poreč ~1 hr by car',
    'prem.chk6':               "Accommodation for families",

    /* BEACHES page */
    'bch.hero':      'Cape Kamenjak',
    'bch.crumb':     'Cape Kamenjak',
    'bch.intro.h2':  "Cape Kamenjak",
    'bch.intro.p':   "Cape Kamenjak is a protected area at the southern tip of Istria, about 5 minutes by car from Vila Sanja. The cape has rocky and pebble coves, cliffs, walking paths and beach bars.",
    'bch.intro.fig': 'Aerial view of Cape Kamenjak\'s turquoise coves stretching into the Adriatic Sea.',
    'bch.badge.rocky': 'Rocky coves (30+)',
    'bch.badge.cliff': 'Cliff jumping',
    'bch.badge.sandy': 'Sandy: Mali Portić',
    'bch.badge.bars':  '8+ beach bars',
    'bch.badge.park':  'Protected nature park',
    'bch.entry.h3':  'Entry & Parking',
    'bch.entry.p':   'Pedestrians and cyclists enter for free. Vehicles require a paid day-ticket, collect it at the entrance barrier (check the current season\'s prices at kamenjak.hr). The road inside the park starts as asphalt then turns to unpaved macadam; the speed limit is 20 km/h. Parking areas are signed near every beach and there is a large car park at the Safari Bar.',
    'bch.entry.l1':  'Pick up a map at the entrance, it shows every cove, bar and facility',
    'bch.entry.l2':  'Internet signal inside the park is unreliable, download an offline map beforehand',
    'bch.entry.l3':  'The gate opens early in the morning; arriving before 10 AM on peak summer days means far less crowds',
    'bch.what.h2':   'What Kind of Beaches to Expect',
    'bch.rocky.fig': 'A typical rocky karst cove at Kamenjak, clear water, white pebbles and total seclusion.',
    'bch.rocky.h3':  'Rocky & Pebble Coves',
    'bch.rocky.p1':  'Most of Kamenjak\'s beaches are rocky with small white pebble sections, typical Istrian karst coastline. The water is exceptionally clear and deep close to shore, with visibility of several metres on calm days.',
    'bch.rocky.tip': 'Water shoes are strongly recommended for comfortable entry and exit on rocky coves.',
    'bch.sand.fig':  'Mali Portić, the only sandy beach on Cape Kamenjak, shaded and family-friendly.',
    'bch.sand.h3':   'Mali Portić - The Sandy Beach',
    'bch.sand.p1':   'The only true sandy beach on the cape. It is small and naturally shaded, with a beach bar right on site. Popular with families with young children, arrive early to secure a spot in peak season.',
    'bch.sand.tip':  'One of the few spots on Kamenjak where you don\'t need water shoes.',
    'bch.cliff.fig': 'Cliff jumping at one of Kamenjak\'s many drop points, heights range from easy to serious.',
    'bch.cliff.h3':  'Cliff Jumping Spots',
    'bch.cliff.p1':  "The cape has cliffs of varying heights used for jumping into the sea.",
    'bch.cliff.tip': 'Always check the water depth below before jumping. Never dive head-first from any cliff.',
    'bch.fam.fig':   "A pebble cove near Safari Bar.",
    'bch.fam.h3':    'Family-Friendly Spots',
    'bch.fam.p1':    'Several shingle coves offer gradual entry suitable for children. Look for beaches near the Safari Bar area and Mali Portić. The shallow, calm water on the western side of the cape is generally gentler than the exposed eastern cliffs.',
    'bch.fam.tip':   'Pick up the entrance map, it marks the gentlest beaches with icons for families.',
    'bch.high.h2':   "Places on the cape",
    'bch.safari.fig': "Outdoor seating at Safari Bar.",
    'bch.safari.p1': "Safari Bar is by the sea, surrounded by vegetation. It has wooden tables and views of the Adriatic.",
    'bch.safari.l1': 'Order the cheesecake early, it sells out fast',
    'bch.safari.l2': 'Large rope swings great for photos',
    'bch.safari.l3': 'Dog-friendly with water fountains on site',
    'bch.safari.l4': 'Large parking lot nearby, easiest spot to drive to',
    'bch.safari.l5': "Sea views at sunset",
    'bch.swing.fig': 'The iconic rope swings at Safari Bar, a favourite photo spot for visitors.',
    'bch.cave.h3':   "Rocky coves",
    'bch.cave.p1':   "The cape has limestone cliffs and rocky coves. Access to some coves involves walking over uneven rocks.",
    'bch.cave.tip':  "Bring water and food; remote coves have no facilities.",
    'bch.cave.fig':  'Crystal-clear turquoise water tucked between white limestone cliffs at Cape Kamenjak.',
    'bch.dino.fig':  'Fossilized dinosaur footprints preserved directly in the coastal rock at Cape Kamenjak.',
    'bch.dino.h3':   'Dinosaur Footprint Trail',
    'bch.dino.p1':   'A 15-20 minute walking trail through forested terrain leads to fossilized dinosaur footprints preserved directly in the coastal rock. Educational displays along the route explain prehistoric life in Istria.',
    'bch.dino.tip':  'The path is uneven and not suitable for strollers. Wear proper shoes, flip-flops won\'t do.',
    'bch.act.h2':    'Activities on the Cape',
    'bch.act.swim.h4':   'Swimming & Snorkelling',
    'bch.act.swim.p':    'The water around Kamenjak is among the clearest in the Adriatic. Visibility of several metres is normal. Bring a snorkel mask, the rocky seabed is home to sea urchins, fish and occasional octopus.',
    'bch.act.kayak.h4':  'Kayak & SUP Rentals',
    'bch.act.kayak.p':   "Kayaks and stand-up paddleboards can be rented on the cape. Some coves are accessible from the sea.",
    'bch.act.kayak.fig': "Kayaking along the coast of Cape Kamenjak.",
    'bch.act.cycle.h4':  'Cycling',
    'bch.act.cycle.p':   'Cycling into the park is free. The terrain is challenging in places, macadam roads and some hills, so a hybrid or mountain bike works best. Go early in the morning to avoid the midday heat. Good fitness required.',
    'bch.act.aqua.h4':   'Aqua Park',
    'bch.act.aqua.p':    'An inflatable water park is set up seasonally on the cape, great fun for children and teenagers. Check the park entrance for the current season\'s schedule and location.',
    'bch.act.sunset.fig':"Sunset at Cape Kamenjak.",
    'bch.nat.h2':    'Nature & Wildlife',
    'bch.nat.intro': 'Cape Kamenjak is a protected nature park not just for its coastline but for its extraordinary biodiversity. Please stay on marked paths and never pick plants.',
    'bch.nat.fig':   'Wild orchids in bloom at Cape Kamenjak, two of the 30+ species here are found nowhere else on Earth.',
    'bch.nat.flora.h3': 'Extraordinary Flora & Fauna',
    'bch.nat.l1':    '30+ orchid species, including two endemic to this cape. Spring is the best time to spot them in bloom.',
    'bch.nat.l2':    '~50 butterfly species, one of the richest butterfly habitats in Istria. Look in sunny clearings between the pines.',
    'bch.nat.l3':    'Shark eggs (mermaid\'s purses), leathery black pouches sometimes washed ashore, a sign of healthy marine life nearby.',
    'bch.nat.l4':    'Seabirds & red squirrels, various seabirds nest along the cliffs; squirrels are occasionally spotted in the pine woodland.',
    'bch.nat.note':  'All plants on the cape are legally protected, please leave everything as you find it.',
    'bch.tips.h2':   'Practical Tips for Your Visit',
    'bch.tips.banner':    'Stock up in Premantura before you enter. There is a supermarket and bakery in the village. Food and drinks inside the park are available at the bars, but choice is limited and prices are higher, especially at peak times.',
    'bch.tips.sun.h4':    'Sun Protection',
    'bch.tips.sun.p':     'Most coves have little or no shade. Bring high-factor sun cream, a hat and a beach umbrella. Avoid the beach between 12:00 and 15:00 in July and August.',
    'bch.tips.shoes.h4':  'Footwear',
    'bch.tips.shoes.p':   'Water shoes for rocky beach entry and proper walking shoes if you plan to do the Dinosaur Trail or explore the interior paths. Flip-flops are fine for the bars.',
    'bch.tips.mobile.h4': 'Connectivity & Maps',
    'bch.tips.mobile.p':  'Mobile signal is weak or non-existent in many parts of the cape. Download an offline map before you arrive and grab a paper map at the entrance barrier.',
    'bch.tips.time.h4':   'Best Times to Visit',
    'bch.tips.time.p':    "Early morning and late afternoon are usually cooler. Weekdays can be less crowded than weekends in July and August.",
    'bch.tips.bring.h4':  'What to Bring',
    'bch.tips.bring.l1':  'Plenty of water',
    'bch.tips.bring.l2':  'Snacks from the village',
    'bch.tips.bring.l3':  'Waterproof phone case',
    'bch.tips.bring.l4':  'Snorkel mask',
    'bch.tips.bring.l5':  'Beach umbrella',
    'bch.tips.getting.h4':'Getting There from Vila Sanja',
    'bch.tips.getting.p': 'The entrance to Cape Kamenjak is approximately 5 minutes by car from Vila Sanja. Follow signs for "Cape Kamenjak" from the village. Cycling is possible but requires fitness, the route inside the park has rough terrain.',
    'bch.cta.p':     "For accommodation near Cape Kamenjak, see the booking options.",
    'bch.cta.book':  'Book your stay',
    'bch.back':      'Back to Premantura',
    'bch.cta.btn':   'Contact us to plan your visit',

    /* ATTRACTIONS page */
    'atr.hero':          'Local Attractions',
    'atr.crumb':         'Local Attractions',
    'atr.intro':         "A guide to historical sites, natural areas and events near Premantura and Pula.",
    'atr.cat.roman':     'Roman Pula & Historic Sites',
    'atr.arena.fig':     'Pula Arena, one of the best-preserved Roman amphitheatres in the world.',
    'atr.arena.p':       "A Roman amphitheatre built in the 1st century AD. It hosts the Pula Film Festival and concerts.",
    'atr.arena.loc':     'Pula city centre · ~20 min by car',
    'atr.forum.p':       "A square in the old town of Pula, next to the Temple of Augustus and the Town Hall.",
    'atr.august.p':      'A remarkably intact Roman temple from the 1st century BC dedicated to the goddess Roma and Emperor Augustus. Located on the Forum.',
    'atr.arch.p':        'The Arch of the Sergii ("Golden Gate"), a triumphal arch from 29-27 BC at the entrance to the old town. One of the oldest and best preserved Roman arches in the world.',
    'atr.hercules.p':    'Hercules\' Gate, the oldest Roman monument in Pula, dating from the 1st century BC. A single-arched gate with a carved head of Hercules above the arch.',
    'atr.kastel.p':      'The Venetian Fortress built in the 17th century on the site of the original Roman Capitol, offering panoramic views over Pula and the harbour. Houses the Historical Museum of Istria.',
    'atr.baptistery.p':  'Baptistery of the Holy Trinity, an early Christian rotunda from the 6th century, one of the finest examples of early Byzantine architecture in Istria.',
    'atr.walls.p':       'The Roman and medieval city walls and gates of Pula, encircling the old town. Several towers and gate passages survive and can be walked along.',
    'atr.cat.nature':    'Nature & Outdoors',
    'atr.np.badge':      'Nacionalni park',
    'atr.brijuni.p':     'The Brijuni Islands National Park, an archipelago of 14 islands with Roman ruins, a safari park with exotic animals, pristine beaches and Tito\'s famous summer residence. Reached by ferry from Fažana.',
    'atr.vizula.p':      'A scenic peninsula near Medulin with an archaeological park revealing remains of a Roman villa rustica and early Christian basilica, surrounded by walking paths and sea views.',
    'atr.zlatni.p':      'Golden Cape Forest Park in Rovinj, a beloved coastal forest park with walking and cycling paths through pine and cypress trees, ending at beautiful rocky coves on the Adriatic.',
    'atr.palud.p':       "Palud is an ornithological reserve near Rovinj with wetland habitats and birdwatching opportunities.",
    'atr.sestrice.p':    'The Two Sisters islands, a pair of small uninhabited islands off the coast near Premantura. A popular destination for boat trips, snorkelling and peaceful swimming in clear waters.',
    'atr.cat.hidden':    "Other places",
    'atr.fantazija.p':   "Fantazija Quarry is a geological site near Rovinj with visible limestone layers.",
    'atr.dvigrad.p':     'A remarkably preserved medieval ghost town in central Istria, abandoned in the 17th century. Its towers, walls and church ruins rise from the forest, one of the most atmospheric sites in Istria.',
    'atr.standrija.p':   'A romantic ruined castle on St. Andrew\'s Island, accessible only by boat. The overgrown fortress offers a mystical atmosphere and beautiful views of the surrounding sea and coastline.',
    'atr.cat.events':    'Events & Culture',
    'atr.filmfest.p':    "The Pula Film Festival takes place in the Pula Arena.",
    'atr.pulanight.p':   'Pula Night, a popular summer evening event when the old town streets fill with music, performers, food stalls and culture. A vibrant celebration of the city\'s heritage.',
    'atr.gourmet.p':     "Markets and restaurant events featuring Istrian food, wine and olive oil.",
    'atr.handmade.p':    "A fair featuring local jewellery, ceramics, textiles, food and crafts.",
    'atr.back':          'Back to Premantura',
    'atr.bch.btn':       'Explore the Beaches',

    /* TOWNS page */
    'twn.hero':          'Nearby Towns',
    'twn.intro':         "Towns and villages near Premantura, with distances measured from Vila Sanja.",
    'twn.medulin.desc':  'The nearest resort town with a long sandy beach, a bustling promenade, restaurants and a supermarket. Great for an evening walk or a bigger grocery run.',
    'twn.banjole.desc':  "A coastal village with a small harbour and restaurants.",
    'twn.liznjan.desc':  'A small village with a local feel, surrounded by olive groves and vineyards. Close to several pebble coves and the Ližnjan-Medulin bay coastline.',
    'twn.pula.desc':     'The main city of Istria, home to one of the world\'s best-preserved Roman amphitheatres. Also worth seeing: the Forum, Temple of Augustus, Triumphal Arch and the old town. International airport nearby.',
    'twn.stinjan.desc':  'A coastal suburb northwest of Pula with a popular beach and camping area. Easy access to Pula\'s amenities while staying on the waterfront.',
    'twn.muntic.desc':   'A small inland Istrian village surrounded by farmland and typical Istrian countryside. A glimpse into the slower, rural side of the peninsula.',
    'twn.valbandon.desc':'A seaside settlement near Fažana with a calm bay, campsites and easy access to the Brijuni Islands ferry. Popular with families and sailors.',
    'twn.fazana.desc':   'A charming fishing town and the main departure point for the Brijuni Islands National Park. Lovely harbour promenade, fresh seafood restaurants and a lively local market.',
    'twn.brijuni.desc':  'A national park archipelago of 14 islands just off Fažana, famous for its safari park, Roman ruins and as the former summer residence of Yugoslav leader Tito. Reached by ferry from Fažana.',
    'twn.vodnjan.desc':  'Known for its remarkably preserved mummified saints kept in the Church of St. Blaise, one of Istria\'s most unusual attractions. The old town features Venetian-style architecture and truffle shops.',
    'twn.peroj.desc':    'A tranquil village with an interesting history, settled by Montenegrin families in the 17th century, it retains its own Orthodox church. Close to the Peroj beach and the Brijuni views.',
    'twn.soon.h2':    'More content coming soon',
    'twn.soon.p':     "The guide covers Pula, Rovinj, Poreč, Motovun and other Istrian towns.",
    'twn.back':       'Back to Premantura',
    'twn.bch.btn':    'Explore the Beaches',

    /* SHARED - Map links */
    'map.view':       ' View on map',
    'map.venue':      ' View venue on map',
    'map.area':       ' View area on map',
    'bch.map.cape':   ' View Cape Kamenjak on map',
    'bch.map.mali':   ' View Mali Portić on map',

    /* BOOKING page */
    'bk.hero':         'Book Your Stay',
    'bk.title':        'How would you like to book?',
    'bk.sub':          "Book online or contact the hosts directly.",
    'bk.direct.price': 'Lower price',
    'bk.online.title': 'Book via Booking.com',
    'bk.online.desc':  'Secure, instant online booking. Manage your reservation anytime.',
    'bk.online.l1':    'Instant confirmation',
    'bk.online.l2':    'Secure payment',
    'bk.online.l3':    'Easy cancellation',
    'bk.online.l4':    "Current rates and availability",
    'bk.online.btn':   'Book on Booking.com',
    'bk.direct.title': 'Contact Us Directly',
    'bk.direct.desc':  "Contact the hosts about availability, dates and accommodation requirements.",
    'bk.direct.l1':    'Personal service',
    'bk.direct.l2':    'Flexible arrangements',
    'bk.direct.l3':    'Special requests welcome',
    'bk.direct.l4':    'We speak EN & DE',
    'bk.direct.btn':   'View Contact Page',
  },

  /* ─────────────────────────────────────────────── CROATIAN ── */
  hr: {
    'nav.home':        'Početna',
    'nav.accom':       'Smještaj',
    'nav.duplex':      'Dupleks apartman',
    'nav.apartment':   'Apartman',
    'nav.room':        'Soba',
    'nav.reviews':     'Recenzije',
    'nav.about':       'O nama',
    'nav.rules':       'Pravila',
    'nav.contact':     'Kontakt',
    'nav.booknow':     'Rezerviraj!',
    'nav.guide':       'Vodič kroz Premanturu',

    'idx.hero.title':  'Apartmani i sobe u Premanturi, Istri',
    'idx.hero.desc':   'Udobni apartmani i soba u Premanturi, Istra. Klima uređaji, privatni balkoni, besplatni WiFi i parking, predivna i mirna lokacija. Ugodni i opremljeni smještaji. Samo nekoliko minuta od mora i rta Kamenjak.',
    'idx.hero.cta':    'Rezervirajte odmor',
    'idx.hero.scroll': 'Skrolajte dolje',

    'idx.about.title': "Dobrodošli u Vilu Sanja",
    'idx.about.p1':    'Vila Sanja je obiteljska vila u Premanturi, samo 300 m od centra sela i blizu mora. Nudimo dupleks apartman za 6, apartman za 4 i udobnu sobu za 2, sve s privatnim balkonima, klima uređajem i besplatnim WiFi-jem.',
    'idx.about.p2':    "Objekt ima dvorište, vrt i privatno parkiralište.",
    'idx.about.btn':   'Saznajte više o nama',

    'idx.feat.title':       "Objekt i okolica",
    'idx.feat.sub':         "Smještaj, obližnje plaže i domaćini",
    'idx.card.villa.title': 'Vila',
    'idx.card.villa.desc':  "Apartmani s pristupom vrtu, dvorištu i privatnom parkiralištu.",
    'idx.card.beach.title': 'Obližnji rt Kamenjak',
    'idx.card.beach.desc':  'Samo nekoliko koraka od Jadranskog mora i ulaza u Park prirode rt Kamenjak.',
    'idx.card.rooms.title': 'Udobni moderni smještaji',
    'idx.card.rooms.desc':  'Udobni, klimatizirani prostori za obitelji, parove i solo putnike.',
    'idx.card.rooms.btn':   'Pogledaj sve',
    'idx.card.rev.title':   "Recenzije gostiju",
    'idx.card.rev.desc':    "Pročitajte recenzije gostiju o smještaju.",
    'idx.card.rev.btn':     'Pročitaj recenzije',

    'idx.card.villa.btn':   'Saznaj više',
    'idx.card.beach.btn':   'Istraži rt Kamenjak',

    'idx.card.host.title':  'Upoznajte domaćine',
    'idx.card.host.desc':   'Sanja i Matej dočekuju vas osobno, govore njemački i engleski, i uvijek su tu za vas.',
    'idx.card.host.btn':    'O nama',

    'idx.card.home.title':  "Obiteljski smještaj",
    'idx.card.home.desc':   "Objekt ima sjenovito dvorište i pogled na vrt. Domaćini žive u objektu.",

    'idx.stat.types':   'Vrste smještaja',
    'idx.stat.guests':  "Gosti",
    'idx.stat.dist':    'Od centra sela',
    'idx.stat.rating':  'Ocjena gostiju',

    'idx.rev.title':    'Što kažu naši gosti',
    'idx.rev.sub':      "Recenzije Vile Sanja",
    'idx.rev.btn':      'Pročitaj sve recenzije',

    'idx.info.loc.title':   'Lokacija',
    'idx.info.loc.addr':    'Selo Varoš 70 D, 52100 Premantura, Hrvatska',
    'idx.info.loc.link':    'Pogledaj kartu',
    'idx.info.rules.title': 'Pravila boravka',
    'idx.info.rules.desc':  'Jednostavne smjernice za ugodan boravak svih.',
    'idx.info.rules.link':  'Pročitaj pravila',
    'idx.info.rev.title':   'Recenzije',
    'idx.info.rev.desc':    "Iskustva gostiju o objektu i boravku.",
    'idx.info.rev.link':    'Pogledaj recenzije',
    'idx.info.ct.title':    'Kontakt',
    'idx.info.ct.desc':     "Kontaktni podaci i lokacija.",
    'idx.info.ct.link':     'Kontaktirajte nas',

    'idx.host.title':  'Upoznajte vaše domaćine',
    'idx.host.p1':     "Sanja i Matej vode objekt. Gostima su dostupni dvorište, vrt i parkiralište.",
    'idx.host.langs':  'Osoblje govori: njemački, engleski, hrvatski',

    'abt.hero':        'O nama',
    'abt.host.title':  'Domaćini: Sanja Volner i Matej Abramović',
    'abt.host.intro':  'Mi smo majka i sin koji zajedno vode i brinu o ovom domu.',
    'abt.host.p1':     "Vila Sanja nalazi se blizu centra mjesta, mora i rta Kamenjak. Objekt ima dupleks apartman za 6, apartman za 4 i sobu s kupaonicom i balkonom.",
    'abt.host.p2':     "Objekt je okružen zelenilom. Privatno parkiralište nalazi se u dvorištu.",
    'abt.host.p3':     "Domaćini žive u objektu i mogu odgovoriti na pitanja o smještaju i okolici.",
    'abt.host.langs':  'Osoblje govori: njemački, engleski, hrvatski',
    'abt.chip.green':  'Zeleno i mirno',
    'abt.chip.onsite': 'Uvijek dostupni',
    'abt.chip.wifi':   'Besplatni WiFi',
    'abt.chip.park':   'Privatni parking',
    'abt.chip.pet':    'Ljubimci dobrodošli',
    'abt.chip.ac':     'Klima uređaji',
    'abt.chip.fam':    'Prilagođeno obiteljima',
    'abt.love.title':  "Značajke objekta",
    'abt.love.1':      "Blizina centra mjesta i mora",
    'abt.love.2':      'Privatni balkoni, klima uređaj, besplatni WiFi',
    'abt.love.3':      'Mirno, zeleno okruženje',
    'abt.love.4':      'Besplatni privatni parking u dvorištu',
    'abt.love.5':      'Prilagođeno obiteljima i ljubimcima',
    'abt.love.6':      'Domaćini uvijek dostupni za pomoć',
    'abt.love.langs':  'Govore jezicima',
    'abt.surr.title':  'Okolica smještaja',
    'abt.tbl.nearby':  'U blizini',
    'abt.tbl.rest':    'Restorani i kafići',
    'abt.tbl.beach':   'Obližnje plaže',
    'abt.tbl.attr':    'Popularne znamenitosti',
    'abt.tbl.trans':   'Javni prijevoz',
    'abt.tbl.air':     'Najbliže zračne luke',
    'abt.tbl.note':    'Prikazane su najkraće procijenjene udaljenosti pješice ili vozilom; stvarne udaljenosti mogu se razlikovati.',
    'abt.fac.title':   'Sadržaji Vile Sanja',
    'abt.fac.rating':  "Ocjena gostiju: 4,5/5",
    'abt.fac.pop':     'Najpopularnije:',
    'abt.fac.t1':  "Sadržaji smještaja", 'abt.fac.t2':  'Kupaonica',   'abt.fac.t3':  'Spavaća soba',
    'abt.fac.t4':  'Pogled',                 'abt.fac.t5':  'Dvorište',    'abt.fac.t6':  'Kuhinja',
    'abt.fac.t7':  'Internet',               'abt.fac.t8':  'Parking',     'abt.fac.t9':  'Usluge',
    'abt.fac.t10': 'Mediji i tehnologija',   'abt.fac.t11': 'Kućni ljubimci','abt.fac.t12': 'Općenito',
    'abt.fac.t13': 'Sigurnost',              'abt.fac.t14': 'Govore jezicima',

    'abt.pop.wifi':'✓ Besplatni WiFi', 'abt.pop.fam':'✓ Obiteljske sobe', 'abt.pop.nosmo':'✓ Sobe za nepušače',
    'abt.f1.l1':'Besplatni parking',     'abt.f1.l2':'Privatna kupaonica',    'abt.f1.l3':'Klima uređaj',
    'abt.f1.l4':'Kućni ljubimci',        'abt.f1.l5':'Balkon / terasa',       'abt.f1.l6':'Obiteljske sobe',    'abt.f1.l7':'Flat-screen TV',
    'abt.f2.l1':'Toaletni papir, ručnici','abt.f2.l2':'Kada ili tuš',         'abt.f2.l3':'Privatna kupaonica i WC','abt.f2.l4':'Sušilo za kosu',
    'abt.f3.l1':'Posteljina',            'abt.f3.l2':'Ormar ili garderobni ormar',
    'abt.f4.l1':'Pogled na unutarnje dvorište','abt.f4.l2':'Pogled na grad',  'abt.f4.l3':'Pogled na vrt',
    'abt.f5.l1':'Vanjski kamin',         'abt.f5.l2':'Vanjska blagovaonica',  'abt.f5.l3':'Vanjski namještaj',
    'abt.f5.l4':'Sunčana terasa',        'abt.f5.l5':'Balkon, terasa, vrt',
    'abt.f6.l1':'Blagovaoničke stolice', 'abt.f6.l2':'Kuhinjski pribor',      'abt.f6.l3':'Kuhalo za vodu',     'abt.f6.l4':'Hladnjak',
    'abt.f7.l1':'Besplatni WiFi u svim jedinicama',
    'abt.f8.l1':'Besplatni privatni parking na licu mjesta',
    'abt.f9.l1':'Privatna prijava/odjava','abt.f9.l2':'Brza prijava/odjava',
    'abt.f10.l1':'Flat-screen TV',       'abt.f10.l2':'Kabelski kanali',
    'abt.f11.l1':'Kućni ljubimci dobrodošli (može se naplatiti)',
    'abt.f12.l1':'Klima uređaj',         'abt.f12.l2':'Pločasti pod',         'abt.f12.l3':'Grijanje',
    'abt.f12.l4':'Privatni ulaz',        'abt.f12.l5':'Sobe za nepušače',     'abt.f12.l6':'Pegla',
    'abt.f13.l1':'Aparati za gašenje požara','abt.f13.l2':'Pristup ključem',
    'abt.f14.l1':'Njemački',             'abt.f14.l2':'Engleski',

    'acc.hero':       'Smještaj',
    'acc.title':      "Vrste smještaja",
    'acc.sub':        'Svi smještaji dolaze s klima uređajem, TV-om, WiFi-jem, privatnom kupaonicom i balkonom. Apartmani uključuju punu kuhinju.',
    'acc.duplex.cap': '4 + 2 osobe | Dvije etaže',
    'acc.duplex.desc':"Apartman na dvije etaže s kuhinjom, dva balkona i prostorom za do 6 gostiju.",
    'acc.apt.cap':    '2 + 2 osobe',
    'acc.apt.desc':   "Apartman za do 4 gosta s kuhinjom, privatnom kupaonicom i balkonom.",
    'acc.room.cap':   '2 osobe',
    'acc.room.desc':  'Ugodna, svježe renovirana soba s privatnom kupaonicom i balkonom.',
    'acc.btn':        'Pogledaj detalje',
    'acc.incl.title':  'Uključeno u svim jedinicama',
    'acc.incl.sub':    "Sadržaji dostupni u svakoj jedinici",
    'accom.chip.ac':   'Klimatizacija',
    'accom.chip.wifi': 'Besplatni WiFi',
    'accom.chip.tv':   'Pločasti TV',
    'accom.chip.bath': 'Privatna kupaonica',
    'accom.chip.balc': 'Privatni balkon',
    'accom.chip.park': 'Besplatno parkiranje',
    'accom.chip.pet':  'Kućni ljubimci dopušteni',
    'accom.chip.heat': 'Grijanje',

    'dpl.hero':   'Dupleks apartman',
    'dpl.h2':     'Prostrani dvoetažni apartman',
    'dpl.desc': 'Ovaj klimatizirani dupleks apartman od 73 m² s privatnim ulazom uključuje 2 zasebne spavaće sobe, dnevni boravak i 2 kupaonice s tušem i sušilom za kosu. Potpuno opremljena kuhinja ima ploče za kuhanje, pećnicu, hladnjak, kuhalo za vodu, aparat za kavu/čaj i kuhinjski pribor. Terasa s pogledom na more, TV ravnog ekrana s kabelskim i satelitskim programima te besplatni Wi-Fi upotpunjuju prostor. Apartman prima do 6 osoba.',
    'dpl.gal':    'Galerija',
    'dpl.btn':    'Rezerviraj ovaj apartman',
    'dpl.l1': 'Do 4 + 2 osobe',               'dpl.l2': 'Dvije etaže, prostran raspored',
    'dpl.l3': 'Potpuna kuhinja s blagovaonicom','dpl.l4': 'Dva privatna balkona',
    'dpl.l5': 'Klima uređaj i grijanje',       'dpl.l6': 'Privatna kupaonica s fenomom',
    'dpl.l7': 'TV ravnog ekrana, WiFi',          'dpl.l8': 'Ormar, posteljina je osigurana',
    'dpl.l9': 'Besplatni privatni parking',    'dpl.l10': 'Kućni ljubimci dobrodošli (može se naplatiti)',

    /* DUPLEX - Detailed section */
    'dpl.dtl.h2':      'Detalji apartmana',
    'dpl.dtl.desc':    'Ovaj klimatizirani dupleks apartman od 73 m² s privatnim ulazom uključuje 2 zasebne spavaće sobe, dnevni boravak i 2 kupaonice s tušem i sušilom za kosu. Potpuno opremljena kuhinja ima ploče za kuhanje, pećnicu, hladnjak, kuhalo za vodu, aparat za kavu/čaj i kuhinjski pribor. Terasa s pogledom na more, TV ravnog ekrana s kabelskim i satelitskim programima te besplatni Wi-Fi upotpunjuju prostor. Apartman prima do 6 osoba.',
    'dpl.dtl.sleep':   'Raspored spavanja',
    'dpl.dtl.room1':   'Spavaća soba 1',   'dpl.dtl.bed1': '1 veliki bračni krevet',
    'dpl.dtl.room2':   'Spavaća soba 2',   'dpl.dtl.bed2': '2 kreveta za 1 osobu',
    'dpl.dtl.room3':   'Dnevni boravak',   'dpl.dtl.bed3': '1 kauč na rasklapanje',
    'dpl.dtl.kitch.h': 'Kuhinja',
    'dpl.dtl.k1': 'Hladnjak',              'dpl.dtl.k2': 'Ploče za kuhanje i pećnica',
    'dpl.dtl.k3': 'Kuhalo za vodu i aparat za kavu', 'dpl.dtl.k4': 'Kuhinjski pribor',
    'dpl.dtl.k5': 'Kuhinjski stol i blagovaonica',   'dpl.dtl.k6': 'Sredstva za čišćenje',
    'dpl.dtl.bath.h':  'Kupaonice (×2)',
    'dpl.dtl.b1': 'Tuš kabina',            'dpl.dtl.b2': 'Sušilo za kosu',
    'dpl.dtl.b3': 'Ručnici',               'dpl.dtl.b4': 'Toaletni papir',
    'dpl.dtl.b5': 'Dodatni WC',
    'dpl.dtl.view.h':  'Pogled',
    'dpl.dtl.v1': 'Pogled na more',        'dpl.dtl.v2': 'Pogled na vrt',
    'dpl.dtl.v3': 'Pogled na grad',        'dpl.dtl.v4': 'Pogled na znamenitost',
    'dpl.dtl.v5': 'Pogled na unutarnje dvorište',
    'dpl.dtl.amen.h':  'Sadržaji',
    'dpl.dtl.a1':  'Balkon i terasa',                       'dpl.dtl.a2':  'Klima-uređaj i grijanje',
    'dpl.dtl.a3':  'TV ravnog ekrana (kabelski i satelitski)','dpl.dtl.a4':  'Privatni ulaz',
    'dpl.dtl.a5':  'Glačalo i stol za glačanje',           'dpl.dtl.a6':  'Aparat za kavu/čaj',
    'dpl.dtl.a7':  'Radio',                                'dpl.dtl.a8':  'Vanjski namještaj i blagovaonica',
    'dpl.dtl.a9':  'Popločani dio dvorišta',               'dpl.dtl.a10': 'Ormar',
    'dpl.dtl.a11': 'Kauč na rasklapanje',                  'dpl.dtl.a12': 'Sušilo i stalak za odjeću',
    'dpl.dtl.a13': 'Prostor za sjedenje i blagovaonica',   'dpl.dtl.a14': 'Zasebna zgrada - gornji kat (stepenicama)',
    'dpl.dtl.a15': 'Sredstvo za dezinfekciju ruku',

    'apt.hero':   'Jednosobni apartman',
    'apt.h2':     "Apartman za do 4 gosta",
    'apt.desc': 'Ovaj klimatizirani apartman od 35 m² s privatnim ulazom uključuje zasebnu spavaću sobu, dnevni boravak i kupaonicu s tušem i sušilom za kosu. Potpuno opremljena kuhinja ima ploče za kuhanje, pećnicu, hladnjak, kuhalo za vodu i kuhinjski pribor. Terasa s pogledom na more i vrt, TV ravnog ekrana s kabelskim i satelitskim programima te besplatni Wi-Fi upotpunjuju prostor.',
    'apt.gal':    'Galerija',
    'apt.btn':    'Rezerviraj ovaj apartman',
    'apt.l1': 'Do 2 + 2 osobe',                'apt.l2': 'Potpuna kuhinja s blagovaonicom',
    'apt.l3': 'Privatni balkon',               'apt.l4': 'Klima uređaj i grijanje',
    'apt.l5': 'Privatna kupaonica s fenomom',  'apt.l6': 'Flat-screen TV, besplatni WiFi',
    'apt.l7': 'Hladnjak, kuhalo, kuhinjski pribor','apt.l8': 'Ormar, posteljina je osigurana',
    'apt.l9': 'Besplatni privatni parking',    'apt.l10': 'Kućni ljubimci dobrodošli (može se naplatiti)',

    /* ONE-BEDROOM - Detailed section */
    'apt.dtl.h2':      'Detalji apartmana',
    'apt.dtl.desc':    'Ovaj klimatizirani apartman od 35 m² s privatnim ulazom uključuje zasebnu spavaću sobu, dnevni boravak i kupaonicu s tušem i sušilom za kosu. Potpuno opremljena kuhinja ima ploče za kuhanje, pećnicu, hladnjak, kuhalo za vodu i kuhinjski pribor. Terasa s pogledom na more i vrt, TV ravnog ekrana s kabelskim i satelitskim programima te besplatni Wi-Fi upotpunjuju prostor.',
    'apt.dtl.sleep':   'Raspored spavanja',
    'apt.dtl.room1':   'Spavaća soba',    'apt.dtl.bed1': '1 veliki bračni krevet',
    'apt.dtl.room2':   'Dnevni boravak',  'apt.dtl.bed2': '1 kauč na rasklapanje',
    'apt.dtl.kitch.h': 'Kuhinja',
    'apt.dtl.k1': 'Hladnjak',                      'apt.dtl.k2': 'Ploče za kuhanje i pećnica',
    'apt.dtl.k3': 'Kuhalo za vodu',                'apt.dtl.k4': 'Kuhinjski pribor',
    'apt.dtl.k5': 'Kuhinjski stol',                'apt.dtl.k6': 'Sredstva za čišćenje',
    'apt.dtl.bath.h':  'Kupaonica',
    'apt.dtl.b1': 'Tuš kabina',                    'apt.dtl.b2': 'Sušilo za kosu',
    'apt.dtl.b3': 'Ručnici',                        'apt.dtl.b4': 'Toaletni papir',
    'apt.dtl.view.h':  'Pogled',
    'apt.dtl.v1': 'Pogled na more',                'apt.dtl.v2': 'Pogled na vrt',
    'apt.dtl.v3': 'Pogled na grad',                'apt.dtl.v4': 'Pogled na znamenitost',
    'apt.dtl.v5': 'Pogled na unutarnje dvorište',
    'apt.dtl.amen.h':  'Sadržaji',
    'apt.dtl.a1':  'Balkon i terasa',                       'apt.dtl.a2':  'Klima-uređaj i grijanje',
    'apt.dtl.a3':  'TV ravnog ekrana (kabelski i satelitski)','apt.dtl.a4':  'Privatni ulaz',
    'apt.dtl.a5':  'Glačalo i stol za glačanje',           'apt.dtl.a6':  'Vanjski namještaj i blagovaonica',
    'apt.dtl.a7':  'Popločani dio dvorišta',               'apt.dtl.a8':  'Ormar',
    'apt.dtl.a9':  'Kauč na rasklapanje',                  'apt.dtl.a10': 'Sušilo za rublje',
    'apt.dtl.a11': 'Prostor za sjedenje',                  'apt.dtl.a12': 'Zasebna zgrada',
    'apt.dtl.a13': 'Gornji kat - isključivo stepenicama',  'apt.dtl.a14': 'Pušenje dozvoljeno',

    'rm.hero':   'Dvokrevetna soba s balkonom',
    'rm.h2':     "Soba za 2 gosta",
    'rm.desc': 'Ova klimatizirana dvokrevetna soba od 15 m² ima privatnu kupaonicu s tušem i sušilom za kosu te terasu s pogledom na vrt. U sobi se nalazi TV ravnog ekrana s kabelskim programima, privatni ulaz, hladnjak, kuhalo za vodu, kuhinjski pribor i besplatni Wi-Fi.',
    'rm.gal':    'Galerija',
    'rm.btn':    'Rezerviraj ovu sobu',
    'rm.l1': '15 m², soba za 2 osobe',         'rm.l2': 'Privatni balkon',
    'rm.l3': 'Privatna kupaonica s tušem',     'rm.l4': 'Sušilo za kosu i ručnici',
    'rm.l5': 'Klima uređaj i grijanje',        'rm.l6': 'Flat-screen TV, besplatni WiFi',
    'rm.l7': 'Hladnjak i električno kuhalo',   'rm.l8': 'Ormar, posteljina je osigurana',
    'rm.l9': 'Privatni ulaz',                  'rm.l10': 'Besplatni parking',

    /* ROOM - Detailed section */
    'rm.dtl.h2':      'Detalji sobe',
    'rm.dtl.desc':    'Ova klimatizirana dvokrevetna soba od 15 m² ima privatnu kupaonicu s tušem i sušilom za kosu te terasu s pogledom na vrt. U sobi se nalazi TV ravnog ekrana s kabelskim programima, privatni ulaz, hladnjak, kuhalo za vodu, kuhinjski pribor i besplatni Wi-Fi.',
    'rm.dtl.sleep':   'Raspored spavanja',
    'rm.dtl.room1':   'Dvokrevetna soba',  'rm.dtl.bed1': '1 veliki bračni krevet',
    'rm.dtl.bath.h':  'Kupaonica',
    'rm.dtl.b1': 'Tuš kabina',             'rm.dtl.b2': 'Sušilo za kosu',
    'rm.dtl.b3': 'Ručnici',                'rm.dtl.b4': 'Toaletni papir',
    'rm.dtl.view.h':  'Pogled',
    'rm.dtl.v1': 'Pogled na vrt',          'rm.dtl.v2': 'Pogled na grad',
    'rm.dtl.v3': 'Pogled na znamenitost',  'rm.dtl.v4': 'Pogled na unutarnje dvorište',
    'rm.dtl.amen.h':  'Sadržaji',
    'rm.dtl.a1':  'Balkon i terasa',                       'rm.dtl.a2':  'Klima-uređaj i grijanje',
    'rm.dtl.a3':  'TV ravnog ekrana (kabelski)',           'rm.dtl.a4':  'Privatni ulaz',
    'rm.dtl.a5':  'Glačalo',                              'rm.dtl.a6':  'Vanjski namještaj i blagovaonica',
    'rm.dtl.a7':  'Popločani dio dvorišta',               'rm.dtl.a8':  'Ormar',
    'rm.dtl.a9':  'Hladnjak',                             'rm.dtl.a10': 'Kuhalo za vodu i pribor',
    'rm.dtl.a11': 'Sušilo i stalak za odjeću',            'rm.dtl.a12': 'Prostor za sjedenje',
    'rm.dtl.a13': 'Popločani/mramorni pod',               'rm.dtl.a14': 'Posteljina osigurana',
    'rm.dtl.a15': 'Utičnica pokraj kreveta',              'rm.dtl.a16': 'Zasebna zgrada - gornji kat (stepenicama)',
    'rm.dtl.a17': 'Sredstvo za dezinfekciju ruku',

    'rev.hero':       'Recenzije gostiju',
    'rev.stat1':      "Gosti",
    'rev.stat2':      'Ukupna ocjena',
    'rev.stat3':      'Ocjena lokacije',
    'rev.stat4':      'Čistoća',
    'rev.title':      'Što kažu naši gosti',
    'rev.sub':        "Recenzije gostiju o smještaju",
    'rev.cta.title':  "Rezervacije",
    'rev.cta.sub':    "Provjerite dostupnost ili kontaktirajte domaćine.",
    'rev.cta.btn':    'Rezerviraj boravak',

    'ct.hero':        'Kontakt',
    'ct.title':       'Stupite u kontakt',
    'ct.sub':         "Kontaktirajte domaćine za dostupnost i informacije o smještaju.",
    'ct.block1':      'Vila Sanja',
    'ct.owners':      'Vlasnici:',
    'ct.block2':      'Lokacija',
    'ct.block3':      "Informacije o smještaju",
    'ct.why1':        "Obiteljski smještaj s domaćinima u objektu",
    'ct.why2':        'Mirna lokacija, blizu plaža i Parka prirode rt Kamenjak',
    'ct.why3':        'Besplatni privatni parking i WiFi',
    'ct.why4':        'Terasa i vanjski prostor za opuštanje',
    'ct.why5':        "Apartmani za do 6 ili 4 gosta i soba za 2",
    'ct.why6':        'Domaćini govore njemački i engleski',
    'ct.why.p':       "Kontaktni podaci navedeni su iznad.",
    'ct.book.btn':    'Rezervirajte boravak',

    'rl.hero':        'Pravila boravka',
    'rl.title':       'Kućni red i informacije',
    'rl.checkin.h':   'Prijava i odjava',
    'rl.checkin.p1':  'Prijava:',
    'rl.checkin.p2':  'Odjava:',
    'rl.checkin.note1':'Obvezna je inspekcija pri odjavi s upraviteljem objekta. Dogovorite vrijeme odjave unaprijed.',
    'rl.checkin.note2':'Gosti moraju predočiti važeću osobnu iskaznicu pri prijavi. Obavijestite Vilu Sanja o očekivanom vremenu dolaska unaprijed.',
    'rl.children.h':  'Djeca i ležajevi',
    'rl.children.p1': 'Dobrodošla su djeca svih dobi.',
    'rl.children.p2': 'Za prikaz točnih cijena i podataka o popunjenosti, navedite broj i dob djece u grupi.',
    'rl.children.h4': 'Dječji krevetić i extra ležaj',
    'rl.children.l1': 'Djeca 0-5 god: dječji krevetić na zahtjev (besplatno)',
    'rl.children.l2': 'Nema dostupnih extra ležajeva',
    'rl.children.l3': 'Dječji krevetići podliježu dostupnosti',
    'rl.age.h':       'Dobno ograničenje',
    'rl.age.p':       'Minimalna dob za prijavu je 18 godina.',
    'rl.pets.h':      'Kućni ljubimci',
    'rl.pets.p':      'Kućni ljubimci su dobrodošli. Naplaćuju se dodatne naknade, kontaktirajte nas unaprijed.',
    'rl.pay.h':       'Informacije o plaćanju',
    'rl.pay.p':       'Plaćanje se dogovara izravno s domaćinima. Imajte gotovinu pri ruci za eventualne dodatne troškove po dolasku.',
    'rl.quiet.h':     'Noćni mir i zabave',
    'rl.quiet.p1':    'Noćni mir:',
    'rl.quiet.p2':    'Zabave i eventi nisu dopušteni.',
    'rl.safety.h':    'Zdravlje i sigurnost',
    'rl.safety.l1':   'Pojačano čišćenje i mjere sigurnosti su na snazi',
    'rl.safety.l2':   'Primjenjuju se mjere fizičkog distanciranja',
    'rl.safety.l3':   'Osigurajte da vaša rezervacija bude u skladu s lokalnim smjernicama',
    'rl.safety.l4':   'Ovaj objekt ne može se koristiti u svrhu karantene',
    'rl.faq.title':   'Često postavljana pitanja',
    'rl.faq.q1':      'Koje vrste smještaja su dostupne u Vili Sanja?',
    'rl.faq.a1':      'Vila Sanja nudi tri opcije: Dupleks apartman (do 4+2), Jednosobni apartman (do 2+2), Dvokrevetna soba s balkonom (2 osobe).',
    'rl.faq.q2':      'Koliko je Vila Sanja udaljena od centra Premanture?',
    'rl.faq.a2':      'Vila Sanja je udaljena oko 200-300 metara od centra sela Premantura.',
    'rl.faq.q3':      'Koliko je udaljena najbliža plaža?',
    'rl.faq.a3':      'Najbliža plaža je oko 600-900 metara od Vile Sanja. Ulaz u Park prirode rt Kamenjak je također u blizini.',
    'rl.faq.q4':      'Kakve su cijene u Vili Sanja?',
    'rl.faq.a4':      'Cijene ovise o datumima boravka, vrsti smještaja i broju osoba. Kontaktirajte nas da provjerite dostupnost i cijene.',
    'rl.faq.q5':      'Je li dostupan parking?',
    'rl.faq.a5':      'Da, besplatni privatni parking dostupan je na licu mjesta u dvorištu vile.',

    /* NAV - Near Us */
    'nav.nearus':   'U blizini',
    'nav.beaches':  'Rt Kamenjak',
    'nav.attr':     'Lokalne atrakcije',
    'nav.towns':    'Obližnji gradovi',

    /* PREMANTURA hub page */
    'prem.hero':               'Premantura i okolica',
    'prem.intro.p1':           "Premantura je obalno naselje na južnom vrhu Istre, uz rt Kamenjak.",
    'prem.intro.p2':           "Informacije o plažama, znamenitostima i obližnjim gradovima:",
    'prem.card.beach.title':   'Plaže na rtu Kamenjak',
    'prem.card.beach.desc':    "Uvale, stjenovite plaže, vodeni sportovi i barovi na rtu Kamenjak.",
    'prem.card.beach.btn':     'Istraži plaže',
    'prem.card.attr.title':    'Lokalne atrakcije',
    'prem.card.attr.desc':     'Antički ostatci, srednjovjekovne utvrde, staze dinosaura, aqua parkovi i još mnogo toga, Premantura i rivijera Pule nude bezbroj zanimljivosti.',
    'prem.card.attr.btn':      'Pogledaj atrakcije',
    'prem.card.towns.title':   'Obližnji gradovi',
    'prem.card.towns.desc':    "Informacije o Puli, Rovinju, Motovunu i drugim istarskim gradovima.",
    'prem.card.towns.btn':     'Otkrij gradove',
    'prem.stat1':              'Skrivenih uvala',
    'prem.stat2':              'Duljina rta Kamenjak',
    'prem.stat3':              'Od pulske zračne luke',
    'prem.stat4':              'Vrsta orhideja u parku',
    'prem.about.title':        'O selu',
    'prem.about.p1':           "Premantura je obalno naselje na južnom vrhu Istre, uz rt Kamenjak. U mjestu su trgovine, restorani i kafići.",
    'prem.about.p2':           "Do rta Kamenjak iz mjesta se može doći automobilom, biciklom ili pješice.",
    'prem.about.p3':           "Vila Sanja udaljena je 300 m od centra mjesta.",
    'prem.about.stay':         'Pogledajte ponudu smještaja u Vili Sanja.',
    'prem.chk1':               'Supermarket, pekara i ljekarna u selu',
    'prem.chk2':               'Restorani i kafići uz obalu mora',
    'prem.chk3':               'Centar Pule ~20 min automobilom',
    'prem.chk4':               'Ulaz u rt Kamenjak ~5 min automobilom',
    'prem.chk5':               'Rovinj ~45 min, Poreč ~1 sat automobilom',
    'prem.chk6':               "Smještaj za obitelji",

    /* BEACHES page */
    'bch.hero':      'Rt Kamenjak',
    'bch.crumb':     'Rt Kamenjak',
    'bch.intro.h2':  "Rt Kamenjak",
    'bch.intro.p':   "Rt Kamenjak zaštićeno je područje na južnom vrhu Istre, oko 5 minuta vožnje od Vile Sanja. Na rtu su stjenovite i šljunčane uvale, litice, pješačke staze i barovi na plaži.",
    'bch.intro.fig': 'Pogled iz zraka na tirkizne uvale rta Kamenjak koje se protežu u Jadransko more.',
    'bch.badge.rocky': 'Stjenovite uvale (30+)',
    'bch.badge.cliff': 'Skakanje s litica',
    'bch.badge.sandy': 'Pješčana: Mali Portić',
    'bch.badge.bars':  '8+ beach barova',
    'bch.badge.park':  'Zaštićeni park prirode',
    'bch.entry.h3':  'Ulaz i parkiranje',
    'bch.entry.p':   'Pješaci i biciklisti ulaze besplatno. Vozila trebaju plaćenu dnevnu propusnicu, preuzmite je na ulaznoj rampi (trenutne sezonske cijene provjerite na kamenjak.hr). Cesta unutar parka počinje kao asfalt, a potom prelazi u makadamski put; ograničenje brzine je 20 km/h. Parkirišta su označena u blizini svake plaže, a velika parkirna površina nalazi se kraj Safari Bara.',
    'bch.entry.l1':  'Preuzmite kartu na ulazu, prikazuje svaku uvalu, bar i sadržaj',
    'bch.entry.l2':  'Internetski signal unutar parka je nepouzdan, preuzmite offline kartu unaprijed',
    'bch.entry.l3':  'Rampa se otvara rano ujutro; dolazak prije 10 sati u ljetnoj sezoni znači daleko manje gužve',
    'bch.what.h2':   'Kakve plaže možete očekivati',
    'bch.rocky.fig': 'Tipična stjenovita karska uvala na Kamenjaku, bistra voda, bijeli šljunak i potpuna osama.',
    'bch.rocky.h3':  'Stjenovite i šljunčane uvale',
    'bch.rocky.p1':  'Većina kamenjačkih plaža je stjenovita s manjim odjeljcima bijelog šljunka, tipična istarska karska obala. Voda je iznimno bistra i duboka odmah uz obalu, s vidljivošću od nekoliko metara u mirnim danima.',
    'bch.rocky.tip': 'Papuče za more toplo se preporučuju za udoban ulaz i izlaz na stjenovitim uvalama.',
    'bch.sand.fig':  'Mali Portić, jedina pješčana plaža na rtu Kamenjak, u sjeni i prikladna za obitelji.',
    'bch.sand.h3':   'Mali Portić - pješčana plaža',
    'bch.sand.p1':   'Jedina prava pješčana plaža na rtu. Malena je i prirodno zasjenjeno, s beach barom odmah uz nju. Popularna kod obitelji s malom djecom, dođite rano kako biste osigurali mjesto u glavnoj sezoni.',
    'bch.sand.tip':  'Jedno od rijetkih mjesta na Kamenjaku gdje vam papuče za more nisu potrebne.',
    'bch.cliff.fig': 'Skakanje s litica na jednom od brojnih kamenjačkih skočišta, visine variraju od laganih do ozbiljnih.',
    'bch.cliff.h3':  'Mjesta za skakanje s litica',
    'bch.cliff.p1':  "Na rtu se nalaze litice različitih visina s kojih se skače u more.",
    'bch.cliff.tip': 'Uvijek provjerite dubinu vode ispod sebe prije skoka. Nikada ne ronite glavom naprijed s litica.',
    'bch.fam.fig':   "Šljunčana uvala u blizini Safari Bara.",
    'bch.fam.h3':    'Mjesta prikladna za obitelji',
    'bch.fam.p1':    'Nekoliko šljunčanih uvala nudi postepen ulaz prikladan za djecu. Potražite plaže u blizini Safari Bara i Malog Portića. Plitka, mirna voda na zapadnoj strani rta općenito je mirnija od izloženih istočnih stijena.',
    'bch.fam.tip':   'Preuzmite kartu na ulazu, označava najmirnija mjesta ikonama za obitelji.',
    'bch.high.h2':   "Lokacije na rtu",
    'bch.safari.fig': "Vanjski prostor Safari Bara.",
    'bch.safari.p1': "Safari Bar nalazi se uz more, okružen vegetacijom. Ima drvene stolove i pogled na Jadran.",
    'bch.safari.l1': 'Naručite cheesecake na vrijeme, brzo se rasprodaje',
    'bch.safari.l2': 'Velika ljuljačka na konopima idealna za fotografije',
    'bch.safari.l3': 'Prilagođeno psima, s pojilicama na licu mjesta',
    'bch.safari.l4': 'Veliko parkirište u blizini, najlakše dostupno automobilom',
    'bch.safari.l5': "Pogled na more pri zalasku sunca",
    'bch.swing.fig': 'Kultna ljuljačka na konopima u Safari Baru, omiljeno foto-mjesto posjetitelja.',
    'bch.cave.h3':   "Stjenovite uvale",
    'bch.cave.p1':   "Rt ima vapnenačke litice i stjenovite uvale. Pristup nekim uvalama zahtijeva hodanje po neravnom kamenju.",
    'bch.cave.tip':  "Ponesite vodu i hranu; udaljene uvale nemaju sadržaje.",
    'bch.cave.fig':  'Kristalno bistro tirkizno more smješteno između bijelih vapnenačkih stijena na rtu Kamenjak.',
    'bch.dino.fig':  'Fosilizirani otisci stopala dinosaura sačuvani izravno u obalnoj stijeni na rtu Kamenjak.',
    'bch.dino.h3':   'Staza otisaka dinosaura',
    'bch.dino.p1':   'Šetnička staza duga 15-20 minuta kroz pošumljeni teren vodi do fosiliziranih otisaka stopala dinosaura sačuvanih izravno u obalnoj stijeni. Edukativne ploče uz rutu objašnjavaju pretpovijesni život u Istri.',
    'bch.dino.tip':  'Put je neravnan i nije prikladan za kolica. Obujte prave cipele, japanke neće poslužiti.',
    'bch.act.h2':    'Aktivnosti na rtu',
    'bch.act.swim.h4':   'Kupanje i ronjenje s maskom',
    'bch.act.swim.p':    'Voda oko Kamenjaka spada među najbistrije na Jadranu. Vidljivost od nekoliko metara sasvim je uobičajena. Ponesite ronilačku masku, stjenovito morsko dno dom je ježincima, ribama i povremenom hobotnicom.',
    'bch.act.kayak.h4':  'Najam kajaka i SUP-a',
    'bch.act.kayak.p':   "Na rtu se mogu unajmiti kajaci i SUP daske. Nekim se uvalama može pristupiti s mora.",
    'bch.act.kayak.fig': "Vožnja kajakom uz obalu rta Kamenjak.",
    'bch.act.cycle.h4':  'Biciklizam',
    'bch.act.cycle.p':   'Ulaz biciklima u park je besplatan. Teren je mjestimično zahtjevan, makadamski putovi i neka brežuljkasta dionica, pa je idealan hibridni ili brdski bicikl. Krenite rano ujutro kako biste izbjegli podnevnu vrućinu. Potrebna je dobra kondicija.',
    'bch.act.aqua.h4':   'Aqua park',
    'bch.act.aqua.p':    'Na rtu se sezonski postavlja napuhavajući vodeni park, odlična zabava za djecu i tinejdžere. Na ulazu u park provjerite raspored i lokaciju za tekuću sezonu.',
    'bch.act.sunset.fig':"Zalazak sunca na rtu Kamenjak.",
    'bch.nat.h2':    'Priroda i biljni i životinjski svijet',
    'bch.nat.intro': 'Rt Kamenjak zaštićeni je park prirode ne samo zbog obale, već i zbog izvanredne bioraznolikosti. Molimo vas da se držite označenih staza i ne berete biljke.',
    'bch.nat.fig':   'Divlje orhideje u cvatu na rtu Kamenjak, dvije od 30+ vrsta ovdje su endemske i ne nalaze se nigdje drugdje na Zemlji.',
    'bch.nat.flora.h3': 'Izvanredna flora i fauna',
    'bch.nat.l1':    '30+ vrsta orhideja, uključujući dvije endemske za ovaj rt. Proljeće je najboljenovrijeme za promatranje cvijeta.',
    'bch.nat.l2':    '~50 vrsta leptira, jedno od najbogatijih staništa leptira u Istri. Tražite ih na sunčanim proplancima između borova.',
    'bch.nat.l3':    'Jaja morskih pasa (tobolci sirene), kožnate crne vrećice koje se ponekad isperu na obalu, znak zdravog morskog života u blizini.',
    'bch.nat.l4':    'Morske ptice i crvene vjeverice, razne morske ptice gnijezde se duž stijena; vjeverice se povremeno zamijete u borovim šumama.',
    'bch.nat.note':  'Sve biljke na rtu zakonski su zaštićene, molimo ostavite sve kako ste pronašli.',
    'bch.tips.h2':   'Praktični savjeti za vaš posjet',
    'bch.tips.banner':    'Opskrbite se u Premanturi prije ulaska. U selu postoje supermarket i pekara. Hrana i piće unutar parka dostupni su u barovima, ali izbor je ograničen, a cijene su više, posebno u vršnim satima.',
    'bch.tips.sun.h4':    'Zaštita od sunca',
    'bch.tips.sun.p':     'Većina uvala ima malo sjene ili je uopće nema. Ponesite kremu visokog zaštitnog faktora, šešir i suncobran. Izbjegavajte boravak na plaži između 12:00 i 15:00 u srpnju i kolovozu.',
    'bch.tips.shoes.h4':  'Obuća',
    'bch.tips.shoes.p':   'Papuče za more za ulaz na stjenovite plaže, te prave cipele za planinarenje ako planirate Stazu dinosaura ili istraživanje unutarnjih putova. Japanke su dovoljne za barove.',
    'bch.tips.mobile.h4': 'Veza i karte',
    'bch.tips.mobile.p':  'Mobilni signal je slab ili ne postoji u velikom dijelu rta. Preuzmite offline kartu prije dolaska i uzmite papirnatu kartu na ulaznoj rampi.',
    'bch.tips.time.h4':   'Kada je najljepše doći',
    'bch.tips.time.p':    "Rano jutro i kasno poslijepodne obično su hladniji. Radnim danom može biti manje posjetitelja nego vikendom u srpnju i kolovozu.",
    'bch.tips.bring.h4':  'Što ponijeti',
    'bch.tips.bring.l1':  'Dovoljno vode',
    'bch.tips.bring.l2':  'Grickalice iz sela',
    'bch.tips.bring.l3':  'Vodootpornu navlaku za mobitel',
    'bch.tips.bring.l4':  'Ronilačku masku',
    'bch.tips.bring.l5':  'Suncobran',
    'bch.tips.getting.h4':'Kako doći iz Vile Sanja',
    'bch.tips.getting.p': 'Ulaz na rt Kamenjak udaljen je otprilike 5 minuta vožnje od Vile Sanja. Slijedite znakove za "Rt Kamenjak" iz sela. Moguće je doći i biciklom, ali potrebna je dobra kondicija, ruta unutar parka ima neravni teren.',
    'bch.cta.p':     "Za smještaj blizu rta Kamenjak pogledajte mogućnosti rezervacije.",
    'bch.cta.book':  'Rezervirajte boravak',
    'bch.back':      'Natrag na početnu',
    'bch.cta.btn':   'Kontaktirajte nas za planiranje posjeta',

    /* ATTRACTIONS page */
    'atr.hero':          'Lokalne atrakcije',
    'atr.crumb':         'Lokalne atrakcije',
    'atr.intro':         "Pregled povijesnih znamenitosti, prirodnih područja i događanja u okolici Premanture i Pule.",
    'atr.cat.roman':     'Rimska Pula i povijesne znamenitosti',
    'atr.arena.fig':     'Pulska arena, jedan od najočuvanijih rimskih amfiteatara na svijetu.',
    'atr.arena.p':       "Rimski amfiteatar izgrađen u 1. stoljeću. U njemu se održavaju Pulski filmski festival i koncerti.",
    'atr.arena.loc':     'Centar Pule je udaljen ~20 min automobilom',
    'atr.forum.p':       "Trg u staroj jezgri Pule, uz Augustov hram i Gradsku palaču.",
    'atr.august.p':      'Izvanredno očuvani rimski hram iz 1. stoljeća pr. Kr. posvećen božici Romi i caru Augustu. Nalazi se na Forumu.',
    'atr.arch.p':        'Slavoluk Sergijevaca ("Zlatna vrata"), trijumfalni luk iz 29.-27. pr. Kr. na ulazu u stari grad. Jedan od najstarijih i najočuvanijih rimskih slavoluka na svijetu.',
    'atr.hercules.p':    'Herkulova vrata, najstariji rimski spomenik u Puli iz 1. stoljeća pr. Kr. Jednolučna vrata s uklesanom glavom Herkula iznad luka.',
    'atr.kastel.p':      'Mletačka utvrda izgrađena u 17. stoljeću na mjestu starog rimskog Kapitola, s panoramskim pogledom na Pulu i luku. Smještaj Povijesnog muzeja Istre.',
    'atr.baptistery.p':  'Krstionica Sv. Trojstva, ranokršćanska rotunda iz 6. stoljeća, jedan od najljepših primjera ranobizantske arhitekture u Istri.',
    'atr.walls.p':       'Rimski i srednovjekovni gradski bedemi i vrata Pule, koji okružuju stari grad. Nekoliko kula i prolaza kroz vrata je sačuvano i može se razgledati.',
    'atr.cat.nature':    'Priroda i vanjske aktivnosti',
    'atr.np.badge':      'Nacionalni park',
    'atr.brijuni.p':     'Nacionalni park Brijuni, arhipelag od 14 otoka s rimskim ruševinama, safarijskim parkom s egzotičnim životinjama, netaknutim plažama i čuvenom ljetnom rezidencijom Tita. Do Brijuna se dolazi trajektom iz Fažane.',
    'atr.vizula.p':      'Slikovit poluotok blizu Medulina s arheološkim parkom koji otkriva ostatke rimske vile rustike i ranokršćanske bazilike, okružen šetačkim stazama i pogledom na more.',
    'atr.zlatni.p':      'Park-šuma Zlatni Rt u Rovinju, omiljena priobalna šuma sa šetačkim i biciklističkim stazama kroz borove i čemprese, koji završavaju na lijepim stjenovitim uvalama na Jadranu.',
    'atr.palud.p':       "Palud je ornitološki rezervat u blizini Rovinja s močvarnim staništima i mogućnošću promatranja ptica.",
    'atr.sestrice.p':    'Otoci Dvije Sestrice, par malih nenaseljenih otočića uz obalu blizu Premanture. Popularno odredište za izlete brodom, ronjenje s maskom i mirno kupanje u bistroj vodi.',
    'atr.cat.hidden':    "Ostale lokacije",
    'atr.fantazija.p':   "Kamenolom Fantazija geološka je lokacija u blizini Rovinja s vidljivim slojevima vapnenca.",
    'atr.dvigrad.p':     'Izvanredno očuvani srednovjekovni grad-duh u unutrašnjosti Istre, napušten u 17. stoljeću. Njegovi tornjevi, zidine i ruševine crkve izrastaju iz šume, jedno od najatmosfernijih mjesta u Istri.',
    'atr.standrija.p':   'Romantična razrušena utvrda na otoku Sv. Andrije, dostupna isključivo brodom. Zarasla tvrđava nudi mistično ozračje i prekrasne poglede na okolno more i obalu.',
    'atr.cat.events':    'Događanja i kultura',
    'atr.filmfest.p':    "Pulski filmski festival održava se u pulskoj Areni.",
    'atr.pulanight.p':   'Pulska noć, popularno ljetno večernje događanje kada se ulice starog grada pune glazbom, nastupima, štandovima s hranom i kulturom. Živahna proslava baštine grada.',
    'atr.gourmet.p':     "Sajmovi i događanja u restoranima s istarskom hranom, vinom i maslinovim uljem.",
    'atr.handmade.p':    "Sajam lokalnog nakita, keramike, tekstila, hrane i rukotvorina.",
    'atr.back':          'Natrag na Premanturu',
    'atr.bch.btn':       'Istraži rt Kamenjak',

    /* TOWNS page */
    'twn.hero':          'Obližnji gradovi',
    'twn.intro':         "Gradovi i naselja u okolici Premanture, s udaljenostima od Vile Sanja.",
    'twn.medulin.desc':  'Najbliže odmaralište s dugom pješčanom plažom, živahnom šetnicom, restoranima i supermarketom. Odlično za večernju šetnju ili veću kupovinu.',
    'twn.banjole.desc':  "Obalno naselje s malom lukom i restoranima.",
    'twn.liznjan.desc':  'Malo selo s domaćim ugođajem, okruženo maslinicima i vinogradima. U blizini nekoliko šljunčanih uvala i obale zaljeva Ližnjan-Medulin.',
    'twn.pula.desc':     'Glavni grad Istre, dom jednog od najočuvanijih rimskih amfiteatara na svijetu. Vrijedi posjetiti i: Forum, Augustov hram, Slavoluk i stari grad. Međunarodna zračna luka u blizini.',
    'twn.stinjan.desc':  'Priobalno predgrađe sjeverozapadno od Pule s popularnom plažom i kampom. Lak pristup sadržajima Pule uz ostanak uz more.',
    'twn.muntic.desc':   'Malo istarsko seoce u unutrašnjosti okruženo oranicama i tipičnim istarskim krajolikom. Uvid u sporiji, ruralni dio poluotoka.',
    'twn.valbandon.desc':'Primorsko naselje blizu Fažane s mirnim zaljevom, kampovima i lakim pristupom trajektu za Brijune. Popularno kod obitelji i jedriličara.',
    'twn.fazana.desc':   'Šarmantni ribarski gradić i glavno polazište za Nacionalni park Brijuni. Lijepa riječna šetnica, restorani s ribibnim svježivim morskim plodovima i živahna lokalna tržnica.',
    'twn.brijuni.desc':  'Arhipelag nacionalnog parka od 14 otoka tik uz Fažanu, poznat po safarijskom parku, rimskim ruševinama i bivšoj ljetnoj rezidenciji jugoslavenskog lidera Tita. Do Brijuna se stiže trajektom iz Fažane.',
    'twn.vodnjan.desc':  'Poznat po izvanredno dobro sačuvanim mumificiranim svecima u Crkvi sv. Blaža, jedna od najneobičnijih atrakcija Istre. Stari grad obiluje venecijanskom arhitekturom i trgovinama s tartufima.',
    'twn.peroj.desc':    'Mirno selo zanimljive povijesti, u 17. stoljeću naselile su ga crnogorske obitelji, a zadržalo je vlastitu pravoslavnu crkvu. U blizini plaže Peroj i pogleda na Brijune.',
    'twn.soon.h2':    'Više sadržaja uskoro',
    'twn.soon.p':     "Vodič obuhvaća Pulu, Rovinj, Poreč, Motovun i druge istarske gradove.",
    'twn.back':       'Natrag na Premanturu',
    'twn.bch.btn':    'Istraži rt Kamenjak',

    /* SHARED - Map links */
    'map.view':       ' Pogledaj na karti',
    'map.venue':      ' Pogledaj mjesto na karti',
    'map.area':       ' Pogledaj područje na karti',
    'bch.map.cape':   ' Pogledaj Rt Kamenjak na karti',
    'bch.map.mali':   ' Pogledaj Mali Portić na karti',

    /* BOOKING page */
    'bk.hero':         'Rezervirajte boravak',
    'bk.title':        'Kako biste željeli rezervirati?',
    'bk.sub':          "Rezervirajte online ili kontaktirajte domaćine izravno.",
    'bk.direct.price': 'Niža cijena',
    'bk.online.title': 'Rezervirajte putem Booking.com',
    'bk.online.desc':  'Sigurna, trenutna online rezervacija. Upravljajte rezervacijom u bilo koje vrijeme.',
    'bk.online.l1':    'Trenutna potvrda',
    'bk.online.l2':    'Sigurno plaćanje',
    'bk.online.l3':    'Jednostavan otkaz',
    'bk.online.l4':    "Aktualne cijene i dostupnost",
    'bk.online.btn':   'Rezerviraj na Booking.com',
    'bk.direct.title': 'Kontaktirajte nas izravno',
    'bk.direct.desc':  "Kontaktirajte domaćine za dostupnost, datume i potrebe vezane uz smještaj.",
    'bk.direct.l1':    'Osobna usluga',
    'bk.direct.l2':    'Fleksibilni dogovori',
    'bk.direct.l3':    'Posebni zahtjevi dobrodošli',
    'bk.direct.l4':    'Govorimo HR, EN i DE',
    'bk.direct.btn':   'Stranica za kontakt',
  },

  /* ─────────────────────────────────────────────── GERMAN ── */
  de: {
    'nav.home':        'Startseite',
    'nav.accom':       'Unterkunft',
    'nav.duplex':      'Duplex-Wohnung',
    'nav.apartment':   'Apartment',
    'nav.room':        'Zimmer',
    'nav.reviews':     'Bewertungen',
    'nav.about':       'Über uns',
    'nav.rules':       'Hausregeln',
    'nav.contact':     'Kontakt',
    'nav.booknow':     'Buchen!',
    'nav.guide':       'Premantura-Reiseführer',

    'idx.hero.title':  'Apartments und Zimmer in Premantura, Istrien',
    'idx.hero.desc':   'Komfortable Apartments und Zimmer in Premantura, Istrien. Klimaanlage, private Balkone, kostenfreies WLAN und Parkplatz. Nur wenige Minuten vom Meer und Kap Kamenjak.',
    'idx.hero.cta':    'Urlaub buchen',
    'idx.hero.scroll': 'Nach unten',

    'idx.about.title': "Willkommen in der Vila Sanja",
    'idx.about.p1':    'Vila Sanja ist eine Familienvilla in Premantura, nur 300 m vom Dorfzentrum und nahe am Meer. Wir bieten eine Duplex-Wohnung für 6, ein Apartment für 4 und ein gemütliches Zimmer für 2 - alle mit privaten Balkonen, Klimaanlage und kostenfreiem WLAN.',
    'idx.about.p2':    "Zum Haus gehören ein Innenhof, ein Garten und private Parkplätze.",
    'idx.about.btn':   'Mehr über uns erfahren',

    'idx.feat.title':       "Haus und Umgebung",
    'idx.feat.sub':         "Unterkünfte, nahe Strände und Gastgeber",
    'idx.card.villa.title': 'Die Villa',
    'idx.card.villa.desc':  "Apartments mit Zugang zum Garten, Innenhof und privaten Parkplätzen.",
    'idx.card.beach.title': 'Strände in der Nähe',
    'idx.card.beach.desc':  'Nur wenige Schritte von der Adria und dem Eingang zum Naturpark Kap Kamenjak.',
    'idx.card.rooms.title': 'Zimmer & Apartments',
    'idx.card.rooms.desc':  'Komfortable, klimatisierte Einheiten für Familien, Paare und Alleinreisende.',
    'idx.card.rooms.btn':   'Alle ansehen',
    'idx.card.rev.title':   "Gästebewertungen",
    'idx.card.rev.desc':    "Lesen Sie Gästebewertungen der Unterkunft.",
    'idx.card.rev.btn':     'Bewertungen lesen',

    'idx.card.villa.btn':   'Mehr erfahren',
    'idx.card.beach.btn':   'Strände entdecken',

    'idx.card.host.title':  'Lernen Sie Ihre Gastgeber kennen',
    'idx.card.host.desc':   'Sanja und Matej heißen Sie persönlich willkommen, sprechen Deutsch und Englisch und sind immer für Sie da.',
    'idx.card.host.btn':    'Über uns',

    'idx.card.home.title':  "Familiengeführte Unterkunft",
    'idx.card.home.desc':   "Das Haus bietet einen schattigen Innenhof und Gartenblick. Die Gastgeber wohnen vor Ort.",

    'idx.stat.types':   'Unterkunftsarten',
    'idx.stat.guests':  "Gäste",
    'idx.stat.dist':    'Vom Dorfzentrum',
    'idx.stat.rating':  'Gästebewertung',

    'idx.rev.title':    'Was unsere Gäste sagen',
    'idx.rev.sub':      "Bewertungen der Vila Sanja",
    'idx.rev.btn':      'Alle Bewertungen lesen',

    'idx.info.loc.title':   'Standort',
    'idx.info.loc.addr':    'Selo Varoš 70 D, 52100 Premantura, Kroatien',
    'idx.info.loc.link':    'Karte anzeigen',
    'idx.info.rules.title': 'Hausregeln',
    'idx.info.rules.desc':  'Einfache Richtlinien für einen angenehmen Aufenthalt.',
    'idx.info.rules.link':  'Regeln lesen',
    'idx.info.rev.title':   'Bewertungen',
    'idx.info.rev.desc':    "Rückmeldungen zur Unterkunft und zum Aufenthalt.",
    'idx.info.rev.link':    'Bewertungen anzeigen',
    'idx.info.ct.title':    'Kontakt',
    'idx.info.ct.desc':     "Kontaktdaten und Standort.",
    'idx.info.ct.link':     'Kontakt aufnehmen',

    'idx.host.title':  'Lernen Sie Ihre Gastgeber kennen',
    'idx.host.p1':     "Sanja und Matej betreuen das Haus. Gäste haben Zugang zum Innenhof, Garten und Parkplatz.",
    'idx.host.langs':  'Gesprochene Sprachen: Deutsch, Englisch',

    'abt.hero':        'Über Vila Sanja',
    'abt.host.title':  'Gastgeber: Sanja Volner & Matej Abramović',
    'abt.host.intro':  'Wir sind Mutter und Sohn und kümmern uns gemeinsam um das Haus.',
    'abt.host.p1':     "Vila Sanja liegt nahe dem Ortszentrum, dem Meer und Kap Kamenjak. Das Haus bietet ein Maisonette-Apartment für 6, ein Apartment für 4 und ein Zimmer mit Bad und Balkon.",
    'abt.host.p2':     "Das Haus ist von Grün umgeben. Private Parkplätze befinden sich im Innenhof.",
    'abt.host.p3':     "Die Gastgeber wohnen vor Ort und beantworten Fragen zur Unterkunft und Umgebung.",
    'abt.host.langs':  'Gesprochene Sprachen: Deutsch, Englisch',
    'abt.chip.green':  'Grün & Ruhig',
    'abt.chip.onsite': 'Immer vor Ort',
    'abt.chip.wifi':   'Kostenfreies WLAN',
    'abt.chip.park':   'Privatparkplatz',
    'abt.chip.pet':    'Haustiere erlaubt',
    'abt.chip.ac':     'Klimaanlage',
    'abt.chip.fam':    'Familienfreundlich',
    'abt.love.title':  "Ausstattung der Unterkunft",
    'abt.love.1':      "Nähe zum Ortszentrum und Meer",
    'abt.love.2':      'Private Balkone, Klimaanlage, kostenfreies WLAN',
    'abt.love.3':      'Ruhige, grüne Umgebung',
    'abt.love.4':      'Kostenfreier Privatparkplatz im Innenhof',
    'abt.love.5':      'Familien- und haustierfreundlich',
    'abt.love.6':      'Gastgeber stets für Hilfe erreichbar',
    'abt.love.langs':  'Gesprochene Sprachen',
    'abt.surr.title':  'Umgebung des Objekts',
    'abt.tbl.nearby':  'In der Nähe',
    'abt.tbl.rest':    'Restaurants & Cafés',
    'abt.tbl.beach':   'Strände in der Nähe',
    'abt.tbl.attr':    'Beliebte Sehenswürdigkeiten',
    'abt.tbl.trans':   'Öffentliche Verkehrsmittel',
    'abt.tbl.air':     'Nächstgelegene Flughäfen',
    'abt.tbl.note':    'Die kürzesten geschätzten Entfernungen zu Fuß oder mit dem Fahrzeug; tatsächliche Entfernungen können abweichen.',
    'abt.fac.title':   'Ausstattung der Vila Sanja',
    'abt.fac.rating':  "Gästebewertung: 4,5/5",
    'abt.fac.pop':     'Am beliebtesten:',
    'abt.fac.t1':  "Ausstattung",'abt.fac.t2':  'Badezimmer',      'abt.fac.t3':  'Schlafzimmer',
    'abt.fac.t4':  'Aussicht',                  'abt.fac.t5':  'Außenbereich',   'abt.fac.t6':  'Küche',
    'abt.fac.t7':  'Internet',                  'abt.fac.t8':  'Parkplatz',       'abt.fac.t9':  'Dienstleistungen',
    'abt.fac.t10': 'Medien & Technologie',      'abt.fac.t11': 'Haustiere',       'abt.fac.t12': 'Allgemein',
    'abt.fac.t13': 'Sicherheit',                'abt.fac.t14': 'Gesprochene Sprachen',

    'abt.pop.wifi':'✓ Kostenfreies WLAN', 'abt.pop.fam':'✓ Familienzimmer', 'abt.pop.nosmo':'✓ Nichtraucherzimmer',
    'abt.f1.l1':'Kostenfreier Parkplatz', 'abt.f1.l2':'Privates Badezimmer',  'abt.f1.l3':'Klimaanlage',
    'abt.f1.l4':'Haustiere erlaubt',      'abt.f1.l5':'Balkon / Terrasse',    'abt.f1.l6':'Familienzimmer',     'abt.f1.l7':'Flachbild-TV',
    'abt.f2.l1':'Toilettenpapier, Handtücher','abt.f2.l2':'Badewanne oder Dusche','abt.f2.l3':'Privates Bad & WC','abt.f2.l4':'Haartrockner',
    'abt.f3.l1':'Bettwäsche',             'abt.f3.l2':'Kleiderschrank',
    'abt.f4.l1':'Blick auf den Innenhof', 'abt.f4.l2':'Stadtblick',           'abt.f4.l3':'Gartenblick',
    'abt.f5.l1':'Außenkamin',             'abt.f5.l2':'Außenspeisebereich',   'abt.f5.l3':'Außenmöbel',
    'abt.f5.l4':'Sonnenterrasse',         'abt.f5.l5':'Balkon, Terrasse, Garten',
    'abt.f6.l1':'Esstisch',               'abt.f6.l2':'Kochgeschirr',         'abt.f6.l3':'Wasserkocher',       'abt.f6.l4':'Kühlschrank',
    'abt.f7.l1':'Kostenfreies WLAN in allen Einheiten',
    'abt.f8.l1':'Kostenfreier Privatparkplatz vor Ort',
    'abt.f9.l1':'Privater Check-in/out',  'abt.f9.l2':'Express Check-in/out',
    'abt.f10.l1':'Flachbild-TV',          'abt.f10.l2':'Kabelfernsehen',
    'abt.f11.l1':'Haustiere willkommen (Gebühren möglich)',
    'abt.f12.l1':'Klimaanlage',           'abt.f12.l2':'Fliesenboden',        'abt.f12.l3':'Heizung',
    'abt.f12.l4':'Privater Eingang',      'abt.f12.l5':'Nichtraucherzimmer',  'abt.f12.l6':'Bügeleisen',
    'abt.f13.l1':'Feuerlöscher',          'abt.f13.l2':'Schlüsselzugang',
    'abt.f14.l1':'Deutsch',               'abt.f14.l2':'Englisch',

    'acc.hero':       'Unterkunft',
    'acc.title':      "Unterkunftsarten",
    'acc.sub':        'Alle Unterkünfte verfügen über Klimaanlage, Flachbild-TV, WLAN, privates Bad und Balkon. Apartments haben eine voll ausgestattete Küche.',
    'acc.duplex.cap': '4 + 2 Personen | Zwei Etagen',
    'acc.duplex.desc':"Apartment auf zwei Etagen mit Küche, zwei Balkonen und Platz für bis zu 6 Gäste.",
    'acc.apt.cap':    '2 + 2 Personen',
    'acc.apt.desc':   "Apartment für bis zu 4 Gäste mit Küche, eigenem Bad und Balkon.",
    'acc.room.cap':   '2 Personen',
    'acc.room.desc':  'Gemütliches, frisch renoviertes Zimmer mit privatem Bad und Balkon.',
    'acc.btn':        'Details ansehen',
    'acc.incl.title':  'In allen Einheiten enthalten',
    'acc.incl.sub':    "Ausstattung jeder Unterkunft",
    'accom.chip.ac':   'Klimaanlage',
    'accom.chip.wifi': 'Kostenloses WLAN',
    'accom.chip.tv':   'Flachbild-TV',
    'accom.chip.bath': 'Privates Badezimmer',
    'accom.chip.balc': 'Privater Balkon',
    'accom.chip.park': 'Kostenloser Parkplatz',
    'accom.chip.pet':  'Haustiere erlaubt',
    'accom.chip.heat': 'Heizung',

    'dpl.hero':   'Duplex-Wohnung',
    'dpl.h2':     'Geräumiges Apartment auf zwei Etagen',
    'dpl.desc': 'Dieses klimatisierte 73 m² große Duplex-Apartment mit privatem Eingang verfügt über 2 separate Schlafzimmer, ein Wohnzimmer und 2 Badezimmer mit Dusche und Haartrockner. Die voll ausgestattete Küche bietet Herd, Backofen, Kühlschrank, Wasserkocher, Kaffee-/Teemaschine und Kochgeschirr. Eine Terrasse mit Meerblick, Flachbildfernseher mit Kabel- und Satellitenkanälen und kostenloses WLAN runden das Apartment ab. Das Apartment bietet Platz für bis zu 6 Personen.',
    'dpl.gal':    'Galerie',
    'dpl.btn':    'Dieses Apartment buchen',
    'dpl.l1': 'Bis zu 4 + 2 Personen',         'dpl.l2': 'Zwei Etagen, geräumig',
    'dpl.l3': 'Küche mit Essbereich',           'dpl.l4': 'Zwei private Balkone',
    'dpl.l5': 'Klimaanlage & Heizung',          'dpl.l6': 'Privates Bad mit Haartrockner',
    'dpl.l7': 'Flachbild-TV, WLAN',             'dpl.l8': 'Kleiderschrank, Bettwäsche inklusive',
    'dpl.l9': 'Kostenfreier Privatparkplatz',   'dpl.l10': 'Haustiere willkommen (Gebühren möglich)',

    /* DUPLEX - Detailed section */
    'dpl.dtl.h2':      'Wohnungsdetails',
    'dpl.dtl.desc':    'Dieses klimatisierte 73 m² große Duplex-Apartment mit privatem Eingang verfügt über 2 separate Schlafzimmer, ein Wohnzimmer und 2 Badezimmer mit Dusche und Haartrockner. Die voll ausgestattete Küche bietet Herd, Backofen, Kühlschrank, Wasserkocher, Kaffee-/Teemaschine und Kochgeschirr. Eine Terrasse mit Meerblick, Flachbildfernseher mit Kabel- und Satellitenkanälen und kostenloses WLAN runden das Apartment ab. Das Apartment bietet Platz für bis zu 6 Personen.',
    'dpl.dtl.sleep':   'Schlafplätze',
    'dpl.dtl.room1':   'Schlafzimmer 1',   'dpl.dtl.bed1': '1 großes Doppelbett',
    'dpl.dtl.room2':   'Schlafzimmer 2',   'dpl.dtl.bed2': '2 Einzelbetten',
    'dpl.dtl.room3':   'Wohnzimmer',       'dpl.dtl.bed3': '1 Schlafsofa',
    'dpl.dtl.kitch.h': 'Küche',
    'dpl.dtl.k1': 'Kühlschrank',           'dpl.dtl.k2': 'Herd & Backofen',
    'dpl.dtl.k3': 'Wasserkocher & Kaffeemaschine', 'dpl.dtl.k4': 'Kochgeschirr',
    'dpl.dtl.k5': 'Küchentisch & Essbereich',      'dpl.dtl.k6': 'Reinigungsmittel',
    'dpl.dtl.bath.h':  'Badezimmer (×2)',
    'dpl.dtl.b1': 'Dusche',                'dpl.dtl.b2': 'Haartrockner',
    'dpl.dtl.b3': 'Handtücher',            'dpl.dtl.b4': 'Toilettenpapier',
    'dpl.dtl.b5': 'Zusätzliches WC',
    'dpl.dtl.view.h':  'Aussicht',
    'dpl.dtl.v1': 'Meerblick',             'dpl.dtl.v2': 'Gartenblick',
    'dpl.dtl.v3': 'Stadtblick',            'dpl.dtl.v4': 'Sehenswürdigkeitsblick',
    'dpl.dtl.v5': 'Innenhofblick',
    'dpl.dtl.amen.h':  'Ausstattung',
    'dpl.dtl.a1':  'Balkon & Terrasse',                    'dpl.dtl.a2':  'Klimaanlage & Heizung',
    'dpl.dtl.a3':  'Flachbildfernseher (Kabel & Satellit)','dpl.dtl.a4':  'Privater Eingang',
    'dpl.dtl.a5':  'Bügeleisen & Bügelbrett',             'dpl.dtl.a6':  'Kaffee-/Teemaschine',
    'dpl.dtl.a7':  'Radio',                               'dpl.dtl.a8':  'Außenmöbel & Essbereich',
    'dpl.dtl.a9':  'Gepflasterter Innenhof',              'dpl.dtl.a10': 'Kleiderschrank',
    'dpl.dtl.a11': 'Schlafsofa',                          'dpl.dtl.a12': 'Wäscheständer & Kleiderständer',
    'dpl.dtl.a13': 'Sitzbereich & Essbereich',            'dpl.dtl.a14': 'Separates Gebäude - Obergeschoss (nur Treppe)',
    'dpl.dtl.a15': 'Handdesinfektionsmittel',

    'apt.hero':   'Einzimmer-Apartment',
    'apt.h2':     "Apartment für bis zu 4 Gäste",
    'apt.desc': 'Dieses klimatisierte 35 m² große Apartment mit privatem Eingang verfügt über ein separates Schlafzimmer, Wohnzimmer und Bad mit Dusche und Haartrockner. Die voll ausgestattete Küche bietet Herd, Backofen, Kühlschrank, Wasserkocher und Kochgeschirr. Eine Terrasse mit Meer- und Gartenblick, Flachbildfernseher mit Kabel- und Satellitenkanälen und kostenlosem WLAN runden das Apartment ab.',
    'apt.gal':    'Galerie',
    'apt.btn':    'Dieses Apartment buchen',
    'apt.l1': 'Bis zu 2 + 2 Personen',          'apt.l2': 'Küche mit Essbereich',
    'apt.l3': 'Privater Balkon',                'apt.l4': 'Klimaanlage & Heizung',
    'apt.l5': 'Privates Bad mit Haartrockner',  'apt.l6': 'Flachbild-TV, kostenfreies WLAN',
    'apt.l7': 'Kühlschrank, Wasserkocher, Kochgeschirr','apt.l8': 'Kleiderschrank, Bettwäsche inklusive',
    'apt.l9': 'Kostenfreier Privatparkplatz',   'apt.l10': 'Haustiere willkommen (Gebühren möglich)',

    /* ONE-BEDROOM - Detailed section */
    'apt.dtl.h2':      'Wohnungsdetails',
    'apt.dtl.desc':    'Dieses klimatisierte 35 m² große Apartment mit privatem Eingang verfügt über ein separates Schlafzimmer, Wohnzimmer und Bad mit Dusche und Haartrockner. Die voll ausgestattete Küche bietet Herd, Backofen, Kühlschrank, Wasserkocher und Kochgeschirr. Eine Terrasse mit Meer- und Gartenblick, Flachbildfernseher mit Kabel- und Satellitenkanälen und kostenlosem WLAN runden das Apartment ab.',
    'apt.dtl.sleep':   'Schlafplätze',
    'apt.dtl.room1':   'Schlafzimmer',    'apt.dtl.bed1': '1 großes Doppelbett',
    'apt.dtl.room2':   'Wohnzimmer',      'apt.dtl.bed2': '1 Schlafsofa',
    'apt.dtl.kitch.h': 'Küche',
    'apt.dtl.k1': 'Kühlschrank',                   'apt.dtl.k2': 'Herd & Backofen',
    'apt.dtl.k3': 'Wasserkocher',                  'apt.dtl.k4': 'Kochgeschirr',
    'apt.dtl.k5': 'Küchentisch',                   'apt.dtl.k6': 'Reinigungsmittel',
    'apt.dtl.bath.h':  'Badezimmer',
    'apt.dtl.b1': 'Dusche',                        'apt.dtl.b2': 'Haartrockner',
    'apt.dtl.b3': 'Handtücher',                    'apt.dtl.b4': 'Toilettenpapier',
    'apt.dtl.view.h':  'Aussicht',
    'apt.dtl.v1': 'Meerblick',                     'apt.dtl.v2': 'Gartenblick',
    'apt.dtl.v3': 'Stadtblick',                    'apt.dtl.v4': 'Sehenswürdigkeitsblick',
    'apt.dtl.v5': 'Innenhofblick',
    'apt.dtl.amen.h':  'Ausstattung',
    'apt.dtl.a1':  'Balkon & Terrasse',                    'apt.dtl.a2':  'Klimaanlage & Heizung',
    'apt.dtl.a3':  'Flachbildfernseher (Kabel & Satellit)','apt.dtl.a4':  'Privater Eingang',
    'apt.dtl.a5':  'Bügeleisen & Bügelbrett',             'apt.dtl.a6':  'Außenmöbel & Essbereich',
    'apt.dtl.a7':  'Gepflasterter Innenhof',              'apt.dtl.a8':  'Kleiderschrank',
    'apt.dtl.a9':  'Schlafsofa',                          'apt.dtl.a10': 'Wäscheständer',
    'apt.dtl.a11': 'Sitzbereich',                         'apt.dtl.a12': 'Separates Gebäude',
    'apt.dtl.a13': 'Obere Etage - nur Treppe',            'apt.dtl.a14': 'Rauchen erlaubt',

    'rm.hero':   'Doppelzimmer mit Balkon',
    'rm.h2':     "Zimmer für 2 Gäste",
    'rm.desc': 'Dieses klimatisierte Doppelzimmer von 15 m² verfügt über ein privates Bad mit Dusche und Haartrockner sowie eine Terrasse mit Gartenblick. Das Zimmer bietet einen Flachbildfernseher mit Kabelkanälen, privaten Eingang, Kühlschrank, Wasserkocher, Kochgeschirr und kostenloses WLAN.',
    'rm.gal':    'Galerie',
    'rm.btn':    'Dieses Zimmer buchen',
    'rm.l1': '15 m², Zimmer für 2 Personen',    'rm.l2': 'Privater Balkon',
    'rm.l3': 'Privates Bad mit Dusche',         'rm.l4': 'Haartrockner & Handtücher',
    'rm.l5': 'Klimaanlage & Heizung',           'rm.l6': 'Flachbild-TV, kostenfreies WLAN',
    'rm.l7': 'Kühlschrank & Wasserkocher',      'rm.l8': 'Kleiderschrank, Bettwäsche inklusive',
    'rm.l9': 'Privater Eingang',                'rm.l10': 'Kostenfreier Parkplatz',

    /* ROOM - Detailed section */
    'rm.dtl.h2':      'Zimmerdetails',
    'rm.dtl.desc':    'Dieses klimatisierte Doppelzimmer von 15 m² verfügt über ein privates Bad mit Dusche und Haartrockner sowie eine Terrasse mit Gartenblick. Das Zimmer bietet einen Flachbildfernseher mit Kabelkanälen, privaten Eingang, Kühlschrank, Wasserkocher, Kochgeschirr und kostenloses WLAN.',
    'rm.dtl.sleep':   'Schlafplatz',
    'rm.dtl.room1':   'Doppelzimmer',      'rm.dtl.bed1': '1 großes Doppelbett',
    'rm.dtl.bath.h':  'Badezimmer',
    'rm.dtl.b1': 'Dusche',                 'rm.dtl.b2': 'Haartrockner',
    'rm.dtl.b3': 'Handtücher',             'rm.dtl.b4': 'Toilettenpapier',
    'rm.dtl.view.h':  'Aussicht',
    'rm.dtl.v1': 'Gartenblick',            'rm.dtl.v2': 'Stadtblick',
    'rm.dtl.v3': 'Sehenswürdigkeitsblick', 'rm.dtl.v4': 'Innenhofblick',
    'rm.dtl.amen.h':  'Ausstattung',
    'rm.dtl.a1':  'Balkon & Terrasse',                  'rm.dtl.a2':  'Klimaanlage & Heizung',
    'rm.dtl.a3':  'Flachbildfernseher (Kabel)',         'rm.dtl.a4':  'Privater Eingang',
    'rm.dtl.a5':  'Bügeleisen',                        'rm.dtl.a6':  'Außenmöbel & Essbereich',
    'rm.dtl.a7':  'Gepflasterter Innenhof',            'rm.dtl.a8':  'Kleiderschrank',
    'rm.dtl.a9':  'Kühlschrank',                       'rm.dtl.a10': 'Wasserkocher & Kochgeschirr',
    'rm.dtl.a11': 'Wäscheständer & Kleiderständer',    'rm.dtl.a12': 'Sitzbereich',
    'rm.dtl.a13': 'Fliesen-/Marmorböden',              'rm.dtl.a14': 'Bettwäsche inklusive',
    'rm.dtl.a15': 'Steckdose am Bett',                 'rm.dtl.a16': 'Separates Gebäude - Obergeschoss (nur Treppe)',
    'rm.dtl.a17': 'Handdesinfektionsmittel',

    'rev.hero':       'Gästebewertungen',
    'rev.stat1':      "Gäste",
    'rev.stat2':      'Gesamtbewertung',
    'rev.stat3':      'Lagebewertung',
    'rev.stat4':      'Sauberkeit',
    'rev.title':      'Was unsere Gäste sagen',
    'rev.sub':        "Gästebewertungen der Unterkunft",
    'rev.cta.title':  "Reservierungen",
    'rev.cta.sub':    "Prüfen Sie die Verfügbarkeit oder kontaktieren Sie die Gastgeber.",
    'rev.cta.btn':    'Aufenthalt buchen',

    'ct.hero':        'Kontakt',
    'ct.title':       'Nehmen Sie Kontakt auf',
    'ct.sub':         "Kontaktieren Sie die Gastgeber zur Verfügbarkeit und Unterkunft.",
    'ct.block1':      'Vila Sanja',
    'ct.owners':      'Eigentümer:',
    'ct.block2':      'Lage',
    'ct.block3':      "Informationen zur Unterkunft",
    'ct.why1':        "Familiengeführte Unterkunft mit Gastgebern vor Ort",
    'ct.why2':        'Ruhige Lage, nahe Stränden und Naturpark Kap Kamenjak',
    'ct.why3':        'Kostenfreier Privatparkplatz und WLAN',
    'ct.why4':        'Terrasse und Außenbereich zum Entspannen',
    'ct.why5':        "Apartments für bis zu 6 oder 4 Gäste und ein Zimmer für 2",
    'ct.why6':        'Gastgeber sprechen Deutsch und Englisch',
    'ct.why.p':       "Die Kontaktdaten finden Sie oben.",
    'ct.book.btn':    'Aufenthalt buchen',

    'rl.hero':        'Hausregeln',
    'rl.title':       'Hausordnung & Informationen',
    'rl.checkin.h':   'Check-in & Check-out Zeiten',
    'rl.checkin.p1':  'Check-in:',
    'rl.checkin.p2':  'Check-out:',
    'rl.checkin.note1':'Eine obligatorische Abreisekontrolle mit dem Objektmanagement ist erforderlich. Bitte koordinieren Sie Ihre Abreisezeit im Voraus.',
    'rl.checkin.note2':'Gäste müssen beim Check-in einen gültigen Lichtbildausweis vorlegen. Bitte informieren Sie Vila Sanja vorab über Ihre voraussichtliche Ankunftszeit.',
    'rl.children.h':  'Kinder & Betten',
    'rl.children.p1': 'Kinder jeden Alters sind willkommen.',
    'rl.children.p2': 'Um korrekte Preise und Belegungsinformationen zu sehen, geben Sie bitte die Anzahl und das Alter der Kinder in Ihrer Gruppe an.',
    'rl.children.h4': 'Kinderbett und Zusatzbett',
    'rl.children.l1': 'Alter 0-5: Kinderbett auf Anfrage (kostenlos)',
    'rl.children.l2': 'Keine Zusatzbetten verfügbar',
    'rl.children.l3': 'Alle Kinderbetten unterliegen der Verfügbarkeit',
    'rl.age.h':       'Altersbeschränkung',
    'rl.age.p':       'Mindestalter beim Check-in: 18 Jahre.',
    'rl.pets.h':      'Haustiere',
    'rl.pets.p':      'Haustiere sind erlaubt. Es können zusätzliche Gebühren anfallen - bitte kontaktieren Sie uns vorab.',
    'rl.pay.h':       'Zahlungsinformationen',
    'rl.pay.p':       'Die Zahlung wird direkt mit den Gastgebern vereinbart. Bitte halten Sie Bargeld für eventuelle Zusatzkosten bereit.',
    'rl.quiet.h':     'Ruhezeiten & Partys',
    'rl.quiet.p1':    'Ruhezeiten:',
    'rl.quiet.p2':    'Partys und Veranstaltungen sind nicht gestattet.',
    'rl.safety.h':    'Gesundheit & Sicherheit',
    'rl.safety.l1':   'Verstärkte Reinigungs- und Sicherheitsmaßnahmen sind in Kraft',
    'rl.safety.l2':   'Maßnahmen zum physischen Abstand gelten',
    'rl.safety.l3':   'Stellen Sie sicher, dass Ihre Buchung den örtlichen Vorschriften entspricht',
    'rl.safety.l4':   'Dieses Objekt kann nicht für Quarantänezwecke genutzt werden',
    'rl.faq.title':   'Häufig gestellte Fragen',
    'rl.faq.q1':      'Welche Unterkunftsarten gibt es in Vila Sanja?',
    'rl.faq.a1':      'Vila Sanja bietet drei Optionen: Duplex-Wohnung (bis 4+2), Einzimmer-Apartment (bis 2+2), Doppelzimmer mit Balkon (2 Personen).',
    'rl.faq.q2':      'Wie weit ist Vila Sanja vom Zentrum Premantura entfernt?',
    'rl.faq.a2':      'Vila Sanja liegt etwa 200-300 Meter vom Dorfzentrum Premantura entfernt.',
    'rl.faq.q3':      'Wie weit ist der nächste Strand?',
    'rl.faq.a3':      'Der nächste Strand ist etwa 600-900 Meter von Vila Sanja entfernt. Der Eingang zum Naturpark Kap Kamenjak ist ebenfalls in der Nähe.',
    'rl.faq.q4':      'Was kosten die Unterkünfte in Vila Sanja?',
    'rl.faq.a4':      'Die Preise variieren je nach Aufenthaltsdaten, Unterkunftsart und Gruppengröße. Kontaktieren Sie uns direkt für aktuelle Verfügbarkeit und Preise.',
    'rl.faq.q5':      'Ist Parken möglich?',
    'rl.faq.a5':      'Ja, kostenfreier Privatparkplatz steht auf dem Gelände im Innenhof zur Verfügung.',

    /* NAV - Near Us */
    'nav.nearus':   'In der Nähe',
    'nav.beaches':  'Rt Kamenjak',
    'nav.attr':     'Sehenswürdigkeiten',
    'nav.towns':    'Nahe Städte',

    /* PREMANTURA hub page */
    'prem.hero':               'Premantura & Umgebung',
    'prem.intro.p1':           "Premantura ist ein Küstenort an der Südspitze Istriens, nahe Kap Kamenjak.",
    'prem.intro.p2':           "Informationen zu Stränden, Sehenswürdigkeiten und nahe gelegenen Orten:",
    'prem.card.beach.title':   'Strände am Kap Kamenjak',
    'prem.card.beach.desc':    "Buchten, Felsstrände, Wassersport und Strandbars am Kap Kamenjak.",
    'prem.card.beach.btn':     'Strände entdecken',
    'prem.card.attr.title':    'Lokale Sehenswürdigkeiten',
    'prem.card.attr.desc':     'Antike Ruinen, mittelalterliche Festungen, Dinosaurier-Pfade, Aquaparks und mehr, Premantura und die Pula-Riviera bieten jede Menge zu sehen und zu erleben.',
    'prem.card.attr.btn':      'Sehenswürdigkeiten ansehen',
    'prem.card.towns.title':   'Nahe Städte',
    'prem.card.towns.desc':    "Informationen zu Pula, Rovinj, Motovun und weiteren Orten in Istrien.",
    'prem.card.towns.btn':     'Städte entdecken',
    'prem.stat1':              'Versteckte Buchten',
    'prem.stat2':              'Länge Kap Kamenjak',
    'prem.stat3':              'Vom Flughafen Pula',
    'prem.stat4':              'Orchideenarten im Park',
    'prem.about.title':        'Über das Dorf',
    'prem.about.p1':           "Premantura ist ein Küstenort an der Südspitze Istriens, nahe Kap Kamenjak. Im Ort gibt es Geschäfte, Restaurants und Cafés.",
    'prem.about.p2':           "Kap Kamenjak ist vom Ort mit dem Auto, Fahrrad oder zu Fuß erreichbar.",
    'prem.about.p3':           "Vila Sanja liegt 300 m vom Ortszentrum entfernt.",
    'prem.about.stay':         'Entdecken Sie die Unterkunftsmöglichkeiten in der Vila Sanja.',
    'prem.chk1':               'Supermarkt, Bäckerei & Apotheke im Dorf',
    'prem.chk2':               'Restaurants und Cafés an der Uferpromenade',
    'prem.chk3':               'Pula Stadtzentrum ~20 Min. mit dem Auto',
    'prem.chk4':               'Eingang Kap Kamenjak ~5 Min. mit dem Auto',
    'prem.chk5':               'Rovinj ~45 Min., Poreč ~1 Std. mit dem Auto',
    'prem.chk6':               "Unterkunft für Familien",

    /* BEACHES page */
    'bch.hero':      'Rt Kamenjak',
    'bch.crumb':     'Rt Kamenjak',
    'bch.intro.h2':  "Kap Kamenjak",
    'bch.intro.p':   "Kap Kamenjak ist ein Schutzgebiet an der Südspitze Istriens, etwa 5 Autominuten von Vila Sanja entfernt. Es bietet Fels- und Kiesbuchten, Klippen, Wanderwege und Strandbars.",
    'bch.intro.fig': 'Luftaufnahme der türkisfarbenen Buchten von Kap Kamenjak, die sich in die Adria erstrecken.',
    'bch.badge.rocky': 'Felsbuchten (30+)',
    'bch.badge.cliff': 'Klippenspringen',
    'bch.badge.sandy': 'Sandstrand: Mali Portić',
    'bch.badge.bars':  '8+ Strandbars',
    'bch.badge.park':  'Geschützter Naturpark',
    'bch.entry.h3':  'Einfahrt & Parken',
    'bch.entry.p':   'Fußgänger und Radfahrer haben freien Eintritt. Für Fahrzeuge ist eine Tageskarte erforderlich, erhältlich an der Einfahrtschranke (aktuelle Saisonpreise auf kamenjak.hr). Die Straße im Park beginnt als Asphalt und geht dann in unbefestigten Schotter über; das Tempolimit beträgt 20 km/h. Parkplätze sind nahe jeder Bucht ausgeschildert, und am Safari Bar gibt es einen großen Parkplatz.',
    'bch.entry.l1':  'Nehmen Sie die Karte am Eingang, sie zeigt jede Bucht, Bar und Einrichtung',
    'bch.entry.l2':  'Das Mobilfunksignal im Park ist unzuverlässig, laden Sie vorab eine Offline-Karte herunter',
    'bch.entry.l3':  'Das Tor öffnet früh morgens; wer auf dem Höhepunkt der Saison vor 10 Uhr kommt, trifft deutlich weniger Trubel',
    'bch.what.h2':   'Welche Strände erwarten Sie',
    'bch.rocky.fig': 'Eine typische Felsbucht im Karst von Kamenjak, klares Wasser, weißer Kies und vollkommene Abgeschiedenheit.',
    'bch.rocky.h3':  'Fels- und Kiesbuchten',
    'bch.rocky.p1':  'Die meisten Strände von Kamenjak sind felsig mit kleinen weißen Kiesabschnitten, typische istrische Karstküste. Das Wasser ist außergewöhnlich klar und dicht unter der Oberfläche tief, mit mehreren Metern Sichtweite an ruhigen Tagen.',
    'bch.rocky.tip': 'Wasserschuhe werden für einen bequemen Ein- und Ausstieg an Felsenbuchten dringend empfohlen.',
    'bch.sand.fig':  'Mali Portić, der einzige Sandstrand von Kap Kamenjak, schattig und familienfreundlich.',
    'bch.sand.h3':   'Mali Portić - Der Sandstrand',
    'bch.sand.p1':   'Der einzige echte Sandstrand am Kap. Er ist klein und natürlich beschattet, mit einer Strandbar direkt vor Ort. Beliebt bei Familien mit Kleinkindern, kommen Sie früh, um in der Hauptsaison einen Platz zu sichern.',
    'bch.sand.tip':  'Einer der wenigen Orte auf Kamenjak, wo Sie keine Wasserschuhe benötigen.',
    'bch.cliff.fig': 'Klippenspringen an einem der vielen Sprungpunkte von Kamenjak, die Höhen reichen von einfach bis anspruchsvoll.',
    'bch.cliff.h3':  'Klippensprung-Spots',
    'bch.cliff.p1':  "Am Kap gibt es Klippen unterschiedlicher Höhe, von denen ins Meer gesprungen wird.",
    'bch.cliff.tip': 'Prüfen Sie immer die Wassertiefe unten, bevor Sie springen. Tauchen Sie niemals kopfüber von einer Klippe.',
    'bch.fam.fig':   "Eine Kiesbucht nahe der Safari Bar.",
    'bch.fam.h3':    'Familienfreundliche Spots',
    'bch.fam.p1':    'Mehrere Kiesbuchten bieten einen flachen Einstieg, der für Kinder geeignet ist. Suchen Sie nach Stränden in der Nähe des Safari Bar-Bereichs und Mali Portić. Das seichte, ruhige Wasser auf der Westseite des Kaps ist in der Regel sanfter als die exponierten östlichen Klippen.',
    'bch.fam.tip':   'Nehmen Sie die Eintrittskarte mit Karte, sie kennzeichnet die sanftesten Strände mit Familiensymbolen.',
    'bch.high.h2':   "Orte am Kap",
    'bch.safari.fig': "Sitzplätze im Freien an der Safari Bar.",
    'bch.safari.p1': "Die Safari Bar liegt am Meer, umgeben von Pflanzen. Sie bietet Holztische und Blick auf die Adria.",
    'bch.safari.l1': 'Cheesecake früh bestellen, er ist schnell ausverkauft',
    'bch.safari.l2': 'Große Seilschaukeln, perfekt für Fotos',
    'bch.safari.l3': 'Hundefreundlich mit Wasserspendern vor Ort',
    'bch.safari.l4': 'Großer Parkplatz in der Nähe, am einfachsten mit dem Auto erreichbar',
    'bch.safari.l5': "Meerblick bei Sonnenuntergang",
    'bch.swing.fig': 'Die ikonischen Seilschaukeln der Safari Bar, ein beliebter Fotomotiv für Besucher.',
    'bch.cave.h3':   "Felsbuchten",
    'bch.cave.p1':   "Das Kap hat Kalksteinklippen und Felsbuchten. Einige Buchten sind nur über unebene Felsen erreichbar.",
    'bch.cave.tip':  "Bringen Sie Wasser und Verpflegung mit; abgelegene Buchten haben keine Einrichtungen.",
    'bch.cave.fig':  'Kristallklares türkisfarbenes Wasser zwischen weißen Kalksteinklippen an Kap Kamenjak.',
    'bch.dino.fig':  'Fossilierte Dinosaurier-Fußabdrücke, direkt im Küstenfels von Kap Kamenjak erhalten.',
    'bch.dino.h3':   'Dinosaurier-Fußabdruckpfad',
    'bch.dino.p1':   'Ein 15-20-minütiger Wanderweg durch bewaldetes Gelände führt zu fossilierten Dinosaurier-Fußabdrücken, die direkt im Küstenfels erhalten sind. Lehrreiche Tafeln entlang der Route erklären das prähistorische Leben in Istrien.',
    'bch.dino.tip':  'Der Weg ist uneben und nicht für Kinderwagen geeignet. Tragen Sie festes Schuhwerk, Flip-Flops genügen nicht.',
    'bch.act.h2':    'Aktivitäten am Kap',
    'bch.act.swim.h4':   'Schwimmen & Schnorcheln',
    'bch.act.swim.p':    'Das Wasser um Kamenjak gehört zu den klarsten in der Adria. Sichtweiten von mehreren Metern sind normal. Bringen Sie eine Schnorchelmaske, der felsige Meeresgrund ist Heimat von Seeigeln, Fischen und gelegentlich Tintenfischen.',
    'bch.act.kayak.h4':  'Kajak- & SUP-Verleih',
    'bch.act.kayak.p':   "Am Kap können Kajaks und SUP-Boards gemietet werden. Einige Buchten sind vom Meer aus erreichbar.",
    'bch.act.kayak.fig': "Kajakfahren entlang der Küste von Kap Kamenjak.",
    'bch.act.cycle.h4':  'Radfahren',
    'bch.act.cycle.p':   'Die Einfahrt mit dem Fahrrad ist kostenlos. Das Gelände ist stellenweise anspruchsvoll, Schotterpisten und einige Hügel, daher empfiehlt sich ein Hybrid- oder Mountainbike. Fahren Sie früh morgens, um der Mittagshitze zu entgehen. Gute Kondition erforderlich.',
    'bch.act.aqua.h4':   'Aquapark',
    'bch.act.aqua.p':    'Ein aufblasbarer Wasserpark wird saisonal am Kap aufgebaut, großer Spaß für Kinder und Teenager. Aktuelle Saison-Termine und Standort erfahren Sie am Parkeingang.',
    'bch.act.sunset.fig':"Sonnenuntergang am Kap Kamenjak.",
    'bch.nat.h2':    'Natur & Tierwelt',
    'bch.nat.intro': 'Kap Kamenjak ist nicht nur wegen seiner Küste ein Naturschutzgebiet, sondern auch wegen seiner außergewöhnlichen Artenvielfalt. Bitte bleiben Sie auf markierten Wegen und pflücken Sie keine Pflanzen.',
    'bch.nat.fig':   'Wildorchideen in Blüte am Kap Kamenjak, zwei der 30+ Arten hier sind nirgendwo sonst auf der Erde zu finden.',
    'bch.nat.flora.h3': 'Außergewöhnliche Flora & Fauna',
    'bch.nat.l1':    '30+ Orchideenarten, darunter zwei endemische Arten dieses Kaps. Der Frühling ist die beste Zeit, sie in Blüte zu sehen.',
    'bch.nat.l2':    '~50 Schmetterlingsarten, eines der artenreichsten Schmetterlingshabitate Istriens. Suchen Sie in sonnigen Lichtungen zwischen den Kiefern.',
    'bch.nat.l3':    'Haifischeier (Meerjungfrauen-Geldbörsen), lederartige schwarze Beutel, die manchmal angeschwemmt werden, ein Zeichen für gesundes Meeresleben in der Nähe.',
    'bch.nat.l4':    'Seevögel & Eichhörnchen, verschiedene Seevögel brüten entlang der Klippen; Eichhörnchen werden gelegentlich im Kiefernwald gesichtet.',
    'bch.nat.note':  'Alle Pflanzen am Kap stehen unter gesetzlichem Schutz, bitte alles so lassen, wie Sie es vorgefunden haben.',
    'bch.tips.h2':   'Praktische Tipps für Ihren Besuch',
    'bch.tips.banner':    'Kaufen Sie in Premantura ein, bevor Sie das Kap betreten. Im Dorf gibt es einen Supermarkt und eine Bäckerei. Essen und Trinken im Park sind an den Bars erhältlich, die Auswahl ist jedoch begrenzt und die Preise höher, besonders zu Stoßzeiten.',
    'bch.tips.sun.h4':    'Sonnenschutz',
    'bch.tips.sun.p':     'Die meisten Buchten haben wenig oder gar keinen Schatten. Bringen Sie Sonnencreme mit hohem Lichtschutzfaktor, einen Hut und einen Sonnenschirm mit. Meiden Sie den Strand zwischen 12:00 und 15:00 Uhr im Juli und August.',
    'bch.tips.shoes.h4':  'Schuhwerk',
    'bch.tips.shoes.p':   'Wasserschuhe für felsige Strandabschnitte, und festes Schuhwerk wenn Sie den Dinosaurierpfad begehen oder die Innenwege erkunden möchten. Flip-Flops sind für die Bars in Ordnung.',
    'bch.tips.mobile.h4': 'Mobilfunk & Karten',
    'bch.tips.mobile.p':  'Das Mobilfunksignal ist in vielen Teilen des Kaps schwach oder nicht vorhanden. Laden Sie eine Offline-Karte herunter, bevor Sie ankommen, und nehmen Sie eine Papierkarte an der Einfahrtschranke.',
    'bch.tips.time.h4':   'Die besten Besuchszeiten',
    'bch.tips.time.p':    "Frühmorgens und am späten Nachmittag ist es meist kühler. An Werktagen kann es im Juli und August weniger Besucher geben als am Wochenende.",
    'bch.tips.bring.h4':  'Was mitnehmen',
    'bch.tips.bring.l1':  'Viel Wasser',
    'bch.tips.bring.l2':  'Snacks aus dem Dorf',
    'bch.tips.bring.l3':  'Wasserdichte Handyhülle',
    'bch.tips.bring.l4':  'Schnorchelmaske',
    'bch.tips.bring.l5':  'Sonnenschirm',
    'bch.tips.getting.h4':'Anreise von der Vila Sanja',
    'bch.tips.getting.p': 'Der Eingang zum Kap Kamenjak ist etwa 5 Minuten mit dem Auto von der Vila Sanja entfernt. Folgen Sie den Schildern für "Rt Kamenjak" vom Dorf aus. Mit dem Fahrrad ist es möglich, erfordert aber Kondition, die Strecke im Park hat unebenes Gelände.',
    'bch.cta.p':     "Unterkünfte nahe Kap Kamenjak finden Sie bei den Buchungsoptionen.",
    'bch.cta.book':  'Aufenthalt buchen',
    'bch.back':      'Zurück zu Premantura',
    'bch.cta.btn':   'Kontaktieren Sie uns zur Reiseplanung',

    /* ATTRACTIONS page */
    'atr.hero':          'Lokale Sehenswürdigkeiten',
    'atr.crumb':         'Lokale Sehenswürdigkeiten',
    'atr.intro':         "Ein Überblick über historische Stätten, Naturgebiete und Veranstaltungen bei Premantura und Pula.",
    'atr.cat.roman':     'Römisches Pula & historische Stätten',
    'atr.arena.fig':     'Die Pula-Arena, eines der besterhaltenen römischen Amphitheater der Welt.',
    'atr.arena.p':       "Ein römisches Amphitheater aus dem 1. Jahrhundert. Hier finden das Pula Film Festival und Konzerte statt.",
    'atr.arena.loc':     'Stadtzentrum Pula · ~20 Min. mit dem Auto',
    'atr.forum.p':       "Ein Platz in der Altstadt von Pula, neben dem Augustustempel und dem Rathaus.",
    'atr.august.p':      'Ein bemerkenswert gut erhaltener römischer Tempel aus dem 1. Jahrhundert v. Chr., gewidmet der Göttin Roma und Kaiser Augustus. Liegt am Forum.',
    'atr.arch.p':        'Der Bogen der Sergier ("Goldenes Tor"), ein Triumphbogen aus 29-27 v. Chr. am Eingang zur Altstadt. Einer der ältesten und besterhaltenen römischen Bögen der Welt.',
    'atr.hercules.p':    'Das Herkulestor, das älteste römische Denkmal in Pula aus dem 1. Jahrhundert v. Chr. Ein einbogiges Tor mit einem gemeißelten Herkuleskopf über dem Bogen.',
    'atr.kastel.p':      'Die venezianische Festung, im 17. Jahrhundert an der Stelle des ursprünglichen römischen Kapitols erbaut, mit Panoramablick über Pula und den Hafen. Beherbergt das Historische Museum Istriens.',
    'atr.baptistery.p':  'Baptisterium der Heiligen Dreifaltigkeit, eine frühchristliche Rotunde aus dem 6. Jahrhundert, eines der schönsten Beispiele frühbyzantinischer Architektur in Istrien.',
    'atr.walls.p':       'Die römischen und mittelalterlichen Stadtmauern und -tore von Pula, die die Altstadt umschließen. Mehrere Türme und Torpassagen sind erhalten und können besichtigt werden.',
    'atr.cat.nature':    'Natur & Outdoor',
    'atr.np.badge':      'Nationalpark',
    'atr.brijuni.p':     'Der Nationalpark Brijuni, ein Archipel aus 14 Inseln mit römischen Ruinen, einem Safaripark mit exotischen Tieren, unberührten Stränden und Titos berühmter Sommerresidenz. Mit der Fähre von Fažana erreichbar.',
    'atr.vizula.p':      'Eine malerische Halbinsel bei Medulin mit einem Archäologiepark, der Überreste einer römischen Villa rustica und einer frühchristlichen Basilika freigelegt hat, umgeben von Wanderwegen und Meerblick.',
    'atr.zlatni.p':      'Waldpark Goldenes Kap in Rovinj, ein beliebter Küstenwald mit Wander- und Radwegen durch Kiefern und Zypressen, die in schönen Felsbuchten an der Adria enden.',
    'atr.palud.p':       "Palud ist ein Vogelschutzgebiet nahe Rovinj mit Feuchtgebieten und Möglichkeiten zur Vogelbeobachtung.",
    'atr.sestrice.p':    'Die Zwei-Schwestern-Inseln, ein Paar kleiner unbewohnter Inseln vor der Küste bei Premantura. Ein beliebtes Ziel für Bootsausflüge, Schnorcheln und ruhiges Schwimmen in klarem Wasser.',
    'atr.cat.hidden':    "Weitere Orte",
    'atr.fantazija.p':   "Der Steinbruch Fantazija ist eine geologische Stätte nahe Rovinj mit sichtbaren Kalksteinschichten.",
    'atr.dvigrad.p':     'Eine bemerkenswert gut erhaltene mittelalterliche Geisterstadt in Zentralistrien, im 17. Jahrhundert verlassen. Ihre Türme, Mauern und Kirchenruinen erheben sich aus dem Wald, eine der stimmungsvollsten Stätten Istriens.',
    'atr.standrija.p':   'Eine romantische Burgruine auf der Insel Sv. Andrija, nur per Boot zugänglich. Die überwucherte Festung bietet mystische Atmosphäre und wunderschöne Ausblicke auf das umliegende Meer und die Küste.',
    'atr.cat.events':    'Events & Kultur',
    'atr.filmfest.p':    "Das Pula Film Festival findet in der Arena von Pula statt.",
    'atr.pulanight.p':   'Pula Nacht, eine beliebte Sommerabendveranstaltung, bei der sich die Altstadtstraßen mit Musik, Künstlern, Essensständen und Kultur füllen. Ein lebendiges Fest des Stadterbes.',
    'atr.gourmet.p':     "Märkte und Restaurantveranstaltungen mit istrischen Speisen, Wein und Olivenöl.",
    'atr.handmade.p':    "Ein Markt mit lokalem Schmuck, Keramik, Textilien, Lebensmitteln und Kunsthandwerk.",
    'atr.back':          'Zurück zu Premantura',
    'atr.bch.btn':       'Strände erkunden',

    /* TOWNS page */
    'twn.hero':          'Nahe Städte',
    'twn.intro':         "Orte in der Umgebung von Premantura mit Entfernungen ab Vila Sanja.",
    'twn.medulin.desc':  'Der nächste Ferienort mit einem langen Sandstrand, einer belebten Promenade, Restaurants und einem Supermarkt. Ideal für einen Abendspaziergang oder einen größeren Einkauf.',
    'twn.banjole.desc':  "Ein Küstenort mit einem kleinen Hafen und Restaurants.",
    'twn.liznjan.desc':  'Ein kleines Dorf mit lokalem Charme, umgeben von Olivenhainen und Weinbergen. In der Nähe mehrerer Kiesbuchten und der Küstenlinie der Bucht von Ližnjan-Medulin.',
    'twn.pula.desc':     'Die Hauptstadt Istriens, Heimat eines der besterhaltenen römischen Amphitheater der Welt. Ebenfalls sehenswert: das Forum, der Augustustempel, der Triumphbogen und die Altstadt. Internationaler Flughafen in der Nähe.',
    'twn.stinjan.desc':  'Ein Küstenvorort nordwestlich von Pula mit einem beliebten Strand und Campingplatz. Einfacher Zugang zu Pulas Annehmlichkeiten bei Unterkunft am Wasser.',
    'twn.muntic.desc':   'Ein kleines istrisches Binnenlanddorf, umgeben von Ackerland und typischer istrischer Landschaft. Ein Einblick in die ruhigere, ländliche Seite der Halbinsel.',
    'twn.valbandon.desc':'Eine Küstensiedlung bei Fažana mit einer ruhigen Bucht, Campingplätzen und einfachem Zugang zur Brijuni-Fähre. Beliebt bei Familien und Seglern.',
    'twn.fazana.desc':   'Ein charmantes Fischerstädtchen und die wichtigste Abfahrtsstelle für den Nationalpark Brijuni. Schöne Hafenpromenade, frische Meeresfrüchte-Restaurants und ein lebhafter lokaler Markt.',
    'twn.brijuni.desc':  'Ein Nationalpark-Archipel aus 14 Inseln vor Fažana, bekannt für seinen Safaripark, römische Ruinen und als ehemaliger Sommersitz des jugoslawischen Staatschefs Tito. Mit der Fähre von Fažana erreichbar.',
    'twn.vodnjan.desc':  'Bekannt für seine außergewöhnlich gut erhaltenen mumifizierten Heiligen in der Kirche des Hl. Blasius, eine der ungewöhnlichsten Sehenswürdigkeiten Istriens. Die Altstadt besticht durch venezianische Architektur und Trüffelläden.',
    'twn.peroj.desc':    'Ein ruhiges Dorf mit interessanter Geschichte, im 17. Jahrhundert von montenegrinischen Familien besiedelt, mit eigener orthodoxer Kirche. In der Nähe des Strandes von Peroj und mit Blick auf die Brijuni-Inseln.',
    'twn.soon.h2':    'Weitere Inhalte folgen bald',
    'twn.soon.p':     "Der Reiseführer behandelt Pula, Rovinj, Poreč, Motovun und weitere Orte in Istrien.",
    'twn.back':       'Zurück zu Premantura',
    'twn.bch.btn':    'Strände erkunden',

    /* SHARED - Map links */
    'map.view':       ' Auf der Karte anzeigen',
    'map.venue':      ' Veranstaltungsort auf der Karte',
    'map.area':       ' Gebiet auf der Karte',
    'bch.map.cape':   ' Rt Kamenjak auf der Karte anzeigen',
    'bch.map.mali':   ' Mali Portić auf der Karte anzeigen',

    /* BOOKING page */
    'bk.hero':         'Aufenthalt buchen',
    'bk.title':        'Wie möchten Sie buchen?',
    'bk.sub':          "Buchen Sie online oder kontaktieren Sie die Gastgeber direkt.",
    'bk.direct.price': 'Günstigerer Preis',
    'bk.online.title': 'Über Booking.com buchen',
    'bk.online.desc':  'Sichere, sofortige Online-Buchung. Verwalten Sie Ihre Reservierung jederzeit.',
    'bk.online.l1':    'Sofortige Bestätigung',
    'bk.online.l2':    'Sichere Zahlung',
    'bk.online.l3':    'Einfache Stornierung',
    'bk.online.l4':    "Aktuelle Preise und Verfügbarkeit",
    'bk.online.btn':   'Auf Booking.com buchen',
    'bk.direct.title': 'Direkt kontaktieren',
    'bk.direct.desc':  "Kontaktieren Sie die Gastgeber zur Verfügbarkeit, zu Reisedaten und Unterkunftswünschen.",
    'bk.direct.l1':    'Persönlicher Service',
    'bk.direct.l2':    'Flexible Absprachen',
    'bk.direct.l3':    'Sonderwünsche willkommen',
    'bk.direct.l4':    'Wir sprechen EN & DE',
    'bk.direct.btn':   'Kontaktseite ansehen',
  }
};

/* ── Engine ── */
/* Shared interface and accommodation captions. */
Object.assign(LANG_DATA.en, {
  "primary.cta": "Contact for availability",
  "photo.exterior": "Vila Sanja exterior",
  "photo.dpl": "Duplex apartment: kitchen, living area and internal stairs",
  "photo.apt": "Apartment: living area and balcony entrance",
  "photo.rm": "Double room with balcony access",
  "gallery.label": "Accommodation photographs",
  "gallery.photo": "Photo",
  "stay.details": "Layout and amenities",
  "stay.access": "Access information",
  "stay.stairs": "Access to the upper floor is by stairs. Please contact the hosts to discuss access requirements before booking.",
  "stay.booking": "Availability and reservations",
  "stay.enquiry": "Contact Sanja and Matej for dates, prices and questions about this accommodation.",
  "booking.direct.label": "Sanja & Matej",
  "booking.online.label": "Online booking",
  "counter.unavailable": "Visitor statistics are currently unavailable."
});
Object.assign(LANG_DATA.hr, {
  "primary.cta": "Upit za dostupnost",
  "photo.exterior": "Vanjski izgled Vile Sanja",
  "photo.dpl": "Dupleks apartman: kuhinja, dnevni prostor i unutarnje stepenice",
  "photo.apt": "Apartman: dnevni prostor i izlaz na balkon",
  "photo.rm": "Dvokrevetna soba s izlazom na balkon",
  "gallery.label": "Fotografije smještaja",
  "gallery.photo": "Fotografija",
  "stay.details": "Raspored i sadržaji",
  "stay.access": "Informacije o pristupu",
  "stay.stairs": "Pristup gornjoj etaži je stepenicama. Prije rezervacije kontaktirajte domaćine za pitanja o pristupu.",
  "stay.booking": "Dostupnost i rezervacije",
  "stay.enquiry": "Kontaktirajte Sanju i Mateja za termine, cijene i pitanja o ovom smještaju.",
  "booking.direct.label": "Sanja & Matej",
  "booking.online.label": "Online rezervacija",
  "counter.unavailable": "Statistika posjeta trenutačno nije dostupna."
});
Object.assign(LANG_DATA.de, {
  "primary.cta": "Verfügbarkeit anfragen",
  "photo.exterior": "Außenansicht der Vila Sanja",
  "photo.dpl": "Maisonette-Apartment: Küche, Wohnbereich und Innentreppe",
  "photo.apt": "Apartment: Wohnbereich und Balkonzugang",
  "photo.rm": "Doppelzimmer mit Balkonzugang",
  "gallery.label": "Unterkunftsfotos",
  "gallery.photo": "Foto",
  "stay.details": "Aufteilung und Ausstattung",
  "stay.access": "Informationen zum Zugang",
  "stay.stairs": "Der Zugang zum Obergeschoss erfolgt über Treppen. Besprechen Sie Anforderungen an den Zugang vor der Buchung mit den Gastgebern.",
  "stay.booking": "Verfügbarkeit und Reservierung",
  "stay.enquiry": "Kontaktieren Sie Sanja und Matej zu Terminen, Preisen und Fragen zu dieser Unterkunft.",
  "booking.direct.label": "Sanja & Matej",
  "booking.online.label": "Online-Buchung",
  "counter.unavailable": "Die Besucherstatistik ist derzeit nicht verfügbar."
});


Object.assign(LANG_DATA.en, {"gallery.open": "Open photograph", "gallery.previous": "Previous photograph", "gallery.next": "Next photograph", "gallery.close": "Close photographs"});
Object.assign(LANG_DATA.hr, {"gallery.open": "Otvori fotografiju", "gallery.previous": "Prethodna fotografija", "gallery.next": "Sljedeća fotografija", "gallery.close": "Zatvori fotografije"});
Object.assign(LANG_DATA.de, {"gallery.open": "Foto öffnen", "gallery.previous": "Vorheriges Foto", "gallery.next": "Nächstes Foto", "gallery.close": "Fotos schließen"});


Object.assign(LANG_DATA.en, {"atr.place.0": "Pula Arena", "atr.place.2": "Temple of Augustus", "atr.place.3": "Arch of the Sergii", "atr.place.4": "Hercules' Gate", "atr.place.5": "Pula Fortress", "atr.place.6": "Holy Trinity Baptistery", "atr.place.7": "City walls and gates", "atr.place.8": "Brijuni Islands", "atr.place.10": "Zlatni Rt Forest Park", "atr.place.11": "Palud Wetland", "atr.place.12": "Two Sisters Islands", "atr.place.13": "Fantazija Quarry", "atr.place.15": "Castle on St Andrew's Island", "atr.place.17": "Pula Night"});
Object.assign(LANG_DATA.hr, {"atr.place.0": "Pulska arena", "atr.place.2": "Augustov hram", "atr.place.3": "Slavoluk Sergijevaca", "atr.place.4": "Herkulova vrata", "atr.place.5": "Kaštel – Mletačka utvrda", "atr.place.6": "Krstionica Sv. Trojstva", "atr.place.7": "Gradski bedemi i vrata", "atr.place.8": "Otočje Brijuni", "atr.place.10": "Park šuma Zlatni rt", "atr.place.11": "Močvara Palud", "atr.place.12": "Otoci Dvije Sestrice", "atr.place.13": "Kamenolom Fantazija", "atr.place.15": "Dvorac na otoku Sv. Andrije", "atr.place.17": "Pulska noć"});
Object.assign(LANG_DATA.de, {"atr.place.0": "Arena von Pula", "atr.place.2": "Augustustempel", "atr.place.3": "Sergierbogen", "atr.place.4": "Herkulestor", "atr.place.5": "Kastell von Pula", "atr.place.6": "Dreifaltigkeitsbaptisterium", "atr.place.7": "Stadtmauern und Tore", "atr.place.8": "Brijuni-Inseln", "atr.place.10": "Waldpark Zlatni Rt", "atr.place.11": "Feuchtgebiet Palud", "atr.place.12": "Inseln Dvije Sestrice", "atr.place.13": "Steinbruch Fantazija", "atr.place.15": "Schloss auf der Insel Sveti Andrija", "atr.place.17": "Pula Night"});

Object.assign(LANG_DATA.en, {'twn.map': 'View on map'});
Object.assign(LANG_DATA.hr, {'twn.map': 'Pogledaj na karti'});
Object.assign(LANG_DATA.de, {'twn.map': 'Auf der Karte ansehen'});

Object.assign(LANG_DATA.en, {'prem.card.towns.tagline': 'Harbours, village lanes and Istrian town squares.'});
Object.assign(LANG_DATA.hr, {'prem.card.towns.tagline': 'Lučice, seoske ulice i istarski trgovi.'});
Object.assign(LANG_DATA.de, {'prem.card.towns.tagline': 'Häfen, Dorfgassen und istrische Stadtplätze.'});

Object.assign(LANG_DATA.en, {'photo.credits.title': 'Photo credits', 'photo.credits.free': 'Free use permitted by the copyright holder.', 'photo.credits.changes': 'Photographs resized and converted to WebP; cropped to fit their layouts.'});
Object.assign(LANG_DATA.hr, {'photo.credits.title': 'Autori fotografija', 'photo.credits.free': 'Nositelj autorskih prava dopušta slobodnu uporabu.', 'photo.credits.changes': 'Fotografije su smanjene i pretvorene u WebP; prikaz je izrezan prema rasporedu.'});
Object.assign(LANG_DATA.de, {'photo.credits.title': 'Bildnachweise', 'photo.credits.free': 'Freie Nutzung vom Rechteinhaber gestattet.', 'photo.credits.changes': 'Fotos verkleinert und in WebP konvertiert; für das Layout zugeschnitten.'});

Object.assign(LANG_DATA.en, {'abt.property.title': 'The house'});
Object.assign(LANG_DATA.hr, {'abt.property.title': 'Kuća'});
Object.assign(LANG_DATA.de, {'abt.property.title': 'Das Haus'});

Object.assign(LANG_DATA.en, {"contact.call": "Call", "contact.sms": "SMS", "contact.email": "Email", "contact.name": "Your name", "contact.arrival.title": "Location and arrival", "contact.arrival.text": "Please tell the hosts your expected arrival time and arrange any arrival outside the stated hours in advance.", "contact.enquiry.title": "Your stay enquiry", "contact.enquiry.note": "Prepare your enquiry, then review and send it through your email app.", "contact.confirm": "The hosts will confirm availability and the final price.", "contact.arrival": "Arrival date", "contact.departure": "Departure date", "contact.guests": "Number of guests", "contact.any": "Not decided yet", "contact.message": "Questions or special requests", "contact.prepare": "Prepare enquiry", "contact.preview": "Review your enquiry", "contact.open": "Open in email app", "contact.copy": "Copy enquiry", "contact.ready": "Your enquiry is ready. Review it below, then open your email app to send it.", "contact.copied": "Enquiry copied.", "contact.copyfailed": "Copy is unavailable. Select and copy the enquiry text below.", "contact.dateerror": "Departure must be after arrival.", "contact.guesterror": "This accommodation accepts up to {count} guests.", "contact.subject": "Vila Sanja: stay enquiry", "contact.unspecified": "Not specified", "contact.nights.one": "1 night", "contact.nights.many": "{count} nights", "contact.maxguests": "Up to {count} guests", "stay.other": "Other accommodations"});
Object.assign(LANG_DATA.hr, {"contact.call": "Nazovi", "contact.sms": "SMS", "contact.email": "E-mail", "contact.name": "Vaše ime", "contact.arrival.title": "Lokacija i dolazak", "contact.arrival.text": "Javite domaćinima očekivano vrijeme dolaska i unaprijed dogovorite dolazak izvan navedenog vremena.", "contact.enquiry.title": "Upit za boravak", "contact.enquiry.note": "Pripremite upit, zatim ga pregledajte i pošaljite u svojem programu za e-poštu.", "contact.confirm": "Domaćini potvrđuju dostupnost i konačnu cijenu.", "contact.arrival": "Datum dolaska", "contact.departure": "Datum odlaska", "contact.guests": "Broj gostiju", "contact.any": "Još nisam odlučio/la", "contact.message": "Pitanja ili posebni zahtjevi", "contact.prepare": "Pripremi upit", "contact.preview": "Pregledajte upit", "contact.open": "Otvori u programu za e-poštu", "contact.copy": "Kopiraj upit", "contact.ready": "Upit je pripremljen. Pregledajte ga pa otvorite program za e-poštu kako biste ga poslali.", "contact.copied": "Upit je kopiran.", "contact.copyfailed": "Kopiranje nije dostupno. Označite i kopirajte tekst upita u nastavku.", "contact.dateerror": "Datum odlaska mora biti nakon datuma dolaska.", "contact.guesterror": "Ovaj smještaj prima najviše {count} gostiju.", "contact.subject": "Vila Sanja: upit za boravak", "contact.unspecified": "Nije navedeno", "contact.nights.one": "1 noćenje", "contact.nights.many": "{count} noćenja", "contact.maxguests": "Do {count} gostiju", "stay.other": "Ostali smještaj"});
Object.assign(LANG_DATA.de, {"contact.call": "Anrufen", "contact.sms": "SMS", "contact.email": "E-Mail", "contact.name": "Ihr Name", "contact.arrival.title": "Lage und Anreise", "contact.arrival.text": "Teilen Sie den Gastgebern Ihre voraussichtliche Ankunftszeit mit und vereinbaren Sie eine Anreise außerhalb der angegebenen Zeiten im Voraus.", "contact.enquiry.title": "Anfrage für Ihren Aufenthalt", "contact.enquiry.note": "Bereiten Sie Ihre Anfrage vor, prüfen Sie diese und versenden Sie sie anschließend mit Ihrem E-Mail-Programm.", "contact.confirm": "Die Gastgeber bestätigen die Verfügbarkeit und den endgültigen Preis.", "contact.arrival": "Anreisedatum", "contact.departure": "Abreisedatum", "contact.guests": "Anzahl der Gäste", "contact.any": "Noch nicht entschieden", "contact.message": "Fragen oder besondere Wünsche", "contact.prepare": "Anfrage vorbereiten", "contact.preview": "Anfrage prüfen", "contact.open": "Im E-Mail-Programm öffnen", "contact.copy": "Anfrage kopieren", "contact.ready": "Ihre Anfrage ist vorbereitet. Prüfen Sie diese und öffnen Sie Ihr E-Mail-Programm zum Versenden.", "contact.copied": "Anfrage kopiert.", "contact.copyfailed": "Kopieren ist nicht verfügbar. Markieren und kopieren Sie den Anfragetext unten.", "contact.dateerror": "Die Abreise muss nach der Anreise liegen.", "contact.guesterror": "Diese Unterkunft bietet Platz für höchstens {count} Gäste.", "contact.subject": "Vila Sanja: Aufenthaltsanfrage", "contact.unspecified": "Nicht angegeben", "contact.nights.one": "1 Nacht", "contact.nights.many": "{count} Nächte", "contact.maxguests": "Bis zu {count} Gäste", "stay.other": "Weitere Unterkünfte"});

Object.assign(LANG_DATA.en, {"ui.dark": "Dark mode", "ui.light": "Light mode", "ui.switchDark": "Switch to dark mode", "ui.switchLight": "Switch to light mode", "ui.menuOpen": "Open menu", "ui.menuClose": "Close menu", "ui.backToTop": "Back to top", "ui.skip": "Skip to content", "ui.copyEmail": "Copy email address", "ui.rights": "All rights reserved."});
Object.assign(LANG_DATA.hr, {"ui.dark": "Tamni način", "ui.light": "Svijetli način", "ui.switchDark": "Prebaci na tamni način", "ui.switchLight": "Prebaci na svijetli način", "ui.menuOpen": "Otvori izbornik", "ui.menuClose": "Zatvori izbornik", "ui.backToTop": "Povratak na vrh", "ui.skip": "Preskoči na sadržaj", "ui.copyEmail": "Kopiraj e-adresu", "ui.rights": "Sva prava pridržana."});
Object.assign(LANG_DATA.de, {"ui.dark": "Dunkelmodus", "ui.light": "Heller Modus", "ui.switchDark": "Zum Dunkelmodus wechseln", "ui.switchLight": "Zum hellen Modus wechseln", "ui.menuOpen": "Menü öffnen", "ui.menuClose": "Menü schließen", "ui.backToTop": "Nach oben", "ui.skip": "Zum Inhalt springen", "ui.copyEmail": "E-Mail-Adresse kopieren", "ui.rights": "Alle Rechte vorbehalten."});

function applyLang(lang) {
  if (!LANG_DATA[lang]) lang = 'en';
  const T = LANG_DATA[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    /* Cache original English HTML before first substitution */
    if (!('i18nOrig' in el.dataset)) el.dataset.i18nOrig = el.innerHTML;

    if (lang === 'en') {
      el.innerHTML = el.dataset.i18nOrig;   /* restore original markup */
    } else {
      const v = T[el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    }
  });

  /* Update the nav dropdown label */
  const toggle = document.getElementById('lang-current');
  if (toggle) {
    const label = Array.from(toggle.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
    if (label) label.textContent = lang.toUpperCase();
  }

  /* Highlight active language in dropdown */
  document.querySelectorAll('.lang-option').forEach(a =>
    a.classList.toggle('active', a.dataset.lang === lang)
  );

  try { localStorage.setItem('vs-lang', lang); } catch (e) {}
  document.documentElement.lang = lang;

  /* Keep shared UI chrome labels and aria-labels localized */
  const skip = document.querySelector('.skip-link');
  if (skip && T['ui.skip']) skip.textContent = T['ui.skip'];
  const btt = document.getElementById('back-to-top-btn');
  if (btt && T['ui.backToTop']) btt.setAttribute('aria-label', T['ui.backToTop']);
  document.querySelectorAll('.copy-email-btn').forEach(btn => {
    if (T['ui.copyEmail']) {
      btn.setAttribute('aria-label', T['ui.copyEmail']);
      btn.setAttribute('title', T['ui.copyEmail']);
    }
  });
  const dmBtn = document.getElementById('dark-mode-btn');
  if (dmBtn) updateDarkIcon(dmBtn, document.documentElement.getAttribute('data-theme') || 'light');
  document.querySelectorAll('.footer-copy').forEach(el => {
    if (T['ui.rights']) {
      el.textContent = `\u00a9 ${new Date().getFullYear()} Matej Abramovi\u0107. ${T['ui.rights']}`;
    }
  });
  const mToggle = document.querySelector('.menu-toggle');
  const hNav = document.querySelector('header nav');
  if (mToggle && hNav) {
    const open = hNav.classList.contains('active');
    mToggle.setAttribute('aria-label', open ? (T['ui.menuClose'] || 'Close menu') : (T['ui.menuOpen'] || 'Open menu'));
  }

  document.dispatchEvent(new CustomEvent("site:language", {detail:lang}));
}

function parseRatingText(text) {
  if (!text) return null;
  const regexes = [
    /(\d+(?:\.\d+)?)\s*(?:\/\s*5|out of 5|stars?)/i,
    /overall rating(?: is|:)?\s*(\d+(?:\.\d+)?)/i,
    /rating(?: is|:)?\s*(\d+(?:\.\d+)?)/i,
  ];
  for (const rx of regexes) {
    const match = text.match(rx);
    if (match) return match[1];
  }
  return null;
}

function attemptUpdateGuestRatingFromElfsight() {
  const target = document.getElementById('guest-rating-value');
  if (!target) return false;
  const app = document.querySelector('.elfsight-app-8ae2e8e5-09be-43ec-853b-b421f041f45c');
  if (!app) return false;

  const rating = parseRatingText(app.textContent || '');
  if (rating) {
    if (target.firstChild && target.firstChild.nodeType === Node.TEXT_NODE) {
      target.firstChild.textContent = rating;
    } else {
      target.insertBefore(document.createTextNode(rating), target.firstChild);
    }
    target.dataset.updated = 'true';
    return true;
  }

  const iframes = app.querySelectorAll('iframe');
  for (const iframe of iframes) {
    try {
      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc?.body) continue;
      const innerRating = parseRatingText(doc.body.textContent || '');
      if (innerRating) {
        if (target.firstChild && target.firstChild.nodeType === Node.TEXT_NODE) {
          target.firstChild.textContent = innerRating;
        } else {
          target.insertBefore(document.createTextNode(innerRating), target.firstChild);
        }
        target.dataset.updated = 'true';
        return true;
      }
    } catch (error) {
      // cross-origin iframe access may be blocked
    }
  }
  return false;
}

function scheduleGuestRatingUpdate(retries = 12, delay = 500) {
  if (!document.getElementById('guest-rating-value')) return;
  if (attemptUpdateGuestRatingFromElfsight()) return;
  if (retries > 0) {
    setTimeout(() => scheduleGuestRatingUpdate(retries - 1, delay), delay);
  }
}

function observeElfsightRating() {
  const app = document.querySelector('.elfsight-app-8ae2e8e5-09be-43ec-853b-b421f041f45c');
  if (!app) return;
  const observer = new MutationObserver(() => {
    if (attemptUpdateGuestRatingFromElfsight()) observer.disconnect();
  });
  observer.observe(app, { childList: true, subtree: true, characterData: true });
}

document.addEventListener('DOMContentLoaded', () => {
  let lang = 'en';
  try { lang = localStorage.getItem('vs-lang') || 'en'; } catch (e) {}
  applyLang(lang);

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('header nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        menuToggle.click();
      }
    });
    const syncMenuState = () => {
      const isOpen = nav.classList.contains('active');
      const T = LANG_DATA[document.documentElement.lang] || LANG_DATA.en;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? (T['ui.menuClose'] || 'Close menu') : (T['ui.menuOpen'] || 'Open menu'));
      if (isOpen) {
        const header = document.getElementById('site-header');
        if (header) header.style.transform = '';
      } else {
        document.querySelectorAll('header nav .dropdown').forEach(item => {
          item.classList.remove('mob-open', 'lang-open');
          const toggle = item.querySelector('.dropdown-toggle');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
          item.querySelector('.dropdown-menu').style.display = '';
        });
      }
    };
    syncMenuState();
    window.addEventListener('pageshow', () => {
      nav.classList.remove('active');
      menuToggle.classList.remove('active');
      const header = document.getElementById('site-header');
      if (header) header.style.transform = '';
      syncMenuState();
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      const wasOpen = nav.classList.contains('active');
      const langOpenLi = document.querySelector('header nav .dropdown.lang-open');
      nav.classList.remove('active');
      menuToggle.classList.remove('active');
      syncMenuState();
      if (wasOpen) menuToggle.focus();
      else if (langOpenLi) {
        const lt = document.getElementById('lang-current');
        if (lt) lt.focus();
      }
    });
    window.matchMedia('(max-width: 1200px)').addEventListener('change', () => {
      nav.classList.remove('active');
      menuToggle.classList.remove('active');
      document.querySelectorAll('nav .dropdown-menu').forEach(menu => { menu.style.display = ''; });
      document.querySelectorAll('nav .lang-open, nav .mob-open').forEach(item => {
        item.classList.remove('lang-open', 'mob-open');
      });
      const header = document.getElementById('site-header');
      if (header) header.style.transform = '';
      syncMenuState();
    });
    new MutationObserver(syncMenuState).observe(nav, { attributes: true, attributeFilter: ['class'] });
  }

  const langToggle = document.getElementById('lang-current');
  if (langToggle) {
    const langLi = langToggle.closest('li.dropdown');
    langToggle.setAttribute('aria-haspopup', 'true');
    langToggle.setAttribute('aria-expanded', 'false');
    langToggle.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      langLi.classList.toggle('lang-open');
      langToggle.setAttribute('aria-expanded', String(langLi.classList.contains('lang-open')));
    });

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', e => {
        e.preventDefault();
        applyLang(opt.dataset.lang);
        langLi.classList.remove('lang-open');
        langToggle.setAttribute('aria-expanded', 'false');
        const mT = document.querySelector('.menu-toggle');
        const mN = document.querySelector('header nav');
        if (mT) mT.classList.remove('active');
        if (mN) mN.classList.remove('active');
      });
    });

    document.addEventListener('click', e => {
      if (!langLi.contains(e.target)) {
        langLi.classList.remove('lang-open');
        langToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  scheduleGuestRatingUpdate();
  observeElfsightRating();

  // Back to top button
  const bttBtn = document.getElementById('back-to-top-btn');
  if (bttBtn) {
    window.addEventListener('scroll', function() {
      bttBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    bttBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile navbar hide on scroll (only on small screens)
  (function() {
    var hdr = document.getElementById('site-header');
    if (!hdr) return;
    var lastY = window.scrollY;
    window.addEventListener('scroll', function() {
      if (window.innerWidth > 1200) { hdr.style.transform = ''; return; }
      var y = Math.max(0, window.scrollY);
      const interacting = document.querySelector('header nav.active') || document.documentElement.classList.contains('consent-open');
      if (interacting || y <= 80) {
        hdr.style.transform = '';
        lastY = y;
        return;
      }
      if (Math.abs(y - lastY) < 6) return;
      hdr.style.transform = (y > lastY) ? 'translateY(-100%)' : '';
      lastY = y;
    }, { passive: true });
  })();

  // Copyright year auto-update
  document.querySelectorAll('.footer-copy').forEach(function(el) {
    el.innerHTML = el.innerHTML.replace(/\b20\d{2}\b/, new Date().getFullYear());
  });

  // Clipboard permissions can fail or change while this page is open.
  document.querySelectorAll('.copy-email-btn').forEach(function(btn) {
    let pending = false;
    let resetTimer;
    const status = document.createElement('span');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');
    btn.after(status);
    btn.addEventListener('click', async function() {
      if (pending) return;
      pending = true;
      clearTimeout(resetTimer);
      const icon = btn.querySelector('i');
      const labels = {
        en: ['Email copied.', 'Copy unavailable. Select and copy the email address.'],
        hr: ['E-adresa kopirana.', 'Kopiranje nije dostupno. Označite i kopirajte e-adresu.'],
        de: ['E-Mail-Adresse kopiert.', 'Kopieren nicht verfügbar. E-Mail-Adresse markieren und kopieren.']
      };
      const text = labels[document.documentElement.lang] || labels.en;
      try {
        await navigator.clipboard.writeText(btn.dataset.email || '');
        btn.classList.add('copied');
        if (icon) icon.className = 'fa-solid fa-check';
        status.textContent = text[0];
      } catch (error) {
        btn.classList.remove('copied');
        if (icon) icon.className = 'fa-solid fa-copy';
        status.textContent = text[1];
        const link = btn.parentNode.querySelector('a[href^="mailto:"]');
        if (link) {
          const range = document.createRange();
          range.selectNodeContents(link);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      } finally {
        pending = false;
        resetTimer = setTimeout(() => {
          btn.classList.remove('copied');
          if (icon) icon.className = 'fa-solid fa-copy';
          status.textContent = '';
        }, 4000);
      }
    });
  });

  // Dark mode toggle
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('vs-theme') || 'light'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', savedTheme);

  const darkBtn = document.getElementById('dark-mode-btn');
  if (darkBtn) {
    updateDarkIcon(darkBtn, savedTheme);
    darkBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('vs-theme', next); } catch (e) {}
      updateDarkIcon(darkBtn, next);
    });
  }
});

/* === SWIPE SUPPORT === */
function addSwipe(el, onLeft, onRight) {
  var startX = null, startY = null;
  el.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener('touchcancel', function() {
    startX = null; startY = null;
  }, { passive: true });
  el.addEventListener('touchend', function(e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    startX = null; startY = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return; /* ignore taps and vertical scrolls */
    if (dx < 0) onLeft(); else onRight();
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', function() {
  /* ── Mobile nav dropdowns ── */
  function closeMobDropdowns() {
    document.querySelectorAll('nav li.dropdown.mob-open').forEach(function(li) {
      li.classList.remove('mob-open');
      li.querySelector('.dropdown-toggle').setAttribute('aria-expanded', 'false');
    });
  }

  document.querySelectorAll('nav li.dropdown > a.dropdown-toggle').forEach(function(toggle) {
    if (toggle.id === 'lang-current') return; /* lang toggle has its own handler */
    toggle.setAttribute('aria-haspopup', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function(e) {
      if (window.innerWidth > 1200) return; /* CSS hover handles desktop */
      var li = toggle.closest('li.dropdown');
      if (li.classList.contains('mob-open')) {
        /* second tap → navigate */
        return;
      }
      /* first tap → open submenu, stay on page */
      e.preventDefault();
      closeMobDropdowns();
      li.classList.add('mob-open');
      toggle.setAttribute('aria-expanded', 'true');
    });
  });

  /* Clear mob-open when the sidebar nav closes */
  var navEl = document.querySelector('header nav');
  if (navEl) {
    new MutationObserver(function() {
      if (!navEl.classList.contains('active')) closeMobDropdowns();
    }).observe(navEl, { attributes: true, attributeFilter: ['class'] });
  }

  /* ── Room gallery ── */
  var galleryMain = document.querySelector('.gallery-main');
  if (galleryMain) {
    addSwipe(
      galleryMain,
      function() { var b = document.querySelector('.gallery-arrow.right'); if (b) b.click(); },
      function() { var b = document.querySelector('.gallery-arrow.left');  if (b) b.click(); }
    );
  }

  /* ── Lightbox ── */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    addSwipe(
      lightbox,
      function() { var b = document.getElementById('lbNext'); if (b) b.click(); },
      function() { var b = document.getElementById('lbPrev'); if (b) b.click(); }
    );
  }

  /* ── Slideshows ── */
  document.querySelectorAll('.slideshow-wrap').forEach(function(slideshowWrap) {
    addSwipe(
      slideshowWrap,
      function() { if (slideshowWrap._slideNext) slideshowWrap._slideNext(); },
      function() { if (slideshowWrap._slidePrev) slideshowWrap._slidePrev(); }
    );
  });
});

/* === REVEAL ON SCROLL === */
(function () {
  const SELECTORS = [
    '.card', '.info-card', '.about-card', '.rule-card',
    '.contact-block', '.booking-card', '.host-box',
    '.attr-card', '.beach-tip-card', '.town-card',
    '.preman-hub-card', '.apt-sleep-card', '.apt-amen-col',
    '.about-flex', '.room-intro', '.zigzag-row',
    '.stats-bar', '.beach-highlight', '.faq-item',
    '.section-title', '.divider',
    '.features-bar .feat-chip',
  ].join(', ');

  function initReveal() {
    const els = Array.from(document.querySelectorAll(SELECTORS));
    if (!els.length) return;

    /* stagger siblings that share the same direct parent */
    const byParent = new Map();
    els.forEach(el => {
      const p = el.parentElement;
      if (!byParent.has(p)) byParent.set(p, []);
      byParent.get(p).push(el);
    });
    byParent.forEach(siblings => {
      if (siblings.length > 1) {
        siblings.forEach((el, i) => { el.style.transitionDelay = i * 75 + 'ms'; });
      }
    });

    els.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('visible');
        /* clear stagger delay once animation finishes so hover transitions stay snappy */
        el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
        io.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });

    els.forEach(el => io.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();

function updateDarkIcon(btn, theme) {
  const icon  = btn.querySelector('i');
  const label = btn.querySelector('.dm-label');
  const T = LANG_DATA[document.documentElement.lang] || LANG_DATA.en;
  if (theme === 'dark') {
    if (icon)  icon.className = 'fa-solid fa-sun';
    if (label) label.textContent = T['ui.light'] || 'Light mode';
    btn.setAttribute('aria-label', T['ui.switchLight'] || 'Switch to light mode');
  } else {
    if (icon)  icon.className = 'fa-solid fa-moon';
    if (label) label.textContent = T['ui.dark'] || 'Dark mode';
    btn.setAttribute('aria-label', T['ui.switchDark'] || 'Switch to dark mode');
  }
}
