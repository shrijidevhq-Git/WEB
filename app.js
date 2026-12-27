/* ==========================================================================
   Sri Ji Emporium — Interactive Jewellery Catalog, Gallery & Inquiry Logic
   Atkhamba Bazar, Vrindavan · WhatsApp: +91 99979 47888
   ========================================================================== */

const WHATSAPP_NUMBER = '919997947888';

const CATALOG_ITEMS = [
  {
    id: 'shri-radha-pendant',
    name: 'Shri Radha Stone-Studded Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Signature',
    image: 'images/shri-radha-pendant.jpg',
    note: 'Sparkling stone-studded Devanagari “श्री राधा” pendant in silver tone.',
    description:
      'A luminous devotional pendant crafted with intricate stone-setting across classic Devanagari calligraphy reading “श्री राधा”. Designed for daily wear or heartfelt temple gifting.',
    specs: [
      'Craft: Fine stone-studded calligraphy finish',
      'Metal: Silver jewellery finish',
      'Bail: Smooth hinged top loop for chains',
      'Availability: Ask on WhatsApp for weight & rate',
    ],
  },
  {
    id: 'radhe-seva-balti-handle',
    name: 'Pure Silver Radhe Seva Balti',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/radhe-seva-balti.jpg',
    note: 'Hand-hammered pure silver seva balti with floral rim & “राधे” medallion.',
    description:
      'Elevate your Thakur Ji Seva with timeless grace. Featuring a delicately curved carrying handle, hand-hammered texture, floral embossing, and a central “राधे” crest.',
    specs: [
      'Material: Handcrafted pure silver',
      'Detailing: Hammered body with embossed floral border',
      'Emblem: Central “राधे” devotional medallion',
      'Origin: Sri Ji Emporium, Atkhamba Bazar, Vrindavan',
    ],
  },
  {
    id: 'radhe-seva-balti-vessel',
    name: 'Hammered Silver Radhe Seva Tumbler',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/radhe-seva-kalash.jpg',
    note: 'Classic open-rim silver seva vessel engraved with “राधे” grace.',
    description:
      'Bring devotional elegance to your home temple with this finely hammered silver vessel embossed with blossoming motifs and a serene “राधे” emblem.',
    specs: [
      'Material: Handcrafted pure silver',
      'Style: Fluted lower band & hammered mid-body',
      'Use: Daily Thakur Ji Seva & festive puja',
      'Availability: Multiple sizes on inquiry',
    ],
  },
  {
    id: 'silver-puja-thali-set',
    name: 'Engraved Silver Puja Thali Set',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Complete Set',
    image: 'images/silver-puja-thali.jpg',
    note: 'Ornate silver thali paired with matching engraved katori and glass.',
    description:
      'A rich traditional puja thali featuring continuous floral swirl engraving around a central lotus medallion, paired with a matching bowl and tumbler.',
    specs: [
      'Includes: Engraved thali, katori & glass',
      'Motif: Traditional floral jaal & central lotus',
      'Finish: High-luster polished silver',
      'Ideal for: Home temple, weddings & gifting',
    ],
  },
  {
    id: 'silver-makar-bansuri',
    name: 'Silver Makar Bansuri',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Artisan Piece',
    image: 'images/silver-makar-bansuri.jpg',
    note: 'Spiral-twisted silver devotional rod topped with an ornate Makar motif.',
    description:
      'Crafted with precision spiral fluting and crowned by a traditional engraved Makar head with hanging loop—a distinctive heirloom piece for temple seva.',
    specs: [
      'Finish: Bright engraved silver craft',
      'Stem: Hand-twisted rope pattern',
      'Top Motif: Traditional Makar detailing',
      'Custom sizes available on request',
    ],
  },
  {
    id: 'silver-paduka-strap',
    name: 'Engraved Silver Charan Paduka (Strap)',
    category: 'Charan Paduka',
    priceLabel: 'Price on Request',
    tag: 'Handcrafted',
    image: 'images/silver-paduka-strap.jpg',
    note: 'Pair of sacred silver padukas with floral engraving and arched straps.',
    description:
      'Delicately patterned silver Charan Paduka featuring raised toe rings, cross straps, and recessed floral motifs on the heel—ideal for home altars.',
    specs: [
      'Includes: Matching pair (Left & Right)',
      'Detailing: Chased floral & scroll engraving',
      'Design: Traditional arched toe-strap form',
      'Ideal for: Shringar & temple offerings',
    ],
  },
  {
    id: 'silver-paduka-floral',
    name: 'Floral Embossed Charan Paduka',
    category: 'Charan Paduka',
    priceLabel: 'Price on Request',
    tag: 'Handcrafted',
    image: 'images/silver-paduka-floral.jpg',
    note: 'Sculpted silver padukas accented with raised lotus-flower knobs.',
    description:
      'Traditional flat-base Charan Paduka richly embossed with leafy vine scrolls and raised floral toe studs for timeless devotional placement.',
    specs: [
      'Includes: Matching pair (Left & Right)',
      'Accent: Raised floral knob on each piece',
      'Pattern: Deep embossed vine & blossom motif',
      'Care: Gentle wipe with soft dry cloth',
    ],
  },
  {
    id: 'kamdhenu-cow-calf',
    name: 'Silver Kamdhenu Cow & Calf Idol',
    category: 'Spiritual Decor',
    priceLabel: 'Price on Request',
    tag: 'Sacred Idol',
    image: 'images/kamdhenu-idol.jpg',
    note: 'Polished silver Kamdhenu figurine symbolizing abundance & grace.',
    description:
      'A serene, high-polish silver sculpture of Kamdhenu with her calf—cherished in Indian homes for auspiciousness, harmony, and heartfelt spiritual gifting.',
    specs: [
      'Subject: Kamdhenu cow & calf figurine',
      'Finish: Mirror-polished silver',
      'Placement: Home temple, office or gifting',
      'Inquire on WhatsApp for weight options',
    ],
  },
  {
    id: 'silver-oval-dibbi',
    name: 'Antique Engraved Silver Oval Dibbi',
    category: 'Spiritual Decor',
    priceLabel: 'Price on Request',
    tag: 'Keepsake Box',
    image: 'images/silver-dibbi.jpg',
    note: 'Ornate oval silver box with embossed floral lid and beaded rim.',
    description:
      'A beautifully embossed oval silver keepsake box designed for storing sindoor, kumkum, chandan, small jewels, or cherished spiritual tokens.',
    specs: [
      'Shape: Classic oval fitted-lid box',
      'Artwork: Deeply chased floral relief',
      'Border: Traditional beaded & geometric trim',
      'Use: Jewellery keepsake or puja kumkum box',
    ],
  },
  {
    id: 'gold-krishna-pendant',
    name: 'Gold Murli Manohar Krishna Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Gold Craft',
    image: 'images/gold-krishna-pendant.jpg',
    note: 'Intricately embossed gold pendant depicting Lord Krishna playing the flute.',
    description:
      'A rich traditional temple-style gold pendant showcasing Lord Krishna with his flute amid finely sculpted motifs, topped with a beaded bail loop.',
    specs: [
      'Craft: Deep antique-finish embossed gold work',
      'Subject: Murli Manohar (Shri Krishna)',
      'Bail: Decorative beaded hanging loop',
      'Availability: Inquire on WhatsApp for weight & rate',
    ],
  },
  {
    id: 'silver-lakshmi-pendant',
    name: 'Silver Maa Lakshmi Lotus Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/silver-lakshmi-pendant.jpg',
    note: 'Oxidized silver pendant of Goddess Lakshmi seated on a blooming lotus.',
    description:
      'Finely sculpted oxidized silver pendant portraying Maa Lakshmi holding lotuses and radiating blessings—crafted for auspicious daily wear and festive gifting.',
    specs: [
      'Material: Handcrafted oxidized silver',
      'Motif: Maa Lakshmi seated on lotus pedestal',
      'Bail: Polished tapered silver loop',
      'Availability: Ask on WhatsApp for current price',
    ],
  },
  {
    id: 'silver-arch-diya',
    name: 'Engraved Silver Arched Puja Diya',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/silver-arch-diya.jpg',
    note: 'Ornate silver aarti diya with lotus-petal rim and curved floral handle.',
    description:
      'Traditional craftsmanship for a brighter tomorrow. This sculpted silver puja diya combines a scalloped lotus oil bowl with a gracefully arched, hand-chased handle.',
    specs: [
      'Finish: High-detail engraved silver finish',
      'Design: Scalloped bowl with ergonomic curved arch',
      'Use: Daily aarti, home temple & festive gifting',
      'Origin: Sri Ji Emporium, Atkhamba Bazar, Vrindavan',
    ],
  },
  {
    id: 'gopal-ji-payal',
    name: 'Pure Silver 925 Gopal Ji Payal',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: '925 Silver',
    image: 'images/gopal-ji-payal.jpg',
    note: 'Pair of pure 925 silver anklets crafted for Gopal Ji with sweet ghungroos.',
    description:
      'Delicate traditional anklets made especially for Laddu Gopal Ji / Thakur Ji, finished with dainty silver ghungroo bells that create a gentle devotional chime.',
    specs: [
      'Purity: Pure Silver 925',
      'Made for: Gopal Ji / Thakur Ji shringar',
      'Detail: Traditional ghungroo bell clusters',
      'Multiple sizes available on inquiry',
    ],
  },
  {
    id: 'silver-jhariji',
    name: 'Pure Silver Jhariji (Spouted Kalash)',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/silver-jhariji.jpg',
    note: 'Mirror-polished silver spouted kalash with crisp banded lathe lines.',
    description:
      'An essential vessel for Thakur Ji abhishek and daily seva. Crafted with a flared rim, long slender pouring spout, stable pedestal base, and luminous mirror polish.',
    specs: [
      'Material: Pure silver vessel',
      'Finish: Mirror polish with fine concentric bands',
      'Form: Traditional spouted Jhariji design',
      'Inquire on WhatsApp for capacity & weight',
    ],
  },
  {
    id: 'silver-katori-spoon',
    name: 'Silver Bhog Katori & Engraved Spoon',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Seva Set',
    image: 'images/silver-katori-spoon.jpg',
    note: 'Polished silver bhog bowl paired with a delicately engraved matching spoon.',
    description:
      'A classic minimalist offering set ideal for daily bhog seva, prasad, or auspicious baby & wedding gifting—featuring fine parallel bands on the bowl and floral handle work.',
    specs: [
      'Includes: Silver katori (bowl) & engraved spoon',
      'Finish: Smooth mirror-bright silver',
      'Use: Thakur Ji bhog seva & sacred gifting',
      'Available in custom gram weights',
    ],
  },
  {
    id: 'lakshmi-narayan-idol',
    name: 'Silver Sheshnag Lakshmi-Narayan Idol',
    category: 'Spiritual Decor',
    priceLabel: 'Price on Request',
    tag: 'Sacred Idol',
    image: 'images/lakshmi-narayan-idol.jpg',
    note: 'Detailed antique-finish silver idol under a sculpted Sheshnag canopy.',
    description:
      'An auspicious centerpiece featuring Lord Vishnu and Goddess Lakshmi seated beneath the protective hood of Sheshnag, richly detailed for your home mandir.',
    specs: [
      'Subject: Lakshmi-Narayan on Sheshnag',
      'Finish: Antique oxidized silver detailing',
      'Accent: Traditional red tilak highlights',
      'Ideal for: Home temple, Diwali & housewarming',
    ],
  },
  {
    id: 'silver-lotus-singhasan',
    name: 'Silver Lotus Singhasan (Chowki)',
    category: 'Spiritual Decor',
    priceLabel: 'Price on Request',
    tag: 'Handcrafted',
    image: 'images/silver-lotus-singhasan.jpg',
    note: 'Double-layer sculpted lotus petal silver pedestal for Thakur Ji.',
    description:
      'A regal round silver pedestal ringed by intricately grooved lotus petals and a textured central seat—beautifully crafted for elevating your home deity.',
    specs: [
      'Design: Multi-tiered blooming lotus petals',
      'Surface: Hand-punched textured central seat',
      'Finish: Antique silver highlighting petal lines',
      'Ask on WhatsApp for diameter & weight',
    ],
  },
  {
    id: 'silver-heart-mor-pankh',
    name: 'Silver Heart Mor Pankh Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Pure Silver',
    image: 'images/silver-heart-mor-pankh.jpg',
    note: 'Openwork polished silver peacock feather pendant with a central heart.',
    description:
      'A graceful modern-devotional silhouette inspired by Lord Krishna’s Mor Pankh (peacock feather). Delicate flowing silver lines sweep around a serene open heart motif—lightweight and meaningful for everyday wear.',
    specs: [
      'Material: High-polish pure silver finish',
      'Motif: Peacock feather (Mor Pankh) with heart center',
      'Bail: Smooth tapered mirror-finish loop',
      'Ideal for: Daily wear & thoughtful Vrindavan gifting',
    ],
  },
  {
    id: 'silver-radha-flute-pendant',
    name: 'Silver Radha Flute & Mor Pankh Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Enamel Silver',
    image: 'images/silver-radha-flute-pendant.jpg',
    note: 'Devanagari “राधा” silver pendant beneath a flute & vibrant enamel feather.',
    description:
      'Crafted in gleaming silver, this sacred pendant pairs crisp Devanagari “राधा” lettering beneath a miniature bansuri (flute) crowned with a vividly enameled peacock feather eye in emerald, gold, and royal blue.',
    specs: [
      'Craft: Polished silver with vibrant meenakari enamel',
      'Inscription: Devanagari “राधा” (Radha)',
      'Motif: Miniature bansuri & peacock feather crest',
      'Availability: Ask on WhatsApp for weight & rate',
    ],
  },
  {
    id: 'silver-krishna-flute-pendant',
    name: 'Silver Krishna Flute & Mor Pankh Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Enamel Silver',
    image: 'images/silver-krishna-flute-pendant.jpg',
    note: 'Devanagari “कृष्णा” silver pendant with carved flute & peacock feather.',
    description:
      'A beloved Vrindavan keepsake combining sculpted “कृष्णा” script with a finely detailed bansuri and feathered Mor Pankh accent finished in rich emerald, amber, and sapphire enamel tones.',
    specs: [
      'Craft: Mirror-bright silver with hand-filled enamel',
      'Inscription: Devanagari “कृष्णा” (Krishna)',
      'Motif: Sculpted flute & feathered Mor Pankh',
      'Matching pair available with the Radha pendant',
    ],
  },
  {
    id: 'silver-radhakrishna-flute-pendant',
    name: 'Silver Radha-Krishna Peacock Flute Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Signature',
    image: 'images/silver-radhakrishna-flute-pendant.jpg',
    note: '“राधाकृष्ण” silver pendant with beaded peacock head, stone eye & enamel plume.',
    description:
      'An expressive statement devotional pendant uniting “राधाकृष्ण” calligraphy along a studded flute ending in a sculpted peacock head with a sparkling white stone eye and glowing enameled feather.',
    specs: [
      'Inscription: Devanagari “राधाकृष्ण” (Radha-Krishna)',
      'Accents: Sparkling stone eye, beaded neck & enamel plume',
      'Finish: High-luster polished silver',
      'Origin: Sri Ji Emporium, Atkhamba Bazar, Vrindavan',
    ],
  },
  {
    id: 'silver-shri-tilak-pendant',
    name: 'Silver Shri Stone-Studded Mor Pankh Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Stone Studded',
    image: 'images/silver-shri-tilak-pendant.jpg',
    note: 'Sacred “श्री” silver pendant lined with shimmering stones & peacock feather.',
    description:
      'Inspired by the auspicious “श्री” tilak symbolizing prosperity and devotion. Its vertical spine sparkles with precision-set white stones, crowned by a luminous enameled Mor Pankh crest.',
    specs: [
      'Inscription: Auspicious “श्री” (Shri) motif',
      'Setting: Row of sparkling white stones along stem',
      'Top Accent: Emerald, saffron & blue enamel feather',
      'Ideal for: Daily devotional wear & auspicious gifts',
    ],
  },
  {
    id: 'gold-radhakrishna-embrace-pendant',
    name: 'Gold Radha-Krishna Bansuri Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Gold Craft',
    image: 'images/gold-radhakrishna-embrace-pendant.jpg',
    note: 'Sculpted gold Radha-Krishna pendant with green enamel & diamond-like border.',
    description:
      'Divine beauty for every occasion. This sculptural gold pendant portrays Lord Krishna playing the flute beside Radha Rani, accented with emerald-green enamel, crimson mukut stones, and a shimmering white-stone base border.',
    specs: [
      'Finish: Rich satin & bright gold craftsmanship',
      'Accents: Green enamel saree, ruby & white stone border',
      'Subject: Shri Radha-Krishna with bansuri',
      'Inquire on WhatsApp for gold purity, weight & price',
    ],
  },
  {
    id: 'gold-radhakrishna-cow-pendant',
    name: 'Gold Radha-Krishna with Kamdhenu Pendant',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Heritage Gold',
    image: 'images/gold-radhakrishna-cow-pendant.jpg',
    note: 'Traditional embossed gold pendant depicting Radha-Krishna beside Kamdhenu.',
    description:
      'Divine blessings always with you. Deeply embossed in lustrous yellow gold, this heirloom pendant captures Lord Krishna playing his flute with Radha Rani and sacred Kamdhenu framed beneath an ornate halo.',
    specs: [
      'Craft: Fine deep-relief temple embossing',
      'Subject: Radha-Krishna & sacred Kamdhenu cow',
      'Bail: Sturdy wide triangular gold loop',
      'Ideal for: Heirloom wear, weddings & auspicious gifting',
    ],
  },
  {
    id: 'silver-emerald-butterfly-ring',
    name: 'Silver Green-Gold Enamel Butterfly Ring',
    category: 'Jewellery',
    priceLabel: 'Price on Request',
    tag: 'Designer Ring',
    image: 'images/silver-emerald-butterfly-ring.jpg',
    note: 'Contemporary silver ring with dual-tone enamel wings & pear-cut stone.',
    description:
      'Delicate modern elegance crafted for everyday charm and festive flair. Luminous silver curves frame vibrant emerald-to-gold gradient enamel butterfly wings finished with shimmering round accents and a pear-cut drop stone.',
    specs: [
      'Finish: Polished silver with shaded green-gold enamel',
      'Stones: Sparkling round accents & pear-cut solitaire',
      'Style: Open asymmetric butterfly wing silhouette',
      'Ask on WhatsApp for available ring sizes & price',
    ],
  },
  {
    id: 'thakur-ji-blue-shringar-set',
    name: 'Royal Blue Stone Thakur Ji Shringar Set',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Complete Set',
    image: 'images/thakur-ji-blue-shringar-set.jpg',
    note: 'Coordinated shringar set with mukut, peacock bansuri, bangles & necklace.',
    description:
      'Dress Thakur Ji / Laddu Gopal Ji in radiant royal splendor. This complete silver-tone shringar suite pairs sapphire-blue pear stones with glittering white crystals across a crown (mukut), peacock-head flute, pair of kangan bangles, and floral haar necklace.',
    specs: [
      'Includes: Mukut (crown), Bansuri, 2 Kangan bangles & Necklace',
      'Stones: Deep sapphire-blue pear cuts & clear white crystals',
      'Craft: Silver-tone fine prong setting',
      'Sizes available for different Thakur Ji vigrah sizes',
    ],
  },
  {
    id: 'silver-thakur-ji-sinhasan',
    name: 'Silver Meenakari Thakur Ji Grand Sinhasan',
    category: 'Thakur Ji Seva',
    priceLabel: 'Price on Request',
    tag: 'Signature Seva',
    image: 'images/silver-thakur-ji-sinhasan.jpg',
    note: 'Handcrafted silver aasan with colorful meenakari arch & spiral armrests.',
    description:
      'Chhote Thakur Ji ka Bada Aasan — crafted with devotion in Vrindavan. This royal silver sinhasan features an intricately pierced gallery rail, graceful spiral armrests, engraved floral seat, and a scalloped backrest accented in crimson, emerald, and saffron meenakari enamel.',
    specs: [
      'Material: Handcrafted pure silver frame & engraved seat',
      'Artwork: Multi-color floral meenakari arch backrest',
      'Design: Openwork lattice side rails & curled armrests',
      'Origin: From Vrindavan with love — custom sizes available',
    ],
  },
];

const GALLERY_ITEMS = [
  {
    src: 'images/sje-brand-card.png',
    alt: 'Sri Ji Emporium official crest card — Atkhamba Bazar, Vrindavan',
    caption: 'Sri Ji Emporium · Vrindavan',
    featured: true,
  },
  {
    src: 'images/silver-thakur-ji-sinhasan.jpg',
    alt: 'Silver meenakari Thakur Ji grand sinhasan aasan from Sri Ji Emporium',
    caption: 'Silver Meenakari Sinhasan',
  },
  {
    src: 'images/thakur-ji-blue-shringar-set.jpg',
    alt: 'Royal blue stone Thakur Ji shringar set with mukut, bansuri, bangles and necklace',
    caption: 'Royal Blue Shringar Set',
  },
  {
    src: 'images/silver-radhakrishna-flute-pendant.jpg',
    alt: 'Silver Radha-Krishna peacock flute enamel pendant',
    caption: 'Radha-Krishna Flute Pendant',
  },
  {
    src: 'images/gold-radhakrishna-embrace-pendant.jpg',
    alt: 'Gold Radha-Krishna bansuri pendant with green enamel and stones',
    caption: 'Gold Radha-Krishna Pendant',
  },
  {
    src: 'images/silver-emerald-butterfly-ring.jpg',
    alt: 'Silver emerald and gold enamel butterfly ring with pear-cut stone',
    caption: 'Enamel Butterfly Ring',
  },
  {
    src: 'images/silver-shri-tilak-pendant.jpg',
    alt: 'Silver Shri stone-studded Mor Pankh pendant',
    caption: 'Shri Mor Pankh Pendant',
  },
  {
    src: 'images/gopal-ji-payal.jpg',
    alt: 'Pure silver 925 Gopal Ji ghungroo payal pair',
    caption: 'Gopal Ji 925 Silver Payal',
  },
  {
    src: 'images/silver-jhariji.jpg',
    alt: 'Pure silver spouted Jhariji puja kalash',
    caption: 'Silver Jhariji',
  },
];

const CATEGORY_QUESTIONS = {
  Jewellery: [
    '1. Current price & approximate weight',
    '2. Purity / finish details (gold or silver)',
    '3. Availability, chain/ring sizing & delivery timeline',
  ],
  'Thakur Ji Seva': [
    '1. Current price & approximate silver weight',
    '2. Available sizes / vigrah size compatibility',
    '3. Availability & dispatch / packaging details',
  ],
  'Charan Paduka': [
    '1. Current price & approximate pair weight',
    '2. Available dimensions / size options',
    '3. Availability & temple gifting packaging',
  ],
  'Spiritual Decor': [
    '1. Current price & approximate silver weight',
    '2. Dimensions & finish details',
    '3. Availability & gift box / shipping options',
  ],
};

const buildWhatsAppMessage = (product) => {
  const questions = CATEGORY_QUESTIONS[product.category] || [
    '1. Current price & approximate weight',
    '2. Available size / finish options',
    '3. Availability & delivery timeline',
  ];

  return [
    `Namaste Sri Ji Emporium! 🙏`,
    `I would like to enquire about:`,
    ``,
    `• Product: ${product.name}`,
    `• Category: ${product.category}`,
    `• Edition: ${product.tag}`,
    ``,
    `Could you please share:`,
    ...questions,
    ``,
    `Thank you!`,
  ].join('\n');
};

const buildWhatsAppLink = (product) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildWhatsAppMessage(product))}`;

// State
let activeCategory = 'All';
let searchQuery = '';
let currentLightboxIndex = 0;

// DOM References
const catalogGrid = document.getElementById('catalog-grid');
const filterTabs = document.querySelectorAll('.filter-tab');
const searchInput = document.getElementById('catalog-search');
const galleryGrid = document.getElementById('gallery-grid');

const productModal = document.getElementById('product-modal');
const productModalClose = document.getElementById('product-modal-close');
const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
const modalWaPreview = document.getElementById('modal-wa-preview');
const modalCopyQueryBtn = document.getElementById('modal-copy-query-btn');

const lightboxModal = document.getElementById('lightbox-modal');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

/* ==========================================================================
   Catalog Rendering & Filtering
   ========================================================================== */
function getFilteredItems() {
  const query = searchQuery.trim().toLowerCase();

  return CATALOG_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderCatalog() {
  const items = getFilteredItems();

  if (!items.length) {
    catalogGrid.innerHTML = `
      <div class="empty-state">
        <p>No items matched your filter. Try clearing your search or selecting <strong>All</strong>.</p>
      </div>
    `;
    return;
  }

  catalogGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card" data-id="${item.id}">
        <div class="product-media">
          <img src="${item.image}" alt="${item.name} — ${item.category} at Sri Ji Emporium" loading="lazy" />
          <span class="product-tag">${item.tag}</span>
        </div>
        <div class="product-body">
          <span class="product-category">${item.category}</span>
          <h3 class="product-name">${item.name}</h3>
          <p class="product-note">${item.note}</p>
          <div class="product-footer">
            <span class="product-price">${item.priceLabel}</span>
            <button
              type="button"
              class="product-view-btn"
              data-open-product="${item.id}"
            >
              View Details &rarr;
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  catalogGrid.querySelectorAll('[data-open-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-product');
      const product = CATALOG_ITEMS.find((p) => p.id === id);
      if (product) openProductModal(product);
    });
  });
}

function setCategory(category) {
  activeCategory = category;
  filterTabs.forEach((tab) => {
    const isActive = tab.getAttribute('data-category') === category;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });
  renderCatalog();
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => setCategory(tab.getAttribute('data-category')));
});

document.querySelectorAll('[data-quick-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setCategory(link.getAttribute('data-quick-filter'));
  });
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

/* ==========================================================================
   Product Quick View Modal
   ========================================================================== */
function openProductModal(product) {
  document.getElementById('modal-product-img').src = product.image;
  document.getElementById('modal-product-img').alt = `${product.name} — ${product.category} at Sri Ji Emporium, Vrindavan`;
  document.getElementById('modal-product-category').textContent = product.category;
  document.getElementById('modal-product-title').textContent = product.name;
  document.getElementById('modal-product-price').textContent = product.priceLabel;
  document.getElementById('modal-product-desc').textContent = product.description;

  const specsList = document.getElementById('modal-product-specs');
  specsList.innerHTML = product.specs.map((spec) => `<li>• ${spec}</li>`).join('');

  const waMessage = buildWhatsAppMessage(product);
  modalWaPreview.textContent = waMessage;
  modalWhatsappBtn.href = buildWhatsAppLink(product);
  modalCopyQueryBtn.textContent = 'Copy text';

  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  productModal.classList.remove('open');
  productModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

productModalClose.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductModal();
});

modalCopyQueryBtn.addEventListener('click', async () => {
  const text = modalWaPreview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    modalCopyQueryBtn.textContent = 'Copied!';
    setTimeout(() => {
      modalCopyQueryBtn.textContent = 'Copy text';
    }, 1800);
  } catch {
    modalCopyQueryBtn.textContent = 'Select & copy';
  }
});

/* ==========================================================================
   Gallery & Lightbox
   ========================================================================== */
function renderGallery() {
  galleryGrid.innerHTML = GALLERY_ITEMS.map(
    (item, idx) => `
      <button
        type="button"
        class="gallery-item ${item.featured ? 'featured' : ''}"
        data-gallery-index="${idx}"
        aria-label="Open gallery image: ${item.caption}"
      >
        <img src="${item.src}" alt="${item.alt}" loading="lazy" />
        <div class="gallery-overlay">
          <span>${item.caption}</span>
        </div>
      </button>
    `
  ).join('');

  galleryGrid.querySelectorAll('[data-gallery-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLightboxIndex = Number(btn.getAttribute('data-gallery-index'));
      updateLightbox();
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
}

function updateLightbox() {
  const item = GALLERY_ITEMS[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCaption.textContent = item.caption;
}

function closeLightbox() {
  lightboxModal.classList.remove('open');
  lightboxModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});
lightboxPrev.addEventListener('click', () => {
  currentLightboxIndex = (currentLightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  updateLightbox();
});
lightboxNext.addEventListener('click', () => {
  currentLightboxIndex = (currentLightboxIndex + 1) % GALLERY_ITEMS.length;
  updateLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (productModal.classList.contains('open')) closeProductModal();
    if (lightboxModal.classList.contains('open')) closeLightbox();
  }
  if (lightboxModal.classList.contains('open')) {
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  }
});

/* ==========================================================================
   Mobile Navigation
   ========================================================================== */
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ==========================================================================
   SEO: Inject Structured Product Catalog Schema (JSON-LD ItemList)
   ========================================================================== */
function injectProductSchema() {
  const siteUrl = 'https://shrijidevhq-git.github.io/WEB/';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Sri Ji Emporium — Jewellery & Thakur Ji Seva Catalog',
    itemListElement: CATALOG_ITEMS.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: item.name,
        category: item.category,
        description: item.description,
        image: siteUrl + item.image,
        brand: {
          '@type': 'Brand',
          name: 'Sri Ji Emporium',
        },
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          priceCurrency: 'INR',
          url: siteUrl + '#collections',
        },
      },
    })),
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Initialize
renderCatalog();
renderGallery();
injectProductSchema();
