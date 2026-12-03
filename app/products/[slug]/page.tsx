import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageBanner } from "../../components/PageBanner";
import { FramedSubtitle } from "../../components/FramedSubtitle";
import { AddToQuoteButton } from "../../components/AddToQuoteButton";
import {
  catalogProducts,
  getProductBySlug,
  getSiblingProducts,
  polymerCategories,
} from "../../data/polymers";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  FileTextIcon,
} from "../../components/Icons";

export function generateStaticParams() {
  return catalogProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  const title = product.gradeCode
    ? `${product.grade} ${product.gradeCode} — ${product.name}`
    : product.name;

  return {
    title,
    description: product.description,
  };
}

export default async function ProductDetailSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryGroup = product.categoryGroupId
    ? polymerCategories.find((g) => g.id === product.categoryGroupId)
    : undefined;
  const siblings = getSiblingProducts(product).filter(
    (item) => item.id !== product.id
  );

  const heading = product.gradeCode
    ? `${product.grade} ${product.gradeCode}`
    : product.name;

  return (
    <div className="bg-white text-[#5f5b57]">
      <PageBanner
        title={heading}
        breadcrumb={heading}
        subtitle={
          categoryGroup
            ? categoryGroup.title
            : `${product.category} · ${product.type}`
        }
      />

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#12100f] transition hover:text-[#00adee]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to Polymer Catalog</span>
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="relative h-80 overflow-hidden border border-gray-200 bg-[#f4f7f9] sm:h-96">
                <Image
                  src={product.image}
                  alt={heading}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 bg-[#12100f] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                  {product.grade || product.category}
                </span>
              </div>
            </div>

            {/* Specification Column */}
            <div className="lg:col-span-7">
              <FramedSubtitle>
                {categoryGroup ? categoryGroup.shortTitle : product.category}
              </FramedSubtitle>

              <h2 className="mt-4 text-3xl font-black uppercase tracking-tight text-[#12100f] sm:text-4xl">
                {heading}
              </h2>

              <p className="mt-4 text-base leading-8 text-[#5f5b57]">
                {categoryGroup ? categoryGroup.description : product.description}
              </p>

              {/* Spec Table */}
              <div className="mt-8 border border-gray-200">
                <div className="border-b border-gray-200 bg-[#12100f] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#00adee]">
                  Grade Specification Summary
                </div>
                <dl className="divide-y divide-gray-200 text-sm">
                  <div className="grid grid-cols-3 px-5 py-3.5">
                    <dt className="font-semibold text-[#5f5b57]">Category</dt>
                    <dd className="col-span-2 font-bold text-[#12100f]">
                      {product.category}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 px-5 py-3.5">
                    <dt className="font-semibold text-[#5f5b57]">
                      Product Type
                    </dt>
                    <dd className="col-span-2 font-bold text-[#12100f]">
                      {product.type}
                    </dd>
                  </div>
                  {product.grade && (
                    <div className="grid grid-cols-3 px-5 py-3.5">
                      <dt className="font-semibold text-[#5f5b57]">
                        Polymer Family
                      </dt>
                      <dd className="col-span-2 font-mono font-bold text-[#12100f]">
                        {product.grade}
                      </dd>
                    </div>
                  )}
                  {product.gradeCode && (
                    <div className="grid grid-cols-3 px-5 py-3.5">
                      <dt className="font-semibold text-[#5f5b57]">
                        Grade Code
                      </dt>
                      <dd className="col-span-2 font-mono font-bold text-[#008fc7]">
                        {product.gradeCode}
                      </dd>
                    </div>
                  )}
                  <div className="grid grid-cols-3 px-5 py-3.5">
                    <dt className="font-semibold text-[#5f5b57]">
                      Primary Applications
                    </dt>
                    <dd className="col-span-2 font-medium text-[#12100f]">
                      {product.applicationSummary}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <AddToQuoteButton productId={product.id} />

                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 border border-gray-300 px-7 py-4 text-xs font-bold uppercase tracking-wider text-[#12100f] transition hover:border-[#00adee] hover:text-[#00adee]"
                >
                  <span>Go to Quote Form</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                {product.datasheetUrl && (
                  <a
                    href={product.datasheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#00adee]/50 bg-[#00adee]/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#008fc7] transition hover:bg-[#00adee] hover:text-white"
                  >
                    <FileTextIcon className="h-4 w-4" />
                    <span>Download Datasheet PDF</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Sibling Variants / Grades */}
          {siblings.length > 0 && (
            <div className="mt-16 border-t border-gray-200 pt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#008fc7]">
                    Grade Variants
                  </p>
                  <h3 className="mt-1 text-2xl font-black uppercase text-[#12100f]">
                    {categoryGroup
                      ? `OTHER ${categoryGroup.gradeFamily} GRADES IN THIS FAMILY`
                      : "RELATED POLYMER SOLUTIONS"}
                  </h3>
                </div>
                <Link
                  href="/product-details"
                  className="text-xs font-bold uppercase tracking-wider text-[#008fc7] hover:underline"
                >
                  View Full Technical Directory →
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {siblings.map((item) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.slug}`}
                    className="group flex items-start justify-between gap-4 border border-gray-200 bg-[#f4f7f9] p-5 transition hover:border-[#00adee] hover:bg-white"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-[#008fc7]">
                        {item.gradeCode || item.category}
                      </span>
                      <h4 className="mt-1 text-base font-bold text-[#12100f] group-hover:text-[#00adee]">
                        {item.quoteLabel}
                      </h4>
                      <p className="mt-1.5 text-xs leading-5 text-[#5f5b57]">
                        {item.applicationSummary}
                      </p>
                    </div>
                    <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-[#5f5b57] transition group-hover:translate-x-1 group-hover:text-[#00adee]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
