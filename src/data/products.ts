// Import all product images
import vestaEmulsionWhite from "@/assets/products/vesta-emulsion-white.jpg";
import medicrylAntibacterial from "@/assets/products/medicryl-antibacterial.jpg";
import permaplast from "@/assets/products/permaplast.jpg";
import timberMaster from "@/assets/products/timber-master.jpg";
import aquavarVarnish from "@/assets/products/aquavar-varnish.jpg";
import roofPaint from "@/assets/products/roof-paint.jpg";
import universalUndercoat from "@/assets/products/universal-undercoat.jpg";
import siliconeWaterRepellent from "@/assets/products/silicone-water-repellent.jpg";
import mattFinishBlack from "@/assets/products/matt-finish-black.jpg";
import strongholdAdhesive from "@/assets/products/stronghold-adhesive.jpg";

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  sizes?: string[];
  isFeatured?: boolean;
}

export const products: Product[] = [
  // Featured Products
  {
    id: "vesta-emulsion-white",
    name: "Economy Vesta Emulsion - Brilliant White",
    category: "Interior Paints",
    image: vestaEmulsionWhite,
    description: "Premium quality interior emulsion paint with excellent coverage and durability. Perfect for walls and ceilings.",
    features: [
      "Brilliant white finish",
      "Excellent coverage",
      "Easy to apply",
      "Fast drying",
      "Washable surface"
    ],
    sizes: ["4L", "10L", "20L"],
    isFeatured: true
  },
  {
    id: "medicryl-antibacterial",
    name: "Medicryl Anti-Bacterial Silk Sheen",
    category: "Interior Paints",
    image: medicrylAntibacterial,
    description: "Advanced anti-bacterial formula with elegant silk sheen finish. Ideal for healthcare facilities and homes.",
    features: [
      "Anti-bacterial protection",
      "Silk sheen finish",
      "Stain resistant",
      "Easy to clean",
      "Long-lasting protection"
    ],
    sizes: ["4L", "10L", "20L"],
    isFeatured: true
  },
  {
    id: "permaplast",
    name: "Permaplast Emulsion",
    category: "Interior Paints",
    image: permaplast,
    description: "Durable plastic emulsion paint for interior walls. Provides a smooth, matt finish with excellent washability.",
    features: [
      "Smooth matt finish",
      "Highly washable",
      "Good coverage",
      "Durable finish",
      "Economic choice"
    ],
    sizes: ["4L", "10L", "20L"],
    isFeatured: true
  },
  
  // Wood Finishes
  {
    id: "timber-master",
    name: "Crown Timber Master (5L)",
    category: "Wood Finishes",
    image: timberMaster,
    description: "Premium wood treatment and finish for both interior and exterior wood surfaces.",
    features: [
      "Protects against weather",
      "Enhances wood grain",
      "Long-lasting finish",
      "UV protection",
      "Easy application"
    ],
    sizes: ["5L"]
  },
  {
    id: "aquavar-varnish",
    name: "Aquavar Varnish Clear",
    category: "Wood Finishes",
    image: aquavarVarnish,
    description: "Water-based clear varnish for wood. Environmentally friendly with low odor.",
    features: [
      "Water-based formula",
      "Low odor",
      "Crystal clear finish",
      "Fast drying",
      "Non-yellowing"
    ],
    sizes: ["1L", "4L"]
  },
  
  // Roof & Floor Paints
  {
    id: "roof-paint-red",
    name: "Crown Roof Paint - Red",
    category: "Roof & Floor Paints",
    image: roofPaint,
    description: "Durable roof paint designed to withstand harsh weather conditions. UV resistant.",
    features: [
      "Weather resistant",
      "UV protection",
      "Anti-fungal",
      "Long-lasting color",
      "Easy to apply"
    ],
    sizes: ["4L", "20L"]
  },
  {
    id: "roof-paint-green",
    name: "Crown Roof Paint - Green",
    category: "Roof & Floor Paints",
    image: roofPaint,
    description: "Premium quality roof paint in attractive green. Perfect for metal and tile roofs.",
    features: [
      "Weather resistant",
      "UV protection",
      "Anti-fungal",
      "Attractive finish",
      "Durable coating"
    ],
    sizes: ["4L", "20L"]
  },
  
  // Undercoats
  {
    id: "universal-undercoat",
    name: "Crown Universal Undercoat (High Opacity)",
    category: "Undercoats",
    image: universalUndercoat,
    description: "High opacity undercoat for superior coverage. Perfect base for all Crown topcoats.",
    features: [
      "High opacity",
      "Excellent adhesion",
      "Smooth finish",
      "Quick drying",
      "Easy sanding"
    ],
    sizes: ["1L", "4L", "20L"]
  },
  
  // Specialized Coatings
  {
    id: "silicone-water-repellent",
    name: "Silicone Water Repellent Solution",
    category: "Specialized Coatings",
    image: siliconeWaterRepellent,
    description: "Advanced water repellent treatment for walls. Prevents dampness and moisture penetration.",
    features: [
      "Water repellent",
      "Breathable",
      "Invisible finish",
      "Long-lasting protection",
      "Prevents dampness"
    ],
    sizes: ["5L", "20L"]
  },
  {
    id: "matt-finish-black",
    name: "GP Matt Finish - Black (For Wrought Iron)",
    category: "Specialized Coatings",
    image: mattFinishBlack,
    description: "Specialized matt finish for wrought iron and metal surfaces. Rust protection.",
    features: [
      "Rust protection",
      "Matt black finish",
      "Durable coating",
      "Weather resistant",
      "Professional finish"
    ],
    sizes: ["1L", "4L"]
  },
  
  // Adhesives
  {
    id: "stronghold-wood-adhesive",
    name: "Stronghold Wood Adhesive 2502",
    category: "Stronghold Adhesives",
    image: strongholdAdhesive,
    description: "High-strength wood adhesive for professional and DIY applications. Water resistant.",
    features: [
      "High strength bond",
      "Water resistant",
      "Fast setting",
      "Easy to use",
      "Non-toxic"
    ],
    sizes: ["250ml", "500ml", "1L"]
  }
];

export const categories = [
  "Interior Paints",
  "Wood Finishes",
  "Roof & Floor Paints",
  "Undercoats",
  "Specialized Coatings",
  "Stronghold Adhesives"
];

export const getFeaturedProducts = () => products.filter(p => p.isFeatured);
export const getProductsByCategory = (category: string) => products.filter(p => p.category === category);
export const getProductById = (id: string) => products.find(p => p.id === id);
