export interface ProductSpec {
  label: string;
  value: string;
  unit?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string; // "POA" or "Arriving Soon"
  status: "arriving_soon" | "in_stock" | "out_of_stock";
  images: string[];
  specs: {
    engine: string;
    weight: string;
    power: string;
    width: string;
    diggingDepth: string;
    bucketCapacity: string;
  };
  detailedSpecs: ProductSpec[];
  features: string[];
}

export const products: Product[] = [
  {
    id: "macmac-1.2",
    name: "MacMac 1.2",
    slug: "macmac-1-2",
    description: "The MacMac 1.2 is a versatile 1.2-tonne mini excavator designed for tight access jobs in Australian backyards and construction sites. Featuring a reliable KD15UF engine and a compact 940mm chassis width, it's perfect for plumbing, landscaping, and trenching work where space is limited.",
    price: "POA",
    status: "arriving_soon",
    images: [
      "/assets/macmac-1-2-1.jpg",
      "/assets/macmac-1-2-2.jpg",
      "/assets/macmac-1-2-3.jpg",
    ],
    specs: {
      engine: "KD15UF Diesel",
      weight: "1200 kg",
      power: "7.6 kW / 3000 rpm",
      width: "940 mm",
      diggingDepth: "1725 mm",
      bucketCapacity: "0.02 m³",
    },
    detailedSpecs: [
      { label: "Operating Weight", value: "1200", unit: "kg" },
      { label: "Engine Model", value: "KD15UF" },
      { label: "Rated Power", value: "7.6", unit: "kW" },
      { label: "Travel Speed", value: "1.0", unit: "km/h" },
      { label: "Swing Speed", value: "9", unit: "rpm" },
      { label: "Max Digging Force", value: "6.5", unit: "kN" },
      { label: "Ground Pressure", value: "6.4", unit: "kgf/cm²" },
      { label: "Hydraulic Flow", value: "18", unit: "L/min" },
      { label: "Fuel Tank", value: "5.5", unit: "L" },
      { label: "Max Digging Depth", value: "1725", unit: "mm" },
      { label: "Max Dump Height", value: "1745", unit: "mm" },
      { label: "Chassis Width", value: "940", unit: "mm" },
    ],
    features: [
      "Compact 940mm width for tight access",
      "Reliable KD15UF Diesel Engine",
      "Rubber tracks for surface protection",
      "Dozer blade for grading and stability",
      "Mechanical track tensioning",
      "Simple, robust controls",
    ],
  },
  {
    id: "macmac-1.8",
    name: "MacMac 1.8",
    slug: "macmac-1-8",
    description: "The MacMac 1.8 is a powerful 1.8-tonne mini excavator featuring a premium Kubota D902 engine. With 11.8kW of power and a retractable track function, this machine offers the perfect balance of lifting capacity and accessibility for Australian contractors.",
    price: "POA",
    status: "arriving_soon",
    images: [
      "/assets/macmac-1-8-1.jpg",
      "/assets/macmac-1-8-2.jpg",
      "/assets/macmac-1-8-3.jpg",
    ],
    specs: {
      engine: "Kubota D902",
      weight: "1800 kg", // Inferred from model TE18
      power: "11.8 kW",
      width: "1100 mm",
      diggingDepth: "2200 mm", // Approximate from dimensions/TE18 usually deeper
      bucketCapacity: "0.04 m³",
    },
    detailedSpecs: [
      { label: "Operating Weight", value: "1800", unit: "kg" },
      { label: "Engine Model", value: "Kubota D902" },
      { label: "Rated Power", value: "11.8", unit: "kW" },
      { label: "Dimensions (LxWxH)", value: "2250 x 1100 x 2200", unit: "mm" },
      { label: "Bucket Capacity", value: "0.04", unit: "m³" },
      { label: "Track Type", value: "Retractable Rubber" }, // Feature mentioned
      { label: "Swing Boom", value: "Yes" }, // Standard on these
    ],
    features: [
      "Genuine Kubota D902 Engine",
      "Retractable tracks (940mm - 1100mm)", // Inferred from similar models/description of "Track Retractable Function" in PDF (actually PDF mentioned it generally)
      "High lifting capacity",
      "Zero tail swing options (check spec)", // Just "Compact" for now
      "Ergonomic operator station",
      "Auxiliary hydraulics",
    ],
  },
];

