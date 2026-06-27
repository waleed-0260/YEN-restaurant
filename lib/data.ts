import type { MenuItem, MenuCategory, ExperienceItem, TeamMember, TestimonialItem, GalleryImage, FAQItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  {
    id: "dim-sum",
    label: "Dim Sum 點心",
    items: [
      { id: "ds1", nameEn: "Har Gow", nameCh: "蝦餃", description: "Delicate steamed crystal prawn dumplings with bamboo shoots, wrapped in translucent skin", price: "MYR 32", isSignature: true },
      { id: "ds2", nameEn: "Siu Mai", nameCh: "燒賣", description: "Classic steamed pork and prawn dumplings crowned with crab roe and tobiko", price: "MYR 30", isSignature: true },
      { id: "ds3", nameEn: "Char Siu Bao", nameCh: "叉燒包", description: "Pillowy steamed buns filled with wok-glazed honey-barbecued pork", price: "MYR 28" },
      { id: "ds4", nameEn: "Cheung Fun", nameCh: "腸粉", description: "Silken rice rolls filled with tiger prawns, served with house XO soy", price: "MYR 34" },
      { id: "ds5", nameEn: "Lo Mai Gai", nameCh: "糯米雞", description: "Lotus leaf-wrapped sticky rice with chicken, mushroom and Yunnan ham", price: "MYR 30" },
      { id: "ds6", nameEn: "Egg Tart", nameCh: "蛋撻", description: "Flaky pastry shell cradling a silken egg custard, lightly perfumed with vanilla", price: "MYR 24" },
      { id: "ds7", nameEn: "Turnip Cake", nameCh: "蘿蔔糕", description: "Pan-fried radish cake with XO sauce, wok-seared to a golden crust", price: "MYR 26" },
      { id: "ds8", nameEn: "Crystal Vegetable Dumpling", nameCh: "翡翠餃", description: "Translucent dumplings filled with jade spinach, water chestnut and edamame", price: "MYR 28", isVegetarian: true },
    ],
  },
  {
    id: "soups",
    label: "Soups 湯品",
    items: [
      { id: "so1", nameEn: "Double-Boiled Shark's Fin Soup", nameCh: "花膠燉湯", description: "Eight-hour double-boiled fish maw soup with black garlic and Yunnan mushroom", price: "MYR 88", isSignature: true },
      { id: "so2", nameEn: "Hot & Sour Soup", nameCh: "酸辣湯", description: "Cantonese-style with julienned tofu, shiitake mushroom and a bold house vinegar finish", price: "MYR 38" },
      { id: "so3", nameEn: "Lotus Root & Pork Rib Soup", nameCh: "蓮藕排骨湯", description: "Slow-simmered six-hour broth with lotus root, wolfberries and aged dates", price: "MYR 48" },
    ],
  },
  {
    id: "roasted-bbq",
    label: "Roasted & BBQ 燒味",
    items: [
      { id: "rb1", nameEn: "YEN Golden Duck", nameCh: "YEN金鴨", description: "YEN's centrepiece — whole Peking-style duck, pressed and roasted over lychee wood, served in two courses: crispy skin with house hoisin and mandarin crepes, then a wok-fried minced duck second course", price: "MYR 258 (whole duck)", isSignature: true },
      { id: "rb2", nameEn: "Char Siu Pork", nameCh: "蜜汁叉燒", description: "Premium Ibérico pork collar, 48-hour marinated, honey-glazed and roasted to a lacquered finish", price: "MYR 78", isSignature: true },
      { id: "rb3", nameEn: "Crispy Suckling Pig", nameCh: "脆皮乳豬", description: "Whole-roasted with a crackled, paper-thin skin — order 24 hours in advance", price: "MYR 168 (per portion)" },
    ],
  },
  {
    id: "seafood",
    label: "Seafood 海鮮",
    items: [
      { id: "sf1", nameEn: "Steamed Whole Fish", nameCh: "清蒸石斑", description: "Live coral grouper or sea bass, steamed to the second, finished with aged soy, ginger oil and shredded scallion", price: "Market price", isSignature: true },
      { id: "sf2", nameEn: "XO Stir-fried King Prawns", nameCh: "XO醬炒大蝦", description: "Wok-tossed tiger prawns with house XO sauce, salted egg yolk butter and crispy shallots", price: "MYR 128" },
      { id: "sf3", nameEn: "Geoduck Clam Sashimi", nameCh: "象拔蚌刺身", description: "Live Canadian geoduck, thinly sliced and served chilled with housemade ponzu and jade oil", price: "Market price" },
      { id: "sf4", nameEn: "Steamed Scallops with Glass Noodles", nameCh: "粉絲蒸扇貝", description: "U10 scallops steamed over glass noodles with fermented black garlic and vermicelli", price: "MYR 88" },
    ],
  },
  {
    id: "poultry-meat",
    label: "Poultry & Meat 肉類",
    items: [
      { id: "pm1", nameEn: "Kampung Chicken", nameCh: "白切雞", description: "Free-range kampung chicken, poached to silky perfection, chilled and served with aged ginger-scallion oil", price: "MYR 68", isSignature: true },
      { id: "pm2", nameEn: "Braised Ibérico Pork Belly", nameCh: "東坡肉", description: "Dongpo-style slow-braised pork belly in Shaoxing wine and dark soy, rendered to melt-at-the-touch tenderness", price: "MYR 88" },
      { id: "pm3", nameEn: "Wok-Fried Wagyu Beef", nameCh: "XO牛肉", description: "Wagyu ribeye, wok-tossed with crispy garlic, house XO and pickled spring onions", price: "MYR 148", isSignature: true },
    ],
  },
  {
    id: "vegetables-tofu",
    label: "Vegetables & Tofu 蔬菜豆腐",
    items: [
      { id: "vt1", nameEn: "Braised Bean Curd", nameCh: "紅燒豆腐", description: "Silken tofu braised in a master stock with king oyster mushroom and crispy shallots", price: "MYR 42", isVegetarian: true },
      { id: "vt2", nameEn: "Garlic Stir-fried Kai Lan", nameCh: "蒜蓉芥蘭", description: "Local kai lan, wok-fired on high heat with garlic confit and fermented preserved vegetable", price: "MYR 36", isVegetarian: true },
      { id: "vt3", nameEn: "Mapo Tofu", nameCh: "麻婆豆腐", description: "A Cantonese reinterpretation — silken tofu in a lightly spiced house doubanjiang, finished with sichuan oil and crispy pork floss", price: "MYR 48" },
    ],
  },
  {
    id: "rice-noodles",
    label: "Rice & Noodles 飯麵",
    items: [
      { id: "rn1", nameEn: "Wok-Fried Fragrant Rice", nameCh: "揚州炒飯", description: "Yangzhou-style egg fried rice with char siu, tiger prawn and crispy scallion", price: "MYR 42" },
      { id: "rn2", nameEn: "Dry-Wok Beef Hor Fun", nameCh: "乾炒牛河", description: "Cantonese classic — wide rice noodles wok-fried with wagyu, bean sprouts and dark soy at intense heat", price: "MYR 56", isSignature: true },
      { id: "rn3", nameEn: "Prawn Congee", nameCh: "海鮮粥", description: "Slow-cooked silken congee with live tiger prawns, julienned ginger and century egg", price: "MYR 52" },
    ],
  },
  {
    id: "desserts",
    label: "Desserts 甜點",
    items: [
      { id: "de1", nameEn: "Chilled Mango Sago", nameCh: "楊枝甘露", description: "Classic Hong Kong-style chilled mango pomelo sago with a coconut cream float", price: "MYR 28", isSignature: true },
      { id: "de2", nameEn: "Sesame Glutinous Rice Balls", nameCh: "芝麻湯圓", description: "Hand-rolled tang yuan filled with toasted black sesame paste, served in aged ginger broth", price: "MYR 24" },
      { id: "de3", nameEn: "Pandan Crème Brûlée", nameCh: "班蘭焦糖布丁", description: "House signature — French crème brûlée infused with fresh local pandan, caramelised to order", price: "MYR 32", isSignature: true },
    ],
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "weekday-indulgence",
    title: "Weekday Indulgence",
    subtitle: "Set Lunch, Monday–Friday",
    description: "A refined midday escape from the city — YEN's weekday set lunch brings together the artistry of our dim sum kitchen and the elegance of a full Cantonese lunch service. Choose between The Dim Sum Edit or YEN's 8 Treasures Lunch Set, with an optional YEN Golden Duck add-on for the table.",
    timing: "Monday–Friday, 12:00pm–2:30pm",
    price: "From MYR 138 nett per person",
    priceNote: "Minimum 2 persons. Prices are nett.",
    image: "/images/experiences/weekday-indulgence.svg",
    highlights: [
      "The Dim Sum Edit — MYR 138 nett (min. 2 pax)",
      "YEN's 8 Treasures Lunch Set — MYR 158 nett (min. 2 pax)",
      "YEN Golden Duck Add-On — MYR 258 nett (whole duck, add-on only)",
      "Available Monday to Friday, 12pm–2:30pm",
      "Advance reservation recommended",
    ],
  },
  {
    id: "champagne-brunch",
    title: "YEN's Imperial Champagne Brunch",
    subtitle: "Weekend & Public Holiday Brunch",
    description: "Elevate your weekend with YEN's most celebrated experience — an opulent pairing of handcrafted dim sum and flowing champagne. Begin with a glass of Moët & Chandon and ascend to the Veuve Clicquot Yellow Label free-flow upgrade for an afternoon of unhurried luxury.",
    timing: "Saturdays, Sundays & Public Holidays, 11:30am–3:00pm",
    price: "From MYR 228 nett per person",
    priceNote: "Veuve Clicquot free-flow upgrade available. Prices are nett.",
    image: "/images/experiences/champagne-brunch.svg",
    highlights: [
      "Moët & Chandon free-flow option included",
      "Veuve Clicquot Yellow Label free-flow upgrade available",
      "Curated dim sum and Cantonese brunch menu",
      "Saturdays, Sundays & Public Holidays",
      "Reservation essential",
    ],
  },
  {
    id: "yum-cha",
    title: "Yum Cha at YEN",
    subtitle: "Endless Dim Sum Experience",
    description: "The quintessential Cantonese ritual, elevated for a design hotel setting. For 90 uninterrupted minutes, YEN's kitchen brings the full breadth of our dim sum repertoire to your table — from gossamer har gow and silken cheung fun to freshly baked char siu bao. An endless celebration of craft.",
    timing: "Saturdays & Sundays, 11:30am–2:30pm",
    price: "MYR 188 nett per person",
    priceNote: "90-minute endless dim sum. Minimum 2 persons. Prices are nett.",
    image: "/images/experiences/yum-cha.svg",
    highlights: [
      "90 minutes of endless dim sum",
      "Full dim sum menu repertoire",
      "Weekend mornings: Saturday & Sunday",
      "Minimum 2 persons",
      "Includes Chinese tea service",
    ],
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "chef-tan",
    name: "Chef Tan Kim Weng",
    role: "Executive Chinese Chef",
    bio: "With over two decades of mastery in Cantonese culinary arts, Chef Tan Kim Weng brings a fearless creativity to YEN's kitchen. Trained in Hong Kong's most exacting kitchens and seasoned across Southeast Asia's finest Chinese dining institutions, his philosophy is rooted in deep respect for technique and an unwavering commitment to the finest local ingredients — reimagined for the modern table.",
    image: "/images/placeholder-portrait.svg",
  },
  {
    id: "chef-sous",
    name: "Chef Lim Wei Jian",
    role: "Sous Chef",
    bio: "Chef Lim's expertise lies in the precise, meditative craft of dim sum — a discipline he has honed over fifteen years. His mastery of pastry and dough transforms each delicate piece into a study in balance: texture, filling, and the perfect pleated finish.",
    image: "/images/placeholder-portrait.svg",
  },
  {
    id: "bar-manager",
    name: "Izzat Hakim",
    role: "Bar Manager & Lead Mixologist",
    bio: "Izzat leads YEN's cocktail program with a Cantonese culinary philosophy — drawing on rare Chinese botanicals, citrus, herbs and aged spirits to create cocktails that feel as considered as the food. His work reflects the duality of the space: nostalgic at heart, fearlessly contemporary in execution.",
    image: "/images/placeholder-portrait.svg",
  },
];

export const frontOfHouseTeam: TeamMember[] = [
  { id: "foh1", name: "Siti Nurhaliza", role: "Restaurant Manager", image: "/images/placeholder-square.svg" },
  { id: "foh2", name: "Marcus Tan", role: "Senior Captain", image: "/images/placeholder-square.svg" },
  { id: "foh3", name: "Priya Nair", role: "Guest Relations Manager", image: "/images/placeholder-square.svg" },
  { id: "foh4", name: "Ahmad Fariz", role: "Senior Sommelier", image: "/images/placeholder-square.svg" },
  { id: "foh5", name: "Rachel Yong", role: "Private Dining Coordinator", image: "/images/placeholder-square.svg" },
  { id: "foh6", name: "Hazwan Ibrahim", role: "Captain", image: "/images/placeholder-square.svg" },
];

export const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    quote: "The service at YEN is unlike anywhere else in KL. Our captain took 15 minutes explaining the Golden Duck — the provenance of the bird, the roasting technique, which parts to eat first. That level of knowledge and genuine care is rare.",
    author: "D. Lim",
    source: "Google Reviews",
    rating: 5,
  },
  {
    id: "t2",
    quote: "The Imperial Champagne Brunch is the best in Kuala Lumpur, full stop. The dim sum quality is exceptional — har gow skin so thin you can see through it — and the champagne pairing makes the whole experience feel properly special.",
    author: "S. Kaur",
    source: "TripAdvisor",
    rating: 5,
  },
  {
    id: "t3",
    quote: "We organised a private dinner for 12 people and YEN handled every detail flawlessly. From the menu planning call two weeks before, to the table setup on the night — standards were impeccably maintained throughout.",
    author: "J. Ng",
    source: "Google Reviews",
    rating: 5,
  },
  {
    id: "t4",
    quote: "The Ibérico char siu might be the finest I've had anywhere — the lacquer on it is extraordinary. You can taste the quality of the ingredients in every course. For this level of cooking, the value is genuinely impressive.",
    author: "M. Aziz",
    source: "OpenTable",
    rating: 5,
  },
  {
    id: "t5",
    quote: "Beautifully designed space — it feels theatrical without being over the top. The cocktail program is exceptional too; the Jasmine Drift cocktail is something you don't forget.",
    author: "C. Wong",
    source: "TripAdvisor",
    rating: 5,
  },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/placeholder-landscape.svg", alt: "YEN restaurant interior — main dining room", category: "interior", width: 800, height: 533 },
  { id: "g2", src: "/images/placeholder-landscape.svg", alt: "YEN bar and cocktail lounge", category: "interior", width: 800, height: 533 },
  { id: "g3", src: "/images/placeholder-square.svg", alt: "Har Gow — crystal prawn dumplings", category: "dishes", width: 600, height: 600 },
  { id: "g4", src: "/images/placeholder-square.svg", alt: "YEN Golden Duck — signature dish", category: "dishes", width: 600, height: 600 },
  { id: "g5", src: "/images/placeholder-landscape.svg", alt: "Imperial Champagne Brunch table setting", category: "experiences", width: 800, height: 533 },
  { id: "g6", src: "/images/placeholder-square.svg", alt: "Jasmine Drift cocktail", category: "cocktails", width: 600, height: 600 },
  { id: "g7", src: "/images/placeholder-landscape.svg", alt: "Private dining room at YEN", category: "interior", width: 800, height: 533 },
  { id: "g8", src: "/images/placeholder-square.svg", alt: "Steamed whole fish", category: "dishes", width: 600, height: 600 },
  { id: "g9", src: "/images/placeholder-square.svg", alt: "Cantonese cocktail creation", category: "cocktails", width: 600, height: 600 },
  { id: "g10", src: "/images/placeholder-landscape.svg", alt: "Yum Cha at YEN dim sum spread", category: "experiences", width: 800, height: 533 },
  { id: "g11", src: "/images/placeholder-square.svg", alt: "Pandan crème brûlée", category: "dishes", width: 600, height: 600 },
  { id: "g12", src: "/images/placeholder-landscape.svg", alt: "YEN entrance and reception", category: "interior", width: 800, height: 533 },
];

export const faqs: FAQItem[] = [
  {
    id: "f1",
    question: "Is there a dress code at YEN?",
    answer: "YEN observes smart casual to formal attire. We ask that guests avoid beachwear, athletic wear, and flip-flops. For weekend brunches and evening dining, smart casual or above is expected. If you're unsure, smart casual is always welcome — we want you to feel at ease while respecting the ambiance of the space.",
  },
  {
    id: "f2",
    question: "How do I make a reservation?",
    answer: "Reservations can be made via our online reservation form on this website, by calling us directly at +603-2786-8888, or via WhatsApp. We strongly recommend booking in advance, especially for weekend brunch experiences (Imperial Champagne Brunch, Yum Cha at YEN) and the Weekday Indulgence lunch sets. For groups of 8 or more, please call us directly.",
  },
  {
    id: "f3",
    question: "Is private dining available at YEN?",
    answer: "Yes, YEN offers a dedicated private dining room accommodating up to 14 guests, as well as semi-private spaces for groups of various sizes. Our private dining team will work with you on bespoke menu curation, wine and cocktail pairings, and full event management. Please contact us at reservations.yenkl@whotels.com or call +603-2786-8888 to discuss your requirements.",
  },
  {
    id: "f4",
    question: "Can YEN accommodate dietary requirements?",
    answer: "Absolutely. Our kitchen is experienced in accommodating vegetarian, vegan, gluten-free, nut-free, and other dietary requirements. Please inform us of any allergies or dietary restrictions when making your reservation, and our team will ensure your menu is prepared accordingly. For severe allergies, please speak directly with our restaurant manager on arrival.",
  },
  {
    id: "f5",
    question: "Is parking available at W Kuala Lumpur?",
    answer: "Valet parking is available at W Kuala Lumpur. Self-parking is also available in the building. Please inform our team if you require assistance with parking validation. The hotel is located at 121 Jalan Ampang, accessible via major roads and the KLCC LRT station (approximately 8–10 minutes on foot).",
  },
  {
    id: "f6",
    question: "Can I host a large group event or corporate dinner at YEN?",
    answer: "YEN regularly hosts corporate dinners, celebrations, and private events for groups of all sizes. We offer bespoke set menus, dedicated event coordination, AV facilities in the private dining room, and full beverage programming including cocktail and champagne pairings. Contact our private dining team at reservations.yenkl@whotels.com to begin planning.",
  },
  {
    id: "f7",
    question: "What are YEN's opening hours?",
    answer: "YEN is open Monday–Thursday 12:00pm–2:30pm & 6:00pm–10:00pm; Friday 12:00pm–2:30pm & 6:00pm–10:30pm; Saturday 11:30am–3:00pm & 6:00pm–10:30pm; Sunday 11:30am–3:00pm & 6:00pm–10:00pm. Weekend and public holiday brunch service begins at 11:30am. The YEN bar remains open until later on Friday and Saturday evenings.",
  },
  {
    id: "f8",
    question: "Does YEN offer takeaway or delivery?",
    answer: "Selected dim sum items and specialties are available for takeaway. Please call ahead to arrange — some items, particularly the YEN Golden Duck and premium roasted meats, require advance notice. Delivery is not currently offered; we believe the YEN experience is best enjoyed in the restaurant.",
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  {
    label: "Menu",
    href: "/menu",
  },
  {
    label: "Experiences",
    href: "/experiences",
  },
  { label: "Meet the Chef", href: "/meet-the-chef" },
  { label: "Gallery", href: "/photos" },
  { label: "Contact", href: "/contact-location" },
];
