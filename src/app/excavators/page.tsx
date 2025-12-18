import { ProductCard } from '@/components/ui/ProductCard';
import { products } from '@/data/products';
import { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const metadata: Metadata = {
  title: "Mini Excavators for Sale Australia | MacMac Range",
  description: "Browse our range of compact mini excavators. From the versatile 1.2t to the powerful 1.8t MacMac models. Arriving soon in Australia.",
};

export default function ExcavatorsPage() {
  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Excavators', item: '/excavators' },
        ]}
      />
      <div className="container mx-auto px-4">
        <Breadcrumb
          items={[
            { name: 'Home', href: '/' },
            { name: 'Excavators', href: '/excavators' },
          ]}
        />
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Excavator Range</h1>
          <p className="text-lg text-slate-600 max-w-3xl">
            Discover the MacMac difference. Our mini excavators are engineered for versatility, 
            combining compact dimensions with powerful breakout force. Perfect for Australian 
            plumbers, landscapers, and builders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
