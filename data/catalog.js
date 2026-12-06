/**
 * Single source of truth for both the website (index.html)
 * and the printable PDF catalog (catalog-pdf.html).
 *
 * Currently configured in DEMO MODE with layout placeholders.
 * Replace with your real bakery details, cake photos (in images/cakes/), and prices.
 */
window.BAKERY_CATALOG = {
  bakery: {
    name: "Anu's Cake and Creation",
    tagline: "Handcrafted Custom Cakes Made to Order",
    logo: "", // e.g. "images/brand/logo.png"
    currency: "₹",
    egglessBadge: "100% Eggless Options Available",
    whatsappNumber: "", // Add digits with country code later, e.g. "919876543210"
    phoneDisplay: "Demo — Contact Coming Soon",
    instagramHandle: "@anuscakeandcreation (Demo)",
    instagramUrl: "",
    city: "Location Coming Soon",
    advanceOrderNotice: "Please place custom cake orders at least 24–48 hours in advance.",
    pickupDeliveryNote: "Pickup & local delivery details will be updated here.",
    pdfFile: "catalog-pdf.html"
  },

  flavors: [
    { name: "Classic Vanilla / Pineapple", note: "Light sponge with fresh whipped cream" },
    { name: "Belgian Chocolate Truffle", note: "Rich dark chocolate ganache" },
    { name: "Butterscotch Crunch", note: "Caramel praline & cream layers" },
    { name: "Red Velvet Cream Cheese", note: "Velvety cocoa sponge & cream cheese frosting" },
    { name: "Rasmalai / Fusion", note: "Cardamom sponge infused with saffron milk" }
  ],

  cakes: [
    {
      id: "ACC-01",
      name: "Classic Celebration Cake (Demo)",
      category: "Birthday",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo card showing how your own birthday cake photo, weights, and prices will appear.",
      prices: [
        { weight: "500 g", price: 650 },
        { weight: "1 kg", price: 1200 }
      ],
      flavors: ["Chocolate Truffle", "Vanilla", "Butterscotch"]
    },
    {
      id: "ACC-02",
      name: "Chocolate Truffle Signature (Demo)",
      category: "Birthday",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo card — tap to preview the photo lightbox and WhatsApp order layout.",
      prices: [
        { weight: "500 g", price: 750 },
        { weight: "1 kg", price: 1400 }
      ],
      flavors: ["Dark Chocolate", "Choco Hazelnut"]
    },
    {
      id: "ACC-03",
      name: "Floral Anniversary Design (Demo)",
      category: "Anniversary",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo placeholder for floral buttercream or fondant anniversary cakes.",
      prices: [
        { weight: "1 kg", price: 1450 },
        { weight: "1.5 kg", price: 2100 }
      ],
      flavors: ["Red Velvet", "Rasmalai", "Pineapple"]
    },
    {
      id: "ACC-04",
      name: "Kids Custom Theme Cake (Demo)",
      category: "Kids & Theme",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo placeholder for cartoon, superhero, or custom themed birthday cakes.",
      prices: [
        { weight: "1 kg", price: 1550 },
        { weight: "2 kg", price: 2950 }
      ],
      flavors: ["Chocolate Truffle", "Strawberry", "Vanilla"]
    },
    {
      id: "ACC-05",
      name: "Two-Tier Celebration Cake (Demo)",
      category: "Wedding & Tiered",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo placeholder for multi-tier wedding, engagement, and milestone cakes.",
      prices: [
        { weight: "2.5 kg", price: 3600 },
        { weight: "3 kg", price: 4300 }
      ],
      flavors: ["Red Velvet", "Belgian Chocolate", "Butterscotch"]
    },
    {
      id: "ACC-06",
      name: "Bento Cake & Cupcake Box (Demo)",
      category: "Bento & Cupcakes",
      image: "",
      isSample: true,
      eggless: true,
      description: "Demo placeholder for mini bento cakes, gift hampers, and assorted cupcake boxes.",
      prices: [
        { weight: "300 g Bento", price: 450 },
        { weight: "Box of 6", price: 550 }
      ],
      flavors: ["Chocolate", "Vanilla", "Red Velvet"]
    }
  ]
};
