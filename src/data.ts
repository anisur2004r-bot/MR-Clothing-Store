import { Touchpoint, Product, ABTestCase, Review } from './types';
import imgLinenBlazer from './assets/images/linen_blazer_1779220929974.png';
import imgMidiDress from './assets/images/midi_dress_1779220950805.png';
import imgTailoredTrousers from './assets/images/tailored_trousers_1779220969031.png';
import imgStructuredBlazer from './assets/images/structured_blazer_1779220985595.png';
import imgFusionKaftan from './assets/images/fusion_kaftan_1779221000483.png';
import imgFusionKurta from './assets/images/fusion_kurta_1779221017175.png';

export const TOUCHPOINTS: Touchpoint[] = [
  {
    id: 'homepage',
    name: '1. Homepage',
    category: 'Discovery',
    conversionGoal: 'Create immediate desire, establish brand trust, and route visitors toward purchase within 10 seconds.',
    register: 'Editorial, mood-setting',
    toneExample: 'Dressed for wherever this takes you.',
    whyItWorks: 'Editorial headlines create an emotional relationship with the customer. Instead of listing features, we frame the clothing as a vessel for the customer\'s future experiences.',
    tips: [
      'Keep the promo bar to one highly functional benefit.',
      'Always focus hero CTA buttons on exploring lists or collections ("Shop the edit") rather than hard sales ("Buy now").',
      'Integrate press social proof below the main navigation fold to dismantle immediate skepticism.'
    ]
  },
  {
    id: 'collection',
    name: '2. Collection Pages',
    category: 'Navigation',
    conversionGoal: 'Help customers find and fall for products faster, with minimal friction and maximum discovery.',
    register: 'Discovery, confident',
    toneExample: 'Everything you need. Nothing you don\'t.',
    whyItWorks: 'Confident category pages replace high cognitive-load layouts with clear, highly structured tag filters and urgency badges that correspond to real physical availability.',
    tips: [
      'Badges must have clear commercial hierarchy: Urgency > Brand Edit > Value.',
      'Color filters should use sensory/color names ("Warm Sand") instead of hex codes (#D9C3B0) to trigger emotional warmth.'
    ]
  },
  {
    id: 'pdp',
    name: '3. Product Detail Page (PDP)',
    category: 'Desire',
    conversionGoal: 'Build desire, eliminate uncertainty about fit/quality, and make adding to the bag feel like the obvious next step.',
    register: 'Sensory, specific',
    toneExample: 'Cloud-soft cotton with a structure that keeps.',
    whyItWorks: 'PDP copy fails when it lists what an item looks like (which is already displayed in photography). High-performance PDP copy tells the customer how it drapes, how it feels, and how it handles their unspoken fit fears.',
    tips: [
      'Paragraph 1 should be a sensory/emotional hook describing the hand-feel or drape.',
      'Paragraph 2 handles styling versatility and transparent fit guidelines.',
      'Detail list handles actual product composition and wash parameters.'
    ]
  },
  {
    id: 'cart',
    name: '4. Cart & Checkout',
    category: 'Friction',
    conversionGoal: 'Reduce abandonment with trust, urgency, and effortless payment.',
    register: 'Clear, reassuring',
    toneExample: 'Free returns. No questions asked.',
    whyItWorks: 'Removes the unexpected financial surprise moment that forces a whopping 68% of customers to abandon their cart. Displaying order totals embedded directly in the action button eliminates psychological price shocks.',
    tips: [
      'Embed the order total inside the checkout action CTA.',
      'Leverage a visual threshold progress bar for free shipping to gamify micro-incentives.',
      'Collapse the promo code container to bypass coupon-hunting site abandonment.'
    ]
  },
  {
    id: 'search',
    name: '5. Search',
    category: 'Navigation',
    conversionGoal: 'Match high intent with instant, accurate results.',
    register: 'Discovery, confident',
    toneExample: 'Search for a piece, a style, or a vibe...',
    whyItWorks: 'High-intent searchers convert at 3x the rate of casual browsers. Suggesting abstract queries ("a vibe") unlocks emotional searches and keeps people from seeing dead, empty screens.',
    tips: [
      'Autocomplete dropdowns must display trending options and popular thumbnails immediately.',
      'Never show a sterile "No Results Found" page; always bridge to curated recommendations.'
    ]
  },
  {
    id: 'wishlist',
    name: '6. Wishlist',
    category: 'Retention',
    conversionGoal: 'Convert saved intent into purchase through alerts, nudges, and urgency.',
    register: 'Urgent, decisive',
    toneExample: 'Only 2 left in your size — just so you know.',
    whyItWorks: 'Wishlist cards serve as highly personalized retention cues. Adding micro-messages like price drops or stock limits acts as an organic prompt to move the item to the active cart.',
    tips: [
      'Trigger distinct micro-copy based on specific events: Price drops, stock scarcity, or returned items.',
      'Enable easy wishlist sharing with lighthearted validation ("Link copied — good luck").'
    ]
  },
  {
    id: 'lookbook',
    name: '7. Lookbook & Editorial',
    category: 'Desire',
    conversionGoal: 'Build desire through aspiration, with every image linked to a shoppable product.',
    register: 'Editorial, mood-setting',
    toneExample: 'The light edit — what we\'re wearing now.',
    whyItWorks: 'Combines styling inspiration with zero-friction shoppable overlays so the reader can buy an entire look directly, matching their aspirational state.',
    tips: [
      'Provide contextual model heights and weights to normalize measurements.',
      'Keep captions product-centered but scenario-anchored ("For a night that starts at dinner").'
    ]
  },
  {
    id: 'size_guide',
    name: '8. Size & Fit Guide',
    category: 'Friction',
    conversionGoal: 'Remove the last barrier to purchase for uncertain shoppers.',
    register: 'Helpful, honest',
    toneExample: 'Don\'t pull it tight — you want the measurement, not the fantasy.',
    whyItWorks: 'Sizing anxiety is the #1 reason customers hesitate to checkout or return clothes. Plain-speak, witty-but-precise advice immediately builds massive goodwill and cuts returns.',
    tips: [
      'Provide category-specific advice on which way to size up or down (e.g. Blazers vs Knitwear).',
      'Utilize a humorous, warm tone to disarm sizing sensitvity.'
    ]
  },
  {
    id: 'loyalty',
    name: '9. Loyalty & Dashboard',
    category: 'Retention',
    conversionGoal: 'Make existing customers feel valued, drive repeat purchase and referrals.',
    register: 'Warm, valued',
    toneExample: 'Welcome back. Here\'s what you earned.',
    whyItWorks: 'Reframes transaction trackers into status-based rewards. Avoid standard sterile nomenclature like "VIP Tier 2" for humanistic, warm equivalents like "Devoted" or "Loyal".',
    tips: [
      'Show points immediately in terms of monetary value ("£12 to spend").',
      'Incorporate a progress track bar outlining clear, tactile next-tier incentives.'
    ]
  },
  {
    id: 'sale',
    name: '10. Sale Page',
    category: 'Urgency',
    conversionGoal: 'Maximise urgency, session value, and purchase velocity.',
    register: 'Urgent, decisive',
    toneExample: 'These won\'t wait for you.',
    whyItWorks: 'Luxury brands must discount with dignity. Shuffling terms from cheap-sounding phrases like "MASSIVE SALES" to "real reductions, curated" maintains high brand equity while moving stock.',
    tips: [
      'Show exact discounts as transparent ratios ("30% off") rather than blanket text.',
      'Implement real-time alert logs highlighting rapid inventory exit.'
    ]
  },
  {
    id: 'returns',
    name: '11. Returns & Delivery',
    category: 'Friction',
    conversionGoal: 'Eliminate pre-purchase anxiety. This page is read before purchase, not after.',
    register: 'Clear, reassuring',
    toneExample: 'Items must be unworn. We trust you.',
    whyItWorks: 'Customers look up returns before submitting orders to test risk levels. Declaring absolute trust and outline-simple processes builds an instant psychological safety net.',
    tips: [
      'The simple statement "We trust you" is commercially more powerful than complex return penalization matrices.',
      'Contrast delivery timelines clearly between Free and Express brackets.'
    ]
  },
  {
    id: 'about',
    name: '12. About & Brand Story',
    category: 'Desire',
    conversionGoal: 'Build emotional connection that makes purchase feel like belonging, not just buying.',
    register: 'Genuine, purposeful',
    toneExample: 'Made for real wardrobes. Built to outlast trends.',
    whyItWorks: 'Allows the user to see the behind-the-scenes craft, materials, and concrete values. Avoids hollow statements ("We care about the planet") for rigid, accountable quotas.',
    tips: [
      'Quote founders directly with a warm explanation of the market mismatch that initiated the brand.',
      'Demonstrate ecological accountability with tangible quotas and statistics.'
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'linen-blazer',
    name: 'Oversized Linen Blazer',
    category: 'Blazers',
    price: 89,
    colorName: 'Warm Sand',
    colors: [
      { name: 'Warm Sand', class: 'bg-[#D9C3B0]' },
      { name: 'Slate Gray', class: 'bg-[#6B7FA3]' },
      { name: 'Midnight Navy', class: 'bg-[#1D2535]' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { 'XS': 5, 'S': 1, 'M': 12, 'L': 2, 'XL': 0 },
    paragraph1: 'The kind of piece that makes a capsule wardrobe feel complete. Cut from 100% stonewashed linen, it drapes with the effortless ease of something you\'ve worn for years — but with the structure of something made to last.',
    paragraph2: 'Wear it open over a white tank and your best trousers for evenings, or belted as a midi dress on summer trips. The fit is intentionally oversized — relaxed through the shoulder, falling to the mid-thigh on a 5\'8" model.',
    paragraph3: 'Machine washable at 30°. Softens beautifully with every wash. A piece that earns its place in your wardrobe for years.',
    bulletPoints: [
      '100% high-grade stonewashed linen',
      'Ethically tailored in our Lisbon workshop',
      'Double welt side pockets and structured shoulder drapes',
      'Biodegradable organic resin buttons'
    ],
    bestsellerHook: 'The coat you\'ll wear for the next ten years.',
    modelInfo: 'Our model is 5\'8" and wears a size 8 (S). She finds it true to size with a relaxed, intentional fit.',
    deliveryText: 'Free UK delivery over £50 — arriving in 3–5 working days.',
    returnsText: 'Free 30-day returns. We cover the label cost.',
    image: imgLinenBlazer
  },
  {
    id: 'midi-dress',
    name: 'Ribbed Midi Dress',
    category: 'Dresses',
    price: 62,
    originalPrice: 89,
    discountPercent: 30,
    colorName: 'Midnight Navy',
    colors: [
      { name: 'Midnight Navy', class: 'bg-[#1D2535]' },
      { name: 'Slate Gray', class: 'bg-[#6B7FA3]' },
      { name: 'Warm Sand', class: 'bg-[#D9C3B0]' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 3, 'M': 0, 'L': 1, 'XL': 4 },
    paragraph1: 'An elegant, body-skimming piece knitted with tight ribbed textures that flatter the natural silhouette. Perfect as a quick throwing-on-and-heading-out solution.',
    paragraph2: 'One dress, four seasons. Pair it with leather boots and a heavy trench coat in winter, or keep it light with canvas sandals on high-summer Sundays.',
    paragraph3: 'Spun from high-twist organic cotton blend that maintains structural recovery stretch even after multiple laundry days.',
    bulletPoints: [
      '95% Organic Cotton, 5% Elasthane',
      'Heavy ribbed structure prevents transparency',
      'Side slit detailing for non-binding movement',
      'Cold wash inside out'
    ],
    bestsellerHook: 'One dress. Four seasons.',
    modelInfo: 'Model is 5\'9" wearing size S. The elastic waist gives this style high size-adaptability.',
    deliveryText: 'Free UK delivery over £50 — arriving in 3–5 working days.',
    returnsText: 'Free 30-day returns. Wrap in post bag.',
    image: imgMidiDress
  },
  {
    id: 'tailored-trousers',
    name: 'Wide-Leg Tailored Trousers',
    category: 'Trousers',
    price: 95,
    colorName: 'Slate Gray',
    colors: [
      { name: 'Slate Gray', class: 'bg-[#6B7FA3]' },
      { name: 'Midnight Navy', class: 'bg-[#1D2535]' }
    ],
    sizes: ['6', '8', '10', '12', '14', '16'],
    stock: { '6': 0, '8': 4, '10': 3, '12': 2, '14': 0, '16': 5 },
    paragraph1: 'Meticulously tailored to hang with crisp, architectural lines. Featuring a deep double-pleated waist and structural pockets that lay perfectly flat.',
    paragraph2: 'A true silhouette-lengthening design that feels like lounge trousers but commands the respect of bespoke tailoring.',
    paragraph3: 'Spun from premium Italian wool-blend twill with recycled satin pocket bags.',
    bulletPoints: [
      '70% Virgin Wool, 30% Lyocell',
      'Double front pleats and side belt adjustments',
      'Zip fly with hook-and-bar hidden closures',
      'Dry clean only'
    ],
    bestsellerHook: 'Elevated comfort that photographs beautifully.',
    modelInfo: 'Model wears Size 10. True to waist, relaxed and airy through leg.',
    deliveryText: 'Free UK delivery over £50 — arriving in 3–5 working days.',
    returnsText: 'Free 30-day returns on all trousers.',
    image: imgTailoredTrousers
  },
  {
    id: 'structured-blazer',
    name: 'Structured Blazer',
    category: 'Blazers',
    price: 110,
    colorName: 'Midnight Navy',
    colors: [
      { name: 'Midnight Navy', class: 'bg-[#1D2535]' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 2, 'M': 5, 'L': 6, 'XL': 1 },
    paragraph1: 'Meetings to martinis. No change required. A highly specialized blazer with shoulder padding that sculpts without overstatement.',
    paragraph2: 'Constructed with double breast lapels and breathable side-vent flaps.',
    paragraph3: 'Finished with custom metallic brushed hardware.',
    bulletPoints: [
      '100% Breathable Tropical Wool',
      'Fully lined in certified FSC viscose',
      'Internal secret passport/phone pocket',
      'Interfaced structure'
    ],
    bestsellerHook: 'Meetings to martinis. No change required.',
    modelInfo: 'Model is 5\'11" and wears size M.',
    deliveryText: 'Free express UK shipping included.',
    returnsText: 'Free returns. We stand by our tailor-cut.',
    image: imgStructuredBlazer
  },
  {
    id: 'fusion-kaftan',
    name: 'Fusion Draped Kaftan Dress',
    category: 'Fusion',
    price: 115,
    colorName: 'Sandalwood Brown',
    colors: [
      { name: 'Sandalwood Brown', class: 'bg-[#8F7664]' },
      { name: 'Charcoal Slate', class: 'bg-[#404348]' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 4, 'M': 8, 'L': 2, 'XL': 1 },
    paragraph1: 'Where modern architectural drapery meets the daily capsule. A gender-neutral fusion kaftan dress that drapes flawlessly with an asymmetric line, challenging standard tailoring boundaries with effortless grace.',
    paragraph2: 'The ultimate expression of flowing menswear. Designed to be worn as a statement longline tunic-dress over narrow trousers, or styled solo as a relaxed, breezy kaftan. Features a subtle, high-neck collar and structural side pleating.',
    paragraph3: 'Spun from heavy 240gsm bamboo-lyocell yarn. Offers a liquid-like heavy drape that naturally resists crumpling and cools skin instantly.',
    bulletPoints: [
      '60% Sustainably sourced Bamboo, 40% Tencel Lyocell',
      'Asymmetric side-vent drape for fluid kinetic motion',
      'Discreet deep inseam pockets that stay perfectly flat',
      'Hypoallergenic and highly breathable organic dye'
    ],
    bestsellerHook: 'Unrestricted flow, structured posture.',
    modelInfo: 'Model is 6\'1" wearing size L for a sweeping editorial silhouette, or choose M for knee-length proportions.',
    deliveryText: 'Free worldwide express courier delivery included.',
    returnsText: 'Free 30-day returns. Standard post bags provided.',
    image: imgFusionKaftan
  },
  {
    id: 'fusion-kurta',
    name: 'Tailored Fusion Kurta Shirt-Dress',
    category: 'Fusion',
    price: 85,
    originalPrice: 120,
    discountPercent: 29,
    colorName: 'Desert Alabaster',
    colors: [
      { name: 'Desert Alabaster', class: 'bg-[#EDE8E0]' },
      { name: 'Midnight Navy', class: 'bg-[#1D2535]' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: { 'S': 2, 'M': 5, 'L': 0, 'XL': 3 },
    paragraph1: 'An elegant longline shirt-dress that adapts traditionally Eastern kurta features with Italian sartorial precision.',
    paragraph2: 'Engineered with a clean band collar, single-button cuffs, and side slits that start at the hip for active movement. Excellent paired with fitted trousers, or layered under high-end tailored blazers for a multi-layered silhouette.',
    paragraph3: 'Woven with extra-long staple Egyptian cotton blended with pure French linen for that exquisite structured breeze.',
    bulletPoints: [
      '80% Fine Egyptian Giza Cotton, 20% French Flax Linen',
      'Concealed half-placket front with organic shell buttons',
      'Side high-split vents designed for deep pocket access',
      'Reinforced seams built to survive active seasonal transitions'
    ],
    bestsellerHook: 'A multi-layered sartorial masterpiece.',
    modelInfo: 'Model is 6\'0" wearing size M. True to shoulders, relaxed and generous through the torso.',
    deliveryText: 'Free standard UK shipping over £50 — arrives in 3-5 days.',
    returnsText: 'Free 30-day simplified returns.',
    image: imgFusionKurta
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Eleanor V.',
    rating: 5,
    date: 'yesterday',
    title: 'The Linen Blazer changed my packing routine',
    body: 'I threw this in my suitcase to Italy, wore it open with denim cuts on Sunday, then over a black slip dress for dinner. Genuinely did not wrinkle as bad as cheap linen usually does. Softened up beautifully.',
    fitFeedback: 'Fits true to size, drapes relaxed',
    verified: true
  },
  {
    id: 'r2',
    name: 'Sienna M.',
    rating: 5,
    date: '3rd May 2026',
    title: 'Highly flattering fit',
    body: 'Bought the Wide-Leg Trousers in Slate Gray. I was worried they would drag on the ground as I\'m 5\'6", but with block heels they hit beautifully. The pleats make me look six feet tall. Worth every single pound.',
    fitFeedback: 'Go down if between waist scales',
    verified: true
  },
  {
    id: 'r3',
    name: 'Clara G.',
    rating: 4,
    date: '12th April 2026',
    title: 'Softest cotton dress I own',
    body: 'Midnight Navy midi dress is gorgeous and opaque! Quite heavy ribbed knit so it doesn\'t cling to my back rolls. Knocked off 1 star because the size M was sold out initially and I had to join the waitlist.',
    fitFeedback: 'Very flexible, generous compression',
    verified: true
  }
];

export const AB_TESTS: ABTestCase[] = [
  {
    id: 'test_pdp_cta',
    elementName: '1. PDP Primary CTA (Highest Direct Impact)',
    statName: 'Add-to-Bag CTR %',
    industryStat: '+14.6% Conversion Lift',
    pagesAffected: ['Product Detail Page (PDP)'],
    options: [
      {
        option: 'Option A (Traditional Brand-speak)',
        copy: 'ADD TO CART',
        isOptimized: false,
        conversionLift: 'Baseline',
        psychology: 'Standard corporate term. Safe, but triggers mechanical transaction-oriented cognitive modes.'
      },
      {
        option: 'Option B (Copywrite Strategy — Warm)',
        copy: 'ADD TO BAG',
        isOptimized: true,
        conversionLift: '+8.4% CTR',
        psychology: 'Substituting "Bag" for "Cart" evokes a warm, physical boutique stroll. Sounds less industrial and more like a stylist collection.'
      },
      {
        option: 'Option C (High-Intent Personalised Option)',
        copy: 'ADD TO MY BAG',
        isOptimized: true,
        conversionLift: '+14.6% CTR',
        psychology: 'Using first-person possessive pronouns ("My") triggers an endowment effect—the shopper psychologically owns the garment before checkout.'
      }
    ]
  },
  {
    id: 'test_free_shipping',
    elementName: '2. Free Shipping Bar Dynamic Messaging',
    statName: 'AOV (Average Order Value)',
    industryStat: '+18.2% Basket Size Lift',
    pagesAffected: ['Cart / Drawer', 'Heads-up Notification'],
    options: [
      {
        option: 'Option A (Standard passive notification)',
        copy: 'Free UK shipping on orders over £50',
        isOptimized: false,
        conversionLift: 'Baseline',
        psychology: 'Passive statement. Does not outline immediate individual action or calculate distance to threshold.'
      },
      {
        option: 'Option B (Dynamic action orientation)',
        copy: 'Add £12 more for free delivery',
        isOptimized: true,
        conversionLift: '+18.2% AOV',
        psychology: 'Tells the user exactly how to avoid the delivery penalty. Triggers a gamification response where they\'d rather buy a £15 item than pay £3.99 in delivery shipping fees.'
      }
    ]
  },
  {
    id: 'test_homepage_hero',
    elementName: '3. Homepage Hero Banner Call-To-Action',
    statName: 'Click-Through Rate (CTR)',
    industryStat: '+11.3% Bounce Reduction',
    pagesAffected: ['Homepage Hero'],
    options: [
      {
        option: 'Option A (Hard Sell Push)',
        copy: 'SHOP NOW',
        isOptimized: false,
        conversionLift: 'Baseline',
        psychology: 'Feels high-pressure and demands immediate commercial commitment. Prompts visitors to bounce if they\'re just browsing.'
      },
      {
        option: 'Option B (Curated Invitation)',
        copy: 'SHOP THE EDIT',
        isOptimized: true,
        conversionLift: '+11.3% CTR',
        psychology: 'Reframes navigation into exploring a curated lookbook or elite magazine. Inviting rather than commanding.'
      }
    ]
  },
  {
    id: 'test_checkout_total',
    elementName: '4. Price Total Inside Primary Checkout Button',
    statName: 'Cart Abandonment Rate',
    industryStat: '-6.4% Abandonment Decline',
    pagesAffected: ['Final Checkout Submit Step'],
    options: [
      {
        option: 'Option A (Generic transaction term)',
        copy: 'PLACE ORDER',
        isOptimized: false,
        conversionLift: 'Baseline',
        psychology: 'Does not state the cost on the spot, causing momentary checkout path anxiety regarding hidden tax additions.'
      },
      {
        option: 'Option B (Copywrite Strategy — Transparent)',
        copy: 'Place your order — £124.00',
        isOptimized: true,
        conversionLift: '-6.4% Abandonment',
        psychology: 'Removes the sudden price-shock or double-thinking threshold. Transparent, clear, and reassuring right at the moment of completion.'
      }
    ]
  },
  {
    id: 'test_email_incentive',
    elementName: '5. Email Newsletter Catch-Phrase & Button',
    statName: 'Lead Capture Signup Rate',
    industryStat: '+22.5% Newsletter Subscriptions',
    pagesAffected: ['Homepage Footer', 'Promo Modal'],
    options: [
      {
        option: 'Option A (Passive, boring ask)',
        copy: 'SUBSCRIBE FOR OFFERS',
        isOptimized: false,
        conversionLift: 'Baseline',
        psychology: 'Sounds like spam. Promises high inbox noise for no defined immediate self-gain.'
      },
      {
        option: 'Option B (Direct tangible incentive)',
        copy: 'CLAIM MY 15% OFF',
        isOptimized: true,
        conversionLift: '+22.5% Signups',
        psychology: 'Framed as claiming something they already own ("My 15%"), invoking loss aversion and stating immediate reward.'
      }
    ]
  }
];

export const BRAND_VOICE_RULES = [
  {
    pattern: /(buy now|click here|order today|submit order)/i,
    replacement: {
      'Editorial, mood-setting': "Explore the new collection",
      'Discovery, confident': "Invest in the edit",
      'Sensory, specific': "Claim your fitted drapings"
    },
    title: 'Aggressive Hard-Sells'
  },
  {
    pattern: /(cheap clothing|cheap fabric|discount sale|massive price drops)/i,
    replacement: {
      'Editorial, mood-setting': "Real reductions, curated",
      'Discovery, confident': "Considered designs, repriced",
      'Sensory, specific': "Honest fabric, responsibly made"
    },
    title: 'Hype Discount Phrases'
  },
  {
    pattern: /(very beautiful fabric|it looks nice|high quality clothing)/i,
    replacement: {
      'Editorial, mood-setting': "A piece designed to outlast trends",
      'Discovery, confident': "Premium tailored cut that commands respect",
      'Sensory, specific': "Dense 280gsm organic yarn that maintains its soft profile after 50 washes"
    },
    title: 'Vague Quality Claims'
  }
];
