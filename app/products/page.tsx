
"use client";

import { useState } from "react";
import Link from "next/link";

type Product = {
  name: string;
  category: string;
  type: string;
  price: number;
  image: string;
  description: string;
  grade?: string;
  gradeCode?: string;
};

const productImages: Record<string, string> = {
  H100EY: "https://www.frp-cqdj.com/uploads/PP-2.jpg",
  H200MK: "https://image.made-in-china.com/202f0j00gUAcomkqlboL/PP-Plastic-Granules-High-Flow-Polypropylene-Plastic-PP-Resin.webp",
  UHF: "/products/uhf.jpg",
  SM250N: "https://image.made-in-china.com/2f0j00PesWEYvLYyRr/Bulk-Hanwha-HDPE-Pellets-for-Blow-Molding-High-Density-Polyethylene-Material.webp",
  H030SG: "https://www.shreenathengineering.in/assets/image/products/pp-ldpe-hdpe-granules2.jpg",

  HD50MA180: "https://www.recyclean.in/wp-content/uploads/2024/03/rudraksh-polychem-hdpe-reprocessed-plastic-granules-7757.jpg",
  M60075: "https://image.made-in-china.com/2f0j00HPvoGEfIRMpR/HDPE-Blown-Film-Petronas-9255f-Mfr-0-4.webp",
  B56003: "https://image.made-in-china.com/202f0j00VfSRQYsGITce/HDPE-LDPE-LLDPE-Granules-for-Packing.webp",

  J24FS040: "https://image.made-in-china.com/202f0j00WUpkYZhlvDuL/Virgin-HDPE-LDPE-LLDPE-Resin-Granules-Pellets-Film-Grade.webp",
  "1070LA17": "https://s.alicdn.com/%40sc04/kf/Hbaf689eb2fd548608868d4a8b3d974462/Virgin-HDPE-LDPE-LLDPE-Granules-Polyethylene-Resin-High-Toughness-Injection-Molding-for-Wire-Cable-Insulation-Sheath.jpg",
  "16MA400": "https://image.made-in-china.com/2f0j00HPvoGEfIRMpR/HDPE-Blown-Film-Petronas-9255f-Mfr-0-4.webp",

  JF19010: "https://image.made-in-china.com/202f0j00WUpkYZhlvDuL/Virgin-HDPE-LDPE-LLDPE-Resin-Granules-Pellets-Film-Grade.webp",
  JF18010: "https://image.made-in-china.com/2f0j00HPvoGEfIRMpR/HDPE-Blown-Film-Petronas-9255f-Mfr-0-4.webp",
  M26500: "https://s.alicdn.com/%40sc04/kf/Hbaf689eb2fd548608868d4a8b3d974462/Virgin-HDPE-LDPE-LLDPE-Granules-Polyethylene-Resin-High-Toughness-Injection-Molding-for-Wire-Cable-Insulation-Sheath.jpg",
  JF19020: "https://image.made-in-china.com/202f0j00VfSRQYsGITce/HDPE-LDPE-LLDPE-Granules-for-Packing.webp",

  Masterbatch: "https://image.made-in-china.com/2f0j00nYWoHFfRgGgN/LDPE-Red-Masterbatch-13600-High-Density-Red-PE-Color-Masterbatch-HDPE-LDPE-LLDPE-Pellets.webp",
  Compound: "https://images.squarespace-cdn.com/content/v1/65e6e7e8f4082c2a7c335b7f/7cdf8ee3-057f-4a47-b22c-ce148216231e/Masterbatch_iStock_7zu5.jpg",
};

const resinGrades = [
  { grade: "PP", codes: ["H100EY", "H200MK", "UHF", "SM250N", "H030SG"] },
  { grade: "HDPE", codes: ["HD50MA180", "M60075", "B56003"] },
  { grade: "LDPE", codes: ["J24FS040", "1070LA17", "16MA400"] },
  { grade: "LLDPE", codes: ["JF19010", "JF18010", "M26500", "JF19020"] },
];

const resinProducts: Product[] = resinGrades.flatMap(({ grade, codes }) =>
  codes.map((code) => ({
    name: `${grade} Polymer Resin`,
    category: "Resin",
    type: "Raw Material",
    price: 150,
    image: productImages[code],
    grade,
    gradeCode: code,
    description: `Polymer resin grade ${code} for industrial manufacturing applications.`,
  }))
);

const products: Product[] = [
  {
    name: "Masterbatches",
    category: "Masterbatch",
    type: "Colour",
    price: 100,
    image: productImages.Masterbatch,
    description:
      "High-quality colour and additive masterbatch solutions for diverse plastic applications.",
  },
  ...resinProducts,
  {
    name: "Polymer Compounds",
    category: "Compound",
    type: "Custom",
    price: 200,
    image: productImages.Compound,
    description:
      "Customized polymer compound solutions for industrial manufacturing requirements.",
  },
];

function FilterBox({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-[#f3f1f1] p-5 shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between border-b border-gray-200 pb-3 text-left text-lg font-semibold text-[#102b46]"
      >
        {title}
        <span className="flex h-7 w-7 items-center justify-center rounded bg-gray-200 text-xl">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && <div className="space-y-3 pt-4">{children}</div>}
    </div>
  );
}

export default function ProductsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [categories, setCategories] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [grades, setGrades] = useState<string[]>([]);

  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("500");

  const [categoryOpen, setCategoryOpen] = useState(true);
  const [typeOpen, setTypeOpen] = useState(true);
  const [gradeOpen, setGradeOpen] = useState(true);
  const [priceOpen, setPriceOpen] = useState(false);

  function toggleFilter(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  function toggleProduct(product: Product) {
    const productId = product.gradeCode || product.name;

    setSelectedProducts((previous) =>
      previous.includes(productId)
        ? previous.filter((item) => item !== productId)
        : [...previous, productId]
    );
  }

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      categories.length === 0 || categories.includes(product.category);

    const typeMatch =
      types.length === 0 || types.includes(product.type);

    const gradeMatch =
      grades.length === 0 ||
      (product.grade !== undefined && grades.includes(product.grade));

    const priceMatch =
      product.price >= Number(minPrice || 0) &&
      product.price <= Number(maxPrice || 500);

    return categoryMatch && typeMatch && gradeMatch && priceMatch;
  });

  const selectedProductDetails = products.filter((product) =>
    selectedProducts.includes(product.gradeCode || product.name)
  );

  function clearFilters() {
    setCategories([]);
    setTypes([]);
    setGrades([]);
    setMinPrice("0");
    setMaxPrice("500");
  }

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#about" },
    { label: "Products", href: "/products" },
    { label: "Infrastructure", href: "/#infrastructure" },
    { label: "Contact", href: "/#contact" },
  ];

  const enquiryProducts = selectedProductDetails
    .map(
      (product) =>
        `${product.name}${product.gradeCode ? ` - ${product.gradeCode}` : ""}`
    )
    .join(", ");

  return (
    <>
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-[90px] max-w-7xl items-center justify-between px-5">
          <Link href="/" className="leading-none">
            <span className="text-[27px] font-black tracking-tight text-[#102b46]">
              INDRAS<span className="text-orange-500">.</span>
            </span>
            <span className="mt-1 block text-[11px] font-semibold tracking-[3px] text-[#64748b]">
              POLYMERS
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-[15px] font-semibold transition hover:text-orange-500 ${
                  link.label === "Products"
                    ? "text-orange-500"
                    : "text-[#111827]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/#contact"
            className="hidden rounded-md bg-orange-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-[#102b46] md:block"
          >
            Get a Quote ↗
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl font-bold text-[#102b46] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-gray-100 bg-white px-5 py-4 shadow-lg md:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block border-b border-gray-100 py-3 font-semibold ${
                  link.label === "Products"
                    ? "text-orange-500"
                    : "text-[#102b46]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 block rounded-md bg-orange-500 px-5 py-3 text-center font-bold text-white"
            >
              Get a Quote ↗
            </Link>
          </nav>
        )}
      </header>

      {/* Products Page */}
      <main className="min-h-screen bg-[#f5f7fa] px-5 py-12 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="font-semibold tracking-[3px] text-orange-500">
              OUR PRODUCTS
            </p>
            <h1 className="mt-3 text-4xl font-black text-[#102b46]">
              Our Products
            </h1>
            <p className="mt-4 text-gray-600">
              Explore our range of quality polymer materials.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-8 md:grid-cols-4">
            {/* Filters */}
            <aside className="space-y-5 md:sticky md:top-24 md:max-h-[calc(100vh-120px)] md:overflow-y-auto md:pr-3">
              <h2 className="text-xl font-bold text-[#102b46]">
                Filters
              </h2>

              <FilterBox
                title="Category"
                open={categoryOpen}
                onToggle={() => setCategoryOpen(!categoryOpen)}
              >
                {["Masterbatch", "Resin", "Compound"].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3 text-[#102b46]"
                  >
                    <input
                      type="checkbox"
                      checked={categories.includes(item)}
                      onChange={() =>
                        toggleFilter(item, categories, setCategories)
                      }
                      className="h-4 w-4 accent-orange-500"
                    />
                    {item}
                  </label>
                ))}
              </FilterBox>

              <FilterBox
                title="Product Type"
                open={typeOpen}
                onToggle={() => setTypeOpen(!typeOpen)}
              >
                {["Colour", "Raw Material", "Custom"].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3 text-[#102b46]"
                  >
                    <input
                      type="checkbox"
                      checked={types.includes(item)}
                      onChange={() => toggleFilter(item, types, setTypes)}
                      className="h-4 w-4 accent-orange-500"
                    />
                    {item}
                  </label>
                ))}
              </FilterBox>

              <FilterBox
                title="Grade"
                open={gradeOpen}
                onToggle={() => setGradeOpen(!gradeOpen)}
              >
                {["PP", "HDPE", "LDPE", "LLDPE"].map((item) => (
                  <label
                    key={item}
                    className="flex cursor-pointer items-center gap-3 text-[#102b46]"
                  >
                    <input
                      type="checkbox"
                      checked={grades.includes(item)}
                      onChange={() => toggleFilter(item, grades, setGrades)}
                      className="h-4 w-4 accent-orange-500"
                    />
                    {item}
                  </label>
                ))}
              </FilterBox>

              <FilterBox
                title="Filter By Price"
                open={priceOpen}
                onToggle={() => setPriceOpen(!priceOpen)}
              >
                <div className="flex items-center gap-3">
                  <label className="w-10 text-sm text-[#102b46]">
                    ₹ Min
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={maxPrice}
                    value={minPrice}
                    onChange={(e) =>
                      setMinPrice(e.target.value.replace(/^0+(?=\d)/, ""))
                    }
                    className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white p-2 text-[#102b46]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <label className="w-10 text-sm text-[#102b46]">
                    ₹ Max
                  </label>
                  <input
                    type="number"
                    min={minPrice}
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(e.target.value.replace(/^0+(?=\d)/, ""))
                    }
                    className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white p-2 text-[#102b46]"
                  />
                </div>
              </FilterBox>

              <button
                onClick={clearFilters}
                className="w-full rounded-lg bg-[#102b46] p-3 font-semibold text-white transition hover:bg-orange-500"
              >
                Clear All
              </button>
            </aside>

            {/* Product Listing */}
            <div className="md:col-span-3">
              <p className="mb-5 text-gray-600">
                {filteredProducts.length} Products Found
              </p>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const productId = product.gradeCode || product.name;
                  const isSelected = selectedProducts.includes(productId);

                  return (
                    <div
                      key={productId}
                      className="overflow-hidden rounded-xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-48 w-full object-cover"
                      />

                      <div className="p-5">
                        <h3 className="text-xl font-bold text-[#102b46]">
                          {product.name}
                        </h3>

                        <p className="mt-2 text-sm text-orange-500">
                          {product.type}
                        </p>

                        {product.grade && product.gradeCode && (
                          <div className="mt-3 rounded-lg bg-[#f5f7fa] p-3">
                            <p className="text-sm text-gray-500">Grade</p>
                            <p className="mt-1 font-bold text-[#102b46]">
                              {product.grade}
                            </p>

                            <p className="mt-3 text-sm text-gray-500">
                              Grade Code
                            </p>
                            <p className="mt-1 font-bold text-orange-500">
                              {product.gradeCode}
                            </p>
                          </div>
                        )}

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                          {product.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <span className="text-xl font-bold text-red-600">
                            ₹{product.price}
                          </span>

                          <button
                            type="button"
                            onClick={() => toggleProduct(product)}
                            className={`rounded-lg px-6 py-3 font-semibold text-white transition ${
                              isSelected
                                ? "bg-orange-500"
                                : "bg-[#0056b3] hover:bg-[#102b46]"
                            }`}
                          >
                            {isSelected ? "Added ✓" : "Add"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredProducts.length === 0 && (
                  <p className="col-span-full rounded-xl bg-white p-8 text-center text-gray-500">
                    No products found. Try changing your filters.
                  </p>
                )}
              </div>

              {/* Selected Products - Outside Product Grid */}
              {selectedProducts.length > 0 && (
                <div className="mt-8 rounded-xl bg-white p-5 shadow">
                  <h3 className="text-lg font-bold text-[#102b46]">
                    Selected Products ({selectedProducts.length})
                  </h3>

                  <ul className="mt-3 space-y-2 text-gray-600">
                    {selectedProductDetails.map((product) => (
                      <li
                        key={product.gradeCode || product.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <span>
                          {product.name}
                          {product.gradeCode && ` - ${product.gradeCode}`}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleProduct(product)}
                          className="text-sm font-semibold text-red-500 hover:underline"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/?selectedProducts=${encodeURIComponent(
                      enquiryProducts
                    )}#contact`}
                    className="mt-5 block rounded-lg bg-[#102b46] px-5 py-3 text-center font-semibold text-white hover:bg-orange-500"
                  >
                    Continue to Enquiry
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
