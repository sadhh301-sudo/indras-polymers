export type PolymerGrade = {
  code: string;
  displayName: string;
  application: string;
  datasheetUrl?: string;
  image: string;
};

export type PolymerCategoryGroup = {
  id: string;
  title: string;
  shortTitle: string;
  gradeFamily: "PP" | "PPCP" | "HDPE" | "LDPE" | "LLDPE";
  description: string;
  grades: PolymerGrade[];
};

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  quoteLabel: string;
  category: "Masterbatch" | "Resin" | "Compound";
  type: "Colour" | "Raw Material" | "Custom";
  image: string;
  description: string;
  applicationSummary: string;
  categoryGroupId?: string;
  categoryGroupTitle?: string;
  grade?: string;
  gradeCode?: string;
  datasheetUrl?: string;
};

const gradeImages: Record<string, string> = {
  H100EY: "/products/pp-h100ey.jpg",
  H200MK: "/products/pp-h200mk.jpg",
  UHF: "/products/pp-uhf.jpg",
  SM250N: "/products/pp-sm250n.jpg",
  H030SG: "/products/pp-h030sg.jpg",
  HD50MA180: "/products/hdpe-50ma180.jpg",
  M60075: "/products/hdpe-m60075.jpg",
  B56003: "/products/hdpe-b56003.jpg",
  J24FS040: "/products/ldpe-j24fs040.jpg",
  "1070LA17": "/products/ldpe-1070la17.jpg",
  "16MA400": "/products/ldpe-16ma400.jpg",
  JF19010: "/products/lldpe-jf19010.jpg",
  JF18010: "/products/lldpe-jf18010.jpg",
  M26500: "/products/lldpe-m26500.jpg",
  JF19020: "/products/lldpe-jf19020.jpg",
};

export const polymerCategories: PolymerCategoryGroup[] = [
  {
    id: "pp-homopolymers",
    title: "POLYPROPYLENE - Homopolymers",
    shortTitle: "HOMOPOLYMER",
    gradeFamily: "PP",
    description:
      "Polypropylene homopolymers are thermoplastic resins produced through the polymerization of propylene. They can be used across injection molding, film, IPP and BOPP films, woven sacks, fiber, sheet extrusion, and thermoforming where stiffness and temperature resistance are essential for packaging, household goods, textiles, healthcare, automotive, and electrical applications.",
    grades: [
      {
        code: "H100EY",
        displayName: "PP H100EY",
        application: "TEXTILE OVER WRAPS, GARMENT BAGS, SNACK FOOD PACKAGE",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HP/H100EY.pdf",
        image: gradeImages.H100EY,
      },
      {
        code: "H200MK",
        displayName: "PP H200MK",
        application: "CLARITY HOUSEHOLD, SYRINGES",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HP/H200MK.pdf",
        image: gradeImages.H200MK,
      },
      {
        code: "UHF",
        displayName: "PP UHF",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.UHF,
      },
      {
        code: "SM250N",
        displayName: "PP SM250N",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.SM250N,
      },
      {
        code: "H030SG",
        displayName: "PP H030SG",
        application: "WOVEN FABRICS, SACKS & MONOFILAMENTS",
        image: gradeImages.H030SG,
      },
      {
        code: "H110MA",
        displayName: "PP H110MA",
        application: "RIGID PACKING, FURNITURE & HOUSEWARES",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HP/H110MA.pdf",
        image: gradeImages.H100EY,
      },
      {
        code: "H110MG",
        displayName: "PP H110MG",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.H200MK,
      },
      {
        code: "SR250NS",
        displayName: "PP SR250NS",
        application: "THIN WALL / GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.UHF,
      },
      {
        code: "SM160N",
        displayName: "PP SM160N",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.SM250N,
      },
      {
        code: "H200MG",
        displayName: "PP H200MG",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.H030SG,
      },
      {
        code: "AM650N",
        displayName: "PP AM650N",
        application: "THIN WALL INJECTION MOULD, COMPOUNDING",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HP/AM650N.pdf",
        image: gradeImages.H100EY,
      },
      {
        code: "SM100N",
        displayName: "PP SM100N",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.H200MK,
      },
      {
        code: "AM120N",
        displayName: "PP AM120N",
        application: "INDUSTRIAL MOULDING & FURNITURES",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HP/AM120N.pdf",
        image: gradeImages.H030SG,
      },
    ],
  },
  {
    id: "pp-impact-copolymers",
    title: "POLYPROPYLENE - Impact Copolymers",
    shortTitle: "IMPACT COPOLYMER",
    gradeFamily: "PPCP",
    description:
      "Polypropylene impact copolymers are thermoplastic resins produced through the polymerization of propylene and ethylene or butylene. Tailored to deliver high impact strength across automotive, appliances, furniture, paint pails, caps and closures, luggage, crates, and compounding.",
    grades: [
      {
        code: "MI3530",
        displayName: "PPCP MI3530",
        application: "FURNITURE INDUSTRIAL PRODUCTS",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/MI3530.pdf",
        image: gradeImages.H200MK,
      },
      {
        code: "N400MN",
        displayName: "PPCP N400MN",
        application: "THIN WALL CONTAINER / GENERAL",
        image: gradeImages.UHF,
      },
      {
        code: "N120MA",
        displayName: "PPCP N120MA",
        application: "GENERAL PURPOSE HOUSE HOLD ARTICLES",
        image: gradeImages.H100EY,
      },
      {
        code: "B030MG",
        displayName: "PPCP B030MG",
        application: "FURNITURE INDUSTRIAL PRODUCTS",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/IC/B030MG.pdf",
        image: gradeImages.H030SG,
      },
    ],
  },
  {
    id: "pp-random-copolymers",
    title: "POLYPROPYLENE - Random Copolymers",
    shortTitle: "RANDOM COPOLYMER",
    gradeFamily: "PPCP",
    description:
      "Polypropylene random copolymers combine clarity, gloss, and chemical resistance for rigid containers, housewares, syringes, and blow-molded or injection-molded articles requiring optical clarity and dimensional stability.",
    grades: [
      {
        code: "SRM250NC",
        displayName: "PPCP SRM250NC",
        application: "RIGID CONTAINERS, HOUSEWARES, SYRINGES",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/RC/SRM250NC.pdf",
        image: gradeImages.SM250N,
      },
      {
        code: "SRM100NC",
        displayName: "PPCP SRM100NC",
        application: "RIGID CONTAINERS, HOUSEWARES, SYRINGES",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/RC/SRM100NC.pdf",
        image: gradeImages.H200MK,
      },
    ],
  },
  {
    id: "pe-hdpe",
    title: "POLYETHYLENE - High-density polyethylene",
    shortTitle: "High-Density Polyethylene",
    gradeFamily: "HDPE",
    description:
      "HDPE resins are thermoplastic materials made from the polymerization of ethylene in gas phase, slurry, or solution reactors. Designed for demanding applications such as high-pressure pipes, telecom ducts, industrial packaging, carrier bags, woven sacks, injection and blow-molded bottles, containers, toys, and films.",
    grades: [
      {
        code: "HD50MA180",
        displayName: "HD50MA180",
        application: "Houseware, Storage Bins & Thin wall moulding",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HDPE/HD50MA180.pdf",
        image: gradeImages.HD50MA180,
      },
      {
        code: "M60075",
        displayName: "M60075",
        application: "Crates, Luggage & Other Rigid IM",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HDPE/M60075.pdf",
        image: gradeImages.M60075,
      },
      {
        code: "B56003",
        displayName: "B56003",
        application:
          "Coextrusion, CoEx for Lamitubes, Blow Molding upto 20 Ltrs. Good ESCR",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/HDPE/B56003.pdf",
        image: gradeImages.B56003,
      },
    ],
  },
  {
    id: "pe-ldpe",
    title: "POLYETHYLENE - Low-density polyethylene",
    shortTitle: "Low-Density Polyethylene",
    gradeFamily: "LDPE",
    description:
      "LDPE resins are thermoplastics made from the polymerization of ethylene at high pressures, offering an excellent balance of melt strength, flexibility, and optics for heavy-duty films, lamination films, extrusion coating, and molding.",
    grades: [
      {
        code: "J24FS040",
        displayName: "LDPE J24FS040",
        application: "Slip Grade for General Purpose Lamination",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LDPE/J24FS040.pdf",
        image: gradeImages.J24FS040,
      },
      {
        code: "1070LA17",
        displayName: "LDPE 1070LA17",
        application: "Extrusion, Heat & Pressure applications",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LDPE/1070LA17.pdf",
        image: gradeImages["1070LA17"],
      },
      {
        code: "16MA400",
        displayName: "LDPE 16MA400",
        application: "Master batches, Injection Molding",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LDPE/16MA400.pdf",
        image: gradeImages["16MA400"],
      },
      {
        code: "J24FX030",
        displayName: "LDPE J24FX030",
        application: "Slip Grade for General Purpose Lamination",
        image: gradeImages.J24FS040,
      },
      {
        code: "J24FA040",
        displayName: "LDPE J24FA040",
        application: "Non Slip Grade for General Purpose Lamination",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LDPE/J24FA040.pdf",
        image: gradeImages["16MA400"],
      },
    ],
  },
  {
    id: "pe-lldpe",
    title: "POLYETHYLENE - Linear low-density polyethylene",
    shortTitle: "Linear Low-Density Polyethylene",
    gradeFamily: "LLDPE",
    description:
      "LLDPE resins are thermoplastic materials made with alpha-olefinic comonomers in low-pressure catalytic processes. Used extensively in specialty films, milk and edible oil packaging, lamination films, cast films, stretch films, rotational molding, and drip lateral applications.",
    grades: [
      {
        code: "JF19010",
        displayName: "LLDPE JF19010",
        application: "Blown Film applications with Slip & AB",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/JF19010.pdf",
        image: gradeImages.JF19010,
      },
      {
        code: "JF18010",
        displayName: "LLDPE JF18010",
        application: "Blown & Cast Film application without Slip & AB",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/JF18010.pdf",
        image: gradeImages.JF18010,
      },
      {
        code: "M26500",
        displayName: "LLDPE M26500",
        application: "Lids, TWIM & Base resin for Masterbaches",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/M26500.pdf",
        image: gradeImages.M26500,
      },
      {
        code: "JF19020",
        displayName: "LLDPE JF19020",
        application: "Blown Film applications with Slip & AB",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/JF19020.pdf",
        image: gradeImages.JF19020,
      },
      {
        code: "JD22010",
        displayName: "LLDPE JD22010",
        application: "Drip Lateral Applications",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/JD22010.pdf",
        image: gradeImages.JF19010,
      },
      {
        code: "JF18020",
        displayName: "LLDPE JF18020",
        application: "Blown & Cast Film application without Slip & AB",
        datasheetUrl: "https://indraspolymers.com/assets/datasheet/LLDPE/JF18020.pdf",
        image: gradeImages.JF18010,
      },
      {
        code: "JD19010",
        displayName: "LLDPE JD19010",
        application: "Drip Lateral Applications",
        image: gradeImages.JF19020,
      },
    ],
  },
];

function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const catalogProducts: CatalogProduct[] = [
  {
    id: "Masterbatches",
    slug: "masterbatches",
    name: "Masterbatches",
    quoteLabel: "Masterbatches",
    category: "Masterbatch",
    type: "Colour",
    image: "/images/brand/masterbatch-trays.jpg",
    description:
      "High-quality colour and additive masterbatch solutions for diverse plastic applications.",
    applicationSummary: "Colouring, UV stabilization, slip/antiblock & additive dosing",
  },
  ...polymerCategories.flatMap((group) =>
    group.grades.map((grade) => ({
      id: grade.code,
      slug: toSlug(`${group.gradeFamily}-${grade.code}`),
      name: `${group.gradeFamily} Polymer Resin`,
      quoteLabel: `${group.gradeFamily} ${grade.code}`,
      category: "Resin" as const,
      type: "Raw Material" as const,
      image: grade.image,
      categoryGroupId: group.id,
      categoryGroupTitle: group.title,
      grade: group.gradeFamily,
      gradeCode: grade.code,
      datasheetUrl: grade.datasheetUrl,
      description: `${group.shortTitle} (${grade.displayName}) — ${grade.application}.`,
      applicationSummary: grade.application,
    }))
  ),
  {
    id: "Polymer Compounds",
    slug: "polymer-compounds",
    name: "Polymer Compounds",
    quoteLabel: "Polymer Compounds",
    category: "Compound",
    type: "Custom",
    image: "/images/brand/injection-molding.jpg",
    description:
      "Customized polymer compound solutions for industrial manufacturing requirements.",
    applicationSummary: "Filled, reinforced & tailored compound formulations",
  },
];

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return catalogProducts.find(
    (product) =>
      product.slug === slug.toLowerCase() ||
      product.id.toLowerCase() === slug.toLowerCase()
  );
}

export function getSiblingProducts(product: CatalogProduct): CatalogProduct[] {
  if (!product.categoryGroupId) {
    return catalogProducts.filter((item) => item.category !== "Resin");
  }
  return catalogProducts.filter(
    (item) => item.categoryGroupId === product.categoryGroupId
  );
}

export const capabilityShowcase = [
  {
    src: "/images/brand/hero-pellets.jpg",
    title: "Virgin Polypropylene & Polyethylene",
    tag: "PP · PPCP · HDPE · LDPE · LLDPE",
    description:
      "Consistent resin grades for injection molding, film extrusion, woven sacks, and blow molding.",
    href: "/products?category=Resin",
  },
  {
    src: "/images/brand/masterbatch-trays.jpg",
    title: "Colour & Additive Masterbatches",
    tag: "Masterbatch",
    description:
      "Precision dispersion colour concentrates and functional additive formulations.",
    href: "/products?category=Masterbatch",
  },
  {
    src: "/images/brand/injection-molding.jpg",
    title: "Engineered Polymer Compounds",
    tag: "Custom Compounding",
    description:
      "Tailored compound blends built for stiffness, impact resistance, and industrial durability.",
    href: "/products?category=Compound",
  },
  {
    src: "/images/brand/warehouse-hub.jpg",
    title: "350T Stock & 20,000 Sq. Ft. Hub",
    tag: "Puttuviki Logistics",
    description:
      "Grade-segregated warehousing and dedicated dispatch across Southern India.",
    href: "/infrastructure",
  },
];
