import prod2090 from '../assets/uploads/product_aqua_2090.jpg'
import prodMars from '../assets/uploads/product_aqua_mars.jpg'
import prodV5 from '../assets/uploads/product_aqua_v5.jpg'
import prodInnovica from '../assets/uploads/product_aqua_innovica.jpg'

export const productsList = [
  {
    id: "aqua-2090-series",
    name: "Aqua 2090 Series",
    img: prod2090,
    price: 18500,
    rating: 4.8,
    reviews: 124,
    shortDesc: "Unique & Elegant design with Advance Technology. RO + COPPER with ALKALINE.",
    fullDesc: "The Aqua 2090 Series is the pinnacle of modern water purification. Combining a unique and elegant design with advanced technology, it ensures your family gets the safest and healthiest drinking water. The integration of RO, Copper, and Alkaline technologies guarantees that water is not only purified from harmful contaminants but also enriched with essential minerals for improved immunity and digestion.",
    features: ["RO+Copper+Alkaline", "10 Ltr. Detachable Tank", "Advance Technology", "100% RO & UV purification", "Mineral RO Technology"],
    specs: {
      "Purification Capacity": "Up to 20 Liters/Hour",
      "Storage Capacity": "10 Liters",
      "Filter Cartridges": "Sediment, Carbon Block, RO Membrane, UV, Copper Alkaline",
      "Installation": "Wall Mount / Table Top",
      "Power Consumption": "60 W"
    },
    warranty: "1 Year Comprehensive Warranty + 3 Years Service Warranty",
    installation: "Free standard installation within 48 hours of delivery."
  },
  {
    id: "aqua-mars",
    name: "Aqua Mars",
    img: prodMars,
    price: 15999,
    rating: 4.7,
    reviews: 98,
    shortDesc: "For Wall Mounting / Counter Top installation with high purification capacity.",
    fullDesc: "Aqua Mars offers a robust and space-saving purification solution designed for modern kitchens. Built with Food Grade ABS material, it guarantees maximum safety and durability. Its high purification capacity ensures a continuous supply of safe drinking water even for larger families, utilizing multi-stage RO + UV purification to remove dissolved impurities.",
    features: ["Food Grade ABS", "9 Ltr. Storage Tank", "12-15 L/h Capacity", "Double Purification", "Computer Controlled Operation"],
    specs: {
      "Purification Capacity": "12-15 Liters/Hour",
      "Storage Capacity": "9 Liters",
      "Body Material": "Food Grade ABS Plastic",
      "Installation": "Wall Mounting",
      "Power Consumption": "45 W"
    },
    warranty: "1 Year Comprehensive Warranty + 1 Year RO Membrane Warranty",
    installation: "Free standard installation within 48 hours of delivery."
  },
  {
    id: "aqua-v5-systems",
    name: "Aqua V5 Systems",
    img: prodV5,
    price: 14500,
    rating: 4.5,
    reviews: 76,
    shortDesc: "A wide variety of water purification systems that fit perfectly on space.",
    fullDesc: "The Aqua V5 Systems present a highly versatile purification unit perfect for compact spaces. Despite its sleek footprint, it doesn't compromise on purification performance. Featuring multi-stage filtration that retains essential minerals, it provides a cost-effective yet highly reliable solution for daily drinking water needs.",
    features: ["Water Purification Systems", "Multiple Color Options", "Space Saving Design", "Essential Mineral Retention", "Easy Maintenance"],
    specs: {
      "Purification Capacity": "10-12 Liters/Hour",
      "Storage Capacity": "7 Liters",
      "Technology": "RO + UF + TDS Control",
      "Installation": "Wall Mount / Counter Top",
      "Power Consumption": "40 W"
    },
    warranty: "1 Year Comprehensive Warranty",
    installation: "Free standard installation within 48 hours of delivery."
  },
  {
    id: "aqua-innovica",
    name: "Aqua Innovica",
    img: prodInnovica,
    price: 21000,
    rating: 4.9,
    reviews: 215,
    shortDesc: "Lavish luxurious significance with 7 stage filters fitting.",
    fullDesc: "Aqua Innovica redefines luxury in water purification. It boasts a stunning aesthetic accompanied by a 7-stage filtration process that includes Zinc, Copper, and Alkaline enhancement. This premium unit ensures that every drop of water is purified, mineralized, and perfectly pH balanced for a truly refreshing and healthy hydration experience.",
    features: ["Zinc Copper Alkaline", "10 Ltr. Storage Capacity", "7 Stage Filters", "Smart LED Indicators", "Zero Water Wastage Technology"],
    specs: {
      "Purification Capacity": "Up to 25 Liters/Hour",
      "Storage Capacity": "10 Liters",
      "Filtration Stages": "7 Stages",
      "Special Feature": "Zinc + Copper + Alkaline",
      "Installation": "Wall Mount",
      "Power Consumption": "60 W"
    },
    warranty: "2 Years Comprehensive Warranty",
    installation: "Free standard installation within 24 hours of delivery."
  }
];
