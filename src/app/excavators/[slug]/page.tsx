import { products } from '@/data/products';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ArrowLeft, Calendar } from 'lucide-react';
import { Metadata } from 'next';
import { DownloadBrochureButton } from '@/components/ui/DownloadBrochureButton';
import { ProductGallery } from '@/components/ui/ProductGallery';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: `${product.name} Mini Excavator | ${product.specs.weight} Specs`,
    description: `Detailed specifications for the ${product.name}. ${product.description} Arriving soon to MacMac Excavators Australia.`,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  // Schema.org Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: 'MacMac Excavators',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'AUD',
      price: '0', // Or omit if POA, but schema often wants a value or PriceSpecification
      availability: 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition',
      url: `https://macmacexcavators.com.au/excavators/${product.slug}`,
    },
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Excavators', item: '/excavators' },
          { name: product.name, item: `/excavators/${product.slug}` },
        ]}
      />
      
      {/* Breadcrumb / Back */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb
            items={[
              { name: 'Home', href: '/' },
              { name: 'Excavators', href: '/excavators' },
              { name: product.name, href: `/excavators/${product.slug}` },
            ]}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Section */}
          <div className="space-y-4">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          {/* Details Section */}
          <div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4">{product.name}</h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link 
                href="/contact" 
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg text-center transition-all shadow-lg shadow-orange-200 flex items-center justify-center"
              >
                Register Interest
              </Link>
              <DownloadBrochureButton />
            </div>

            {/* Key Features */}
            <div className="mb-10">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Key Features</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="bg-green-100 p-1 rounded-full mt-0.5">
                        <Check size={14} className="text-green-700" />
                    </div>
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Specs */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Technical Specifications</h3>
              <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                <table className="w-full">
                  <tbody>
                    {product.detailedSpecs.map((spec, idx) => (
                      <tr 
                        key={idx} 
                        className={`border-b border-slate-200 last:border-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
                      >
                        <td className="py-3 px-4 text-slate-500 font-medium w-1/2">{spec.label}</td>
                        <td className="py-3 px-4 text-slate-900 font-semibold">
                          {spec.value} {spec.unit && <span className="text-slate-500 font-normal text-sm ml-1">{spec.unit}</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
