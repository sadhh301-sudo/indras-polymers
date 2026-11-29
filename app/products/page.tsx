
"use client";

import { useState } from "react";

const products = [
  {
    name: "Masterbatches",
    category: "Masterbatch",
    type: "Colour",
    colour: "Multiple",
    price: 100,
    image: "https://placehold.co/600x400/0e7490/ffffff?text=Masterbatches",
    description: "Colour and additive solutions for polymer applications.",
  },
  {
    name: "Polymer Resins",
    category: "Resin",
    type: "Raw Material",
    colour: "White",
    price: 150,
    image: "https://placehold.co/600x400/475569/ffffff?text=Polymer+Resins",
    description: "PP, HDPE, LDPE and LLDPE polymer resins.",
  },
  {
    name: "Polymer Compounds",
    category: "Compound",
    type: "Custom",
    colour: "Black",
    price: 200,
    image: "https://placehold.co/600x400/1e40af/ffffff?text=Polymer+Compounds",
    description: "Custom polymer compound solutions.",
  },
];

export default function ProductsPage() {
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [filterGrade, setFilterGrade] = useState("All");
  const [maxPrice, setMaxPrice] = useState(500);

  const [selectedGrade, setSelectedGrade] = useState("PP");

  const [selectedGradeCode, setSelectedGradeCode] = useState("H100EY");

   const gradeOptions: Record<string, string[]> = {
    PP: [
      "H100EY", "H200MK", "UHF", "SM250N", "H030SG",
      "H110MA", "H110MG", "SR250NS", "SM160N", "H200MG",
      "AM650N", "SM100N", "AM120N", "MI3530", "N400MN",
      "N120MA", "B030MG", "SRM250NC", "SRM100NC",
    ],
      HDPE: ["HD50MA180", "M60075", "B56003"],
      LDPE: ["J24FS040", "1070LA17", "16MA400", "J24FX030", "J24FA040"],
      LLDPE: ["JF19010", "JF18010", "M26500", "JF19020", "JD22010", "JF18020", "JD19010"],
};


const filteredProducts = products.filter((product) => {
  return (
    (category === "All" || product.category === category) &&
    (type === "All" || product.type === type) &&
    (filterGrade === "All" ||
      (product.name === "Polymer Resins" &&
        gradeOptions[filterGrade] !== undefined)) &&
    product.price <= maxPrice
  );
});


  const gradeFullForm: Record<string, string> = {
    PP: "Polypropylene",
    HDPE: "High-Density Polyethylene",
    LDPE: "Low-Density Polyethylene",
    LLDPE: "Linear Low-Density Polyethylene",
  };

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-5 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h1 className="text-4xl font-black text-[#102b46]">
            Our Products
          </h1>
          <p className="mt-4 text-gray-600">
            Explore our range of quality polymer materials.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-4">

          {/* Filters */}
          <aside className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-6 text-xl font-bold text-[#102b46]">
              Filters
            </h2>

            <label className="mb-2 block font-semibold text-[#102b46]">
              Category
            </label>
            <select
              className="mb-5 w-full rounded-lg border bg-white p-3 text-gray-700"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All</option>
              <option>Masterbatch</option>
              <option>Resin</option>
              <option>Compound</option>
            </select>

            <label className="mb-2 block font-semibold text-[#102b46]">
              Product Type
            </label>
            <select
              className="mb-5 w-full rounded-lg border bg-white p-3 text-gray-700"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>All</option>
              <option>Colour</option>
              <option>Raw Material</option>
              <option>Custom</option>
            </select>

            <label className="mb-2 block font-semibold text-[#102b46]">
              Grade
            </label>

            <select
              className="mb-5 w-full rounded-lg border bg-white p-3 text-gray-700"
              value={filterGrade}
              onChange={(e) => {
                const value = e.target.value;
                setFilterGrade(value);

                if (value !== "All") {
                  setSelectedGrade(value);
                  setSelectedGradeCode(gradeOptions[value][0]);
                }
              }}
            >
              <option value="All">All Grades</option>
              <option value="PP">PP</option>
              <option value="HDPE">HDPE</option>
              <option value="LDPE">LDPE</option>
              <option value="LLDPE">LLDPE</option>
            </select>

            <input
              type="range"
              min="100"
              max="500"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-orange-500"
            />

            <button
              onClick={() => {
                setCategory("All");
                setType("All");
               setFilterGrade("All");
                setMaxPrice(500);
              }}
              className="mt-6 w-full rounded-lg bg-[#102b46] p-3 font-semibold text-white"
            >
              Clear Filters
            </button>
          </aside>

          {/* Product Listing */}
          <div className="md:col-span-3">
            <p className="mb-5 text-gray-600">
              {filteredProducts.length} Products Found
            </p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.name}
                  className="overflow-hidden rounded-xl bg-white shadow"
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

                    <p className="mt-2 text-gray-500">
                      {product.type}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                      {product.description}
                    </p>

                    {product.name === "Polymer Resins" && (
                      <div className="mt-4 space-y-3">

                        {/* Grade Selection */}
                        <div>
                          <label className="mb-2 block font-semibold text-[#102b46]">
                            Select Grade
                          </label>

                          <select
                            value={selectedGrade}
                            onChange={(e) => {
                              const newGrade = e.target.value;
                              setSelectedGrade(newGrade);
                              setSelectedGradeCode(gradeOptions[newGrade][0]);
                            }}
                            className="w-full rounded-lg border bg-white p-2 text-gray-700"
                          > 
                             {["PP", "HDPE", "LDPE", "LLDPE"].map((grade) => (
                              <option key={grade} value={grade}>
                                 {grade}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Grade Code Selection */}
                      <div>
                       <label className="mb-2 block font-semibold text-[#102b46]">
                          Select Product Grade
                       </label>

                       <select
                          value={selectedGradeCode}
                          onChange={(e) => setSelectedGradeCode(e.target.value)}
                          className="w-full rounded-lg border bg-white p-2 text-gray-700"
                       >
                        {gradeOptions[selectedGrade].map((code) => (
                          <option key={code} value={code}>
                            {code}
                          </option>
                        ))}
                        </select>
                      </div>

                      <a
                        href={`/?product=Polymer%20Resins&grade=${selectedGrade}&productGrade=${selectedGradeCode}#contact`}
                        className="mt-5 block w-full rounded-lg bg-[#102b46] px-4 py-3 text-center font-semibold text-white hover:bg-orange-500"
                      >
                        Request a Quote
                      </a>


                      </div>
                    )}
      
                    </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
