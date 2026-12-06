/**
 * Single source of truth for both the website (index.html)
 * and the printable PDF catalog (catalog-pdf.html -> Anus-Cake-Creation-Catalog.pdf).
 */
window.BAKERY_CATALOG = {
  bakery: {
    name: "Anu's Cake Creation",
    tagline: "Happiness Starts Here • 100% Homemade & Eggless Bakery",
    logo: "images/brand/logo.jpg?v=13",
    currency: "₹",
    egglessBadge: "100% Eggless • Hygienic Jain Kitchen • Fresh, Never Frozen",
    owner: "Anu Jain",
    whatsappNumber: "918949840573",
    phoneDisplay: "+91 89498 40573",
    secondaryPhoneDisplay: "+91 94130 35242",
    instagramHandle: "@anuscakecreations",
    instagramUrl: "https://www.instagram.com/anuscakecreations/",
    zomatoUrl: "https://zomato.onelink.me/xqzv/lkgwc6fb",
    swiggyUrl: "https://www.swiggy.com/menu/155140?source=sharing",
    googleUrl: "https://g.co/kgs/sztr6t",
    websiteUrl: "https://prakharja.github.io/Anu-s-Cake-Creation/",
    city: "Kota, Rajasthan",
    addresses: [
      "Shop No. 21, Rajeev Gandhi Nagar, Near Allen Safalya, Kota"
    ],
    advanceOrderNotice: "100% freshly baked to order (never frozen). Please pre-order custom & designer cakes in advance.",
    pickupDeliveryNote: "Available across Kota — pickup from our outlet or local delivery. Pre-order bouquets also available.",
    pdfFile: "Anus-Cake-Creation-Catalog.pdf"
  },

  ratings: [
    { platform: "Google", score: "4.7 ★" },
    { platform: "Zomato", score: "4.6 ★" },
    { platform: "Swiggy", score: "4.6 ★" },
    { platform: "JustDial", score: "4.5 ★" }
  ],

  highlights: [
    { title: "100% Hygienic Jain Kitchen", note: "Zero eggs or non-veg ingredients anywhere in our kitchen." },
    { title: "Freshly Baked, Never Frozen", note: "Every cake is baked fresh to order—never stored 5–15 days." },
    { title: "Kota's First Rasmalai Cake", note: "Our signature 'King of Cakes' made with rich rasmalai & Peshawari pistachios." },
    { title: "8,700+ Customer Ratings", note: "4.7 ★ on Google, 4.6 ★ on Zomato & Swiggy, and 4.5 ★ on JustDial." }
  ],

  menuRates: [
    { name: "Black Forest", weight: "1 Pound (400 g)", price: 300 },
    { name: "Pineapple", weight: "1 Pound (400 g)", price: 300 },
    { name: "Butterscotch", weight: "1 Pound (400 g)", price: 300 },
    { name: "Chocolate", weight: "1 Pound (400 g)", price: 350 },
    { name: "White Forest", weight: "1 Pound (400 g)", price: 400 },
    { name: "Honey Almond", weight: "1 Pound (400 g)", price: 400 },
    { name: "Red Velvet", weight: "1 Pound (400 g)", price: 400 },
    { name: "Paan Cake", weight: "1 Pound (400 g)", price: 400 },
    { name: "Real Mixed Fruit", weight: "1 Pound (500 g)", price: 450 },
    { name: "Fresh Mango", weight: "1 Pound (500 g)", price: 500 },
    { name: "Chocolate Truffle", weight: "1 Pound (400 g)", price: 450 },
    { name: "Fresh Strawberry", weight: "1 Pound (500 g)", price: 600 },
    { name: "Cassata", weight: "1 Pound (500 g)", price: 500 },
    { name: "Rasmalai (King of Cakes)", weight: "500 g", price: 500 },
    { name: "Fondant Cake", weight: "1 Pound (400–500 g)", price: 500 },
    { name: "Choco Walnut Cake", weight: "1 Pound (400–500 g)", price: 600 },
    { name: "KitKat Chocolate Cake", weight: "1 Pound (500 g)", price: 500 },
    { name: "KitKat Ferrero Overload", weight: "500 g", price: 700 },
    { name: "Brownie", weight: "Per Piece", price: 50 },
    { name: "Brownie Dry Fruit", weight: "Per Piece", price: 70 },
    { name: "Chocolava", weight: "Per Piece", price: 50 },
    { name: "Piñata Cakes", weight: "1 Pound / Combo + Hammer", priceLabel: "₹500 – ₹850" },
    { name: "Designer & Theme Cakes", weight: "Custom Weight & Flavour", priceLabel: "Custom Rate" },
    { name: "Pre-Order Bouquets & Gifts", weight: "Roses, Chocolates & Teddy", priceLabel: "On Pre-Order" }
  ],

  flavors: [
    { name: "Rasmalai (Bestseller)", note: "Kota's original with fresh rasmalai, saffron & Peshawari pista" },
    { name: "Chocolate Truffle & KitKat", note: "Rich dark ganache, KitKat, Ferrero Rocher & Crispello options" },
    { name: "Real Fresh Fruit & Mango", note: "Layered with seasonal apples, grapes, pomegranate, kiwi & mango" },
    { name: "Classic Cream Favorites", note: "Black Forest, White Forest, Pineapple, Butterscotch & Strawberry" },
    { name: "Signature Specialty", note: "Red Velvet, Cassata, Honey Almond, Paan & Choco Walnuts" },
    { name: "Brownies, Chocolava & Bouquets", note: "Fresh eggless brownies, chocolava cups, piñatas & pre-order gift bouquets" }
  ],

  cakes: [
    // Signature & Classic Cakes
    {
      id: "ACC-01",
      name: "Rasmalai Cake (King of Cakes)",
      category: "Signature & Classic",
      image: "images/cakes/rasmalai-500g.jpg",
      eggless: true,
      featured: true,
      description: "Kota's first and bestselling Rasmalai cake—freshly baked sponge infused with rasmalai, rich cream, Peshawari pistachios & nuts.",
      prices: [
        { weight: "500 g", price: 500 },
        { weight: "1 kg", price: 1000 }
      ],
      flavors: ["Signature Rasmalai", "Peshawari Pista & Nuts"]
    },
    {
      id: "ACC-02",
      name: "Rasmalai Grand Celebration (1 kg)",
      category: "Signature & Classic",
      image: "images/cakes/rasmalai-1kg.jpg",
      eggless: true,
      description: "Generously topped 1 kg Rasmalai cake loaded with juicy rasmalai pieces and roasted nuts for family celebrations.",
      prices: [
        { weight: "1 kg", price: 1000 },
        { weight: "500 g", price: 500 }
      ],
      flavors: ["Signature Rasmalai"]
    },
    {
      id: "ACC-03",
      name: "Chocolate Truffle Cake",
      category: "Signature & Classic",
      image: "images/cakes/chocolate-truffle.jpg",
      eggless: true,
      description: "Smooth, glossy dark chocolate truffle glaze finished with rich chocolate piping and handcrafted garnish.",
      prices: [
        { weight: "1 Pound (400 g)", price: 450 }
      ],
      flavors: ["Dark Chocolate Truffle"]
    },
    {
      id: "ACC-04",
      name: "KitKat Ferrero & Crispello Overload",
      category: "Chocolate Specials",
      image: "images/cakes/kitkat-ferrero-crispello.jpg",
      eggless: true,
      description: "Decadent chocolate drip cake crowned with Ferrero Rocher, KitKat bars, and Crispello chocolates.",
      prices: [
        { weight: "500 g", price: 700 }
      ],
      flavors: ["Chocolate Truffle", "Hazelnut Crunch"]
    },
    {
      id: "ACC-05",
      name: "KitKat Chocolate Cake",
      category: "Chocolate Specials",
      image: "images/cakes/kitkat-chocolate.jpg",
      eggless: true,
      description: "Classic chocolate sponge wrapped with KitKat fingers and piped chocolate rosettes.",
      prices: [
        { weight: "1 Pound (500 g)", price: 500 }
      ],
      flavors: ["Chocolate", "Chocolate Truffle"]
    },
    {
      id: "ACC-06",
      name: "Classic Chocolate Cake",
      category: "Chocolate Specials",
      image: "images/cakes/chocolate-classic.jpg",
      eggless: true,
      description: "Rich chocolate cream sponge with dark chocolate fans and silky mocha swirls.",
      prices: [
        { weight: "1 Pound (400 g)", price: 350 }
      ],
      flavors: ["Classic Chocolate"]
    },
    {
      id: "ACC-48",
      name: "Choco Walnut Cake",
      category: "Chocolate Specials",
      image: "images/cakes/Choco Walnut.jpeg",
      eggless: true,
      description: "Rich dark chocolate truffle sponge crowned with roasted walnut halves and glossy chocolate drizzle.",
      prices: [
        { weight: "1 Pound (400–500 g)", price: 600 }
      ],
      flavors: ["Chocolate & Roasted Walnuts"]
    },
    {
      id: "ACC-07",
      name: "Butterscotch Crunch Cake",
      category: "Signature & Classic",
      image: "images/cakes/butterscotch.jpg",
      eggless: true,
      description: "Soft vanilla-caramel sponge layered with whipped cream, golden butterscotch praline & chocolate web glaze.",
      prices: [
        { weight: "1 Pound (400 g)", price: 300 }
      ],
      flavors: ["Butterscotch"]
    },
    {
      id: "ACC-08",
      name: "Black Forest Cake",
      category: "Signature & Classic",
      image: "images/cakes/black-forest.jpg",
      eggless: true,
      description: "Moist chocolate sponge layered with fresh whipped cream, chocolate shavings, and chocolate drip.",
      prices: [
        { weight: "1 Pound (400 g)", price: 300 }
      ],
      flavors: ["Black Forest"]
    },
    {
      id: "ACC-09",
      name: "White Forest Cake",
      category: "Signature & Classic",
      image: "images/cakes/white-forest.jpg",
      eggless: true,
      description: "Velvety vanilla sponge coated in white chocolate curls, whipped cream rosettes, and cherry accents.",
      prices: [
        { weight: "1 Pound (400 g)", price: 400 }
      ],
      flavors: ["White Forest"]
    },
    {
      id: "ACC-10",
      name: "Fresh Pineapple Cake",
      category: "Signature & Classic",
      image: "images/cakes/pineapple.jpg",
      eggless: true,
      description: "Light, airy sponge filled with juicy pineapple compote, fresh cream, and chocolate spirals.",
      prices: [
        { weight: "1 Pound (400 g)", price: 300 }
      ],
      flavors: ["Pineapple"]
    },
    {
      id: "ACC-11",
      name: "Honey Almond Cake",
      category: "Signature & Classic",
      image: "images/cakes/honey-almond.jpg",
      eggless: true,
      description: "Rich cream cake coated in toasted sliced almonds with a golden honey caramel drizzle.",
      prices: [
        { weight: "1 Pound (400 g)", price: 400 }
      ],
      flavors: ["Honey Almond"]
    },
    {
      id: "ACC-12",
      name: "Red Velvet Cake",
      category: "Signature & Classic",
      image: "images/cakes/red-velvet.jpg",
      eggless: true,
      description: "Vibrant crimson sponge finished with red velvet crumbs, whipped cream swirls, and chocolate rings.",
      prices: [
        { weight: "1 Pound (400 g)", price: 400 }
      ],
      flavors: ["Red Velvet"]
    },
    {
      id: "ACC-13",
      name: "Cassata Cake",
      category: "Signature & Classic",
      image: "images/cakes/cassata.jpg",
      eggless: true,
      description: "Colorful layered cassata cream cake topped with tutti-frutti, cashews, pistachios, and choco chips.",
      prices: [
        { weight: "1 Pound (500 g)", price: 500 }
      ],
      flavors: ["Cassata"]
    },
    {
      id: "ACC-14",
      name: "Royal Paan Cake",
      category: "Signature & Classic",
      image: "images/cakes/paan-cake.jpg",
      eggless: true,
      description: "Refreshing Indian fusion cake infused with sweet paan essence, gulkand, fennel, and cherries.",
      prices: [
        { weight: "1 Pound (400 g)", price: 400 }
      ],
      flavors: ["Paan Gulkand"]
    },
    {
      id: "ACC-15",
      name: "Real Mixed Fruit Cake (Classic)",
      category: "Fresh Fruit Cakes",
      image: "images/cakes/mixed-fruit-birthday.jpg",
      eggless: true,
      description: "Fresh cream cake loaded with hand-cut seasonal apples, grapes, and pomegranate.",
      prices: [
        { weight: "1 Pound (500 g)", price: 450 }
      ],
      flavors: ["Mixed Fruit"]
    },
    {
      id: "ACC-16",
      name: "Real Mixed Fruit Cake (Blue Rosette)",
      category: "Fresh Fruit Cakes",
      image: "images/cakes/mixed-fruit-blue-rosette.jpg",
      eggless: true,
      description: "Pastel sky-blue rosette border paired with fresh fruit toppings—ideal for birthdays.",
      prices: [
        { weight: "1 Pound (500 g)", price: 450 }
      ],
      flavors: ["Mixed Fruit"]
    },
    {
      id: "ACC-17",
      name: "Real Mixed Fruit Cake (Milestone)",
      category: "Fresh Fruit Cakes",
      image: "images/cakes/mixed-fruit-anniversary.jpg",
      eggless: true,
      description: "Celebration mixed fruit design featuring kiwi, apple, pomegranate, and pink buttercream rosettes.",
      prices: [
        { weight: "1 Pound (500 g)", price: 450 }
      ],
      flavors: ["Mixed Fruit"]
    },
    {
      id: "ACC-18",
      name: "Fresh Mango Cake",
      category: "Fresh Fruit Cakes",
      image: "images/cakes/mango-fresh.jpg",
      eggless: true,
      description: "Creamy mango sponge topped with fresh ripe mango cubes and piped cream roses.",
      prices: [
        { weight: "1 Pound (500 g)", price: 500 }
      ],
      flavors: ["Fresh Mango"]
    },
    {
      id: "ACC-19",
      name: "Fresh Strawberry Cake",
      category: "Fresh Fruit Cakes",
      image: "images/cakes/strawberry-fresh.jpg",
      eggless: true,
      description: "Pink whipped cream cake finished with strawberry glaze drips and fresh strawberries.",
      prices: [
        { weight: "1 Pound (500 g)", price: 600 }
      ],
      flavors: ["Fresh Strawberry"]
    },

    // Piñata Cakes
    {
      id: "ACC-20",
      name: "Piñata Cake with 6 Muffins & Hammer",
      category: "Piñata Cakes",
      image: "images/cakes/pinata-muffins-hammer.jpg",
      eggless: true,
      description: "Smashable chocolate dome piñata served with 6 freshly baked fruit muffins and a ribboned wooden hammer.",
      prices: [
        { weight: "Full Combo + Hammer", price: 850 }
      ],
      flavors: ["Chocolate Shell + Surprise Inside"]
    },
    {
      id: "ACC-21",
      name: "Geometric Heart Piñata Cake",
      category: "Piñata Cakes",
      image: "images/cakes/pinata-heart-geometric.jpg",
      eggless: true,
      description: "Glossy faceted dark-chocolate heart piñata—perfect for anniversaries and romantic surprises.",
      prices: [
        { weight: "1 Pound", price: 500 },
        { weight: "1 Pound + Hammer", price: 600 }
      ],
      flavors: ["Dark Chocolate"]
    },
    {
      id: "ACC-22",
      name: "White Chocolate Round Piñata ('King')",
      category: "Piñata Cakes",
      image: "images/cakes/pinata-round-king-roses.jpg",
      eggless: true,
      description: "Custom message white-chocolate sphere piñata, available plain or styled with 3 fresh red roses.",
      prices: [
        { weight: "1 Pound (Without Rose)", price: 700 },
        { weight: "1 Pound + 3 Roses", price: 850 }
      ],
      flavors: ["White Chocolate"]
    },
    {
      id: "ACC-23",
      name: "White Chocolate Round Piñata ('Queen')",
      category: "Piñata Cakes",
      image: "images/cakes/pinata-round-queen-roses.jpg",
      eggless: true,
      description: "White-chocolate dome piñata accented with golden pearls, ribbon bow, and 2 fresh red roses.",
      prices: [
        { weight: "1 Pound + 2 Roses", price: 800 }
      ],
      flavors: ["White Chocolate"]
    },
    {
      id: "ACC-24",
      name: "Snowflake Dark Chocolate Piñata",
      category: "Piñata Cakes",
      image: "images/cakes/pinata-round-snowflake.jpg",
      eggless: true,
      description: "Round dark-chocolate smash piñata decorated with fondant hearts, snowflakes, and blue ribbon.",
      prices: [
        { weight: "1 Pound + Hammer", price: 700 }
      ],
      flavors: ["Dark Chocolate"]
    },

    // Designer & Theme Cakes (including Instagram Showcase)
    {
      id: "ACC-36",
      name: "Butterfly Wings Designer Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-butterfly-wings.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Sculpted butterfly cake with textured sky-blue & white wing and pink-lavender rosette wing with gold pearls.",
      prices: [],
      flavors: ["Chocolate Truffle", "Custom Choice"]
    },
    {
      id: "ACC-37",
      name: "3-Tier Frozen Elsa & Anna Castle Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-frozen-3tier.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Grand 3-tier ice-blue Frozen theme cake with white chocolate drips, snowflakes, Elsa, Anna & Olaf toppers.",
      prices: [],
      flavors: ["Chocolate", "Custom Choice"]
    },
    {
      id: "ACC-38",
      name: "2-Tier 30th Anniversary Floral Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-30th-anniversary-2tier.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Luxury two-tier white celebration cake adorned with red & pink roses, baby's breath, and gold accents.",
      prices: [],
      flavors: ["Cassata", "Custom Choice"]
    },
    {
      id: "ACC-39",
      name: "Stock Market / Trading Theme Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-trading-theme.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Custom trader birthday cake featuring edible candlestick chart laptop, mug, gold coins & Buy/Sell plaques.",
      prices: [],
      flavors: ["Black Forest", "Custom Choice"]
    },
    {
      id: "ACC-40",
      name: "Floral-Arch Anniversary Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-floral-arch-anniversary.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Textured buttercream daisy cake framed inside an illuminated red-rose & baby's-breath floral arch.",
      prices: [],
      flavors: ["Pineapple", "Custom Choice"]
    },
    {
      id: "ACC-41",
      name: "Spider-Man Chocolate Theme Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-spiderman-theme.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Glossy dark-chocolate ganache kids cake with Spider-Man mask centerpiece, red/black spheres & action toppers.",
      prices: [],
      flavors: ["Chocolate Truffle", "Custom Choice"]
    },
    {
      id: "ACC-42",
      name: "2-Tier Teddy Bear & Clouds 1st Birthday",
      category: "Designer & Tiered",
      image: "images/cakes/ig-teddy-clouds-2tier.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Two-tier pastel blue & white 1st birthday cake topped with a fondant teddy bear, clouds, and gold spheres.",
      prices: [],
      flavors: ["Pineapple", "Custom Choice"]
    },
    {
      id: "ACC-43",
      name: "Sculpted Flower Bouquet Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-bouquet-cake.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Hand-piped cake shaped like a wrapped floral bouquet with vibrant buttercream blooms and pink ribbon.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-44",
      name: "Waffle Ice Cream Cone Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-ice-cream-cone.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Fun celebration cake ringed with waffle cones piped with pastel pink, mint, and vanilla buttercream swirls.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-45",
      name: "Pink Ombré & Gold Leaf Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-pink-ombre-19th.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Elegant pastel pink-to-white ombré cake finished with edible gold leaf, blossoms, and slender candles.",
      prices: [],
      flavors: ["Black Forest", "Custom Choice"]
    },
    {
      id: "ACC-46",
      name: "Artist Paint Palette & Brushes Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-artist-palette.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Creative art-lover cake decorated with edible paint dabs, fondant brushes, paint tubes & mini art cards.",
      prices: [],
      flavors: ["Chocolate", "Custom Choice"]
    },
    {
      id: "ACC-47",
      name: "Oreo Monster Party Cake",
      category: "Designer & Tiered",
      image: "images/cakes/ig-oreo-monster.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Whimsical Oreo cookie cake topped with crushed cookie crumbles, rainbow sprinkles, and party-hat Oreo characters.",
      prices: [],
      flavors: ["Oreo Cream", "Custom Choice"]
    },
    {
      id: "ACC-25",
      name: "3-Tier Floral Engagement Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-3tier-engagement.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Three-tier white engagement cake adorned with cascading blue and pink blossoms and couple silhouette topper.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-26",
      name: "Pastel Unicorn Theme Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-unicorn.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Hand-sculpted golden unicorn horn, ears, and vibrant pink-purple-yellow buttercream mane.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-27",
      name: "Red Roses & Hearts Anniversary Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-anniversary-roses.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Classic white cream cake topped with handcrafted red fondant roses, hearts, and ribbon bow.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-28",
      name: "1st Birthday Doll & Balls Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-doll-first-bday.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Milestone 1st birthday theme cake with chocolate spheres, custom name blocks, clock, and doll accent.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-29",
      name: "Number Cake + Mini Cake & Cupcakes Combo",
      category: "Designer & Tiered",
      image: "images/cakes/designer-number-19-combo.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Custom cream-tart number cake paired with a floral mini cake and 4 matching cupcakes.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-30",
      name: "Superhero Emblem Theme Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-superhero-theme.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Four-quadrant superhero buttercream design featuring Batman, Superman, and Green Lantern emblems.",
      prices: [],
      flavors: ["Custom Choice"]
    },
    {
      id: "ACC-31",
      name: "Computer & Tech Theme Cake",
      category: "Designer & Tiered",
      image: "images/cakes/designer-computer-theme.jpg",
      eggless: true,
      customPriceLabel: "Rate according to flavour & size",
      description: "Custom fondant monitor, keyboard, mouse, and headphones design for tech lovers and students.",
      prices: [],
      flavors: ["Custom Choice"]
    },

    // Brownies & Choco Lava
    {
      id: "ACC-49",
      name: "Brownie",
      category: "Brownies & Choco Lava",
      image: "images/cakes/Brownie.jpeg",
      eggless: true,
      description: "Freshly baked eggless chocolate fudge brownie hand-piped with cream ribbon garnish.",
      prices: [
        { weight: "Per Piece", price: 50 }
      ],
      flavors: ["Chocolate Brownie"]
    },
    {
      id: "ACC-50",
      name: "Brownie Dry Fruit",
      category: "Brownies & Choco Lava",
      image: "images/cakes/Brownie dry fruits.jpeg",
      eggless: true,
      description: "Rich eggless dry-fruit chocolate brownie with crackly top, roasted nuts, and dark chocolate drizzle.",
      prices: [
        { weight: "Per Piece", price: 70 }
      ],
      flavors: ["Dry Fruit Chocolate Brownie"]
    },
    {
      id: "ACC-51",
      name: "Chocolava",
      category: "Brownies & Choco Lava",
      image: "images/cakes/ChocoLava.jpeg",
      eggless: true,
      description: "Warm, gooey eggless chocolava cup with a rich molten dark-chocolate center.",
      prices: [
        { weight: "Per Piece", price: 50 }
      ],
      flavors: ["Molten Dark Chocolate"]
    },

    // Pre-Order Bouquets & Gift Hampers
    {
      id: "ACC-32",
      name: "KitKat & Red Roses Bouquet",
      category: "Pre-Order Bouquets",
      image: "images/cakes/bouquet-kitkat-roses.jpg",
      eggless: false,
      customPriceLabel: "Available on Pre-Order",
      description: "Hand-wrapped celebration bouquet pairing KitKat chocolate bars with fresh red roses.",
      prices: [],
      flavors: ["Pre-Order Gift Add-On"]
    },
    {
      id: "ACC-33",
      name: "Fresh Red Rose Bouquet",
      category: "Pre-Order Bouquets",
      image: "images/cakes/bouquet-red-roses.jpg",
      eggless: false,
      customPriceLabel: "Available on Pre-Order",
      description: "Classic double-tier fresh red rose bouquet with baby's breath—add alongside your cake order.",
      prices: [],
      flavors: ["Pre-Order Gift Add-On"]
    },
    {
      id: "ACC-34",
      name: "Pink Roses & Dairy Milk Box",
      category: "Pre-Order Bouquets",
      image: "images/cakes/bouquet-pink-roses-chocolates.jpg",
      eggless: false,
      customPriceLabel: "Available on Pre-Order",
      description: "Pastel pink roses arranged inside a Cadbury Dairy Milk chocolate wrap with satin ribbon.",
      prices: [],
      flavors: ["Pre-Order Gift Add-On"]
    },
    {
      id: "ACC-35",
      name: "Teddy & Red Carnation Basket",
      category: "Pre-Order Bouquets",
      image: "images/cakes/bouquet-teddy-carnations.jpg",
      eggless: false,
      customPriceLabel: "Available on Pre-Order",
      description: "Cuddly plush teddy arranged with fresh red carnations in a woven gift basket.",
      prices: [],
      flavors: ["Pre-Order Gift Add-On"]
    }
  ]
};
