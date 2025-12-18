import { Metadata } from 'next';
import { Truck, Users, Wrench } from 'lucide-react';
import Image from 'next/image';
import { BreadcrumbSchema } from '@/components/seo/BreadcrumbSchema';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const metadata: Metadata = {
  title: "About Us | MacMac Excavators Australia",
  description: "Learn about MacMac Excavators. We provide high-quality, affordable mini excavators to the Australian market. 100% Australian owned and operated.",
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About MacMac Excavators',
    description: 'Learn about MacMac Excavators. Australian owned provider of compact earthmoving solutions.',
    mainEntity: {
      '@type': 'Organization',
      name: 'MacMac Excavators',
      description: 'Provider of high-quality, affordable mini excavators for the Australian market.',
      foundingDate: '2025',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Macclesfield',
        addressRegion: 'SA',
        postalCode: '5153',
        addressCountry: 'AU',
      },
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />
      
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white min-h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60"></div>
        
        {/* Hero Image (Optional Background) */}
        <div className="absolute inset-0 z-0 opacity-20">
           <div className="absolute inset-0 bg-[url('/assets/MacMac%20Excavators.png')] bg-repeat opacity-10 bg-center"></div>
        </div>

        <div className="container mx-auto px-4 relative z-20 text-center py-12">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold tracking-wide uppercase mb-4 border border-orange-500/30">
            Australian Owned & Operated
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            About <span className="text-orange-500">MacMac</span> Excavators
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We provide reliable, compact earthmoving solutions for Australian contractors, tradespeople, and property owners.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { name: 'Home', href: '/' },
              { name: 'About', href: '/about' },
            ]}
          />
          <div className="max-w-6xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 mt-12">
                {/* Text Content */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 relative">
                        Making Quality Earthmoving <br/><span className="text-orange-600">Accessible.</span>
                        <span className="absolute -bottom-4 left-0 w-20 h-1 bg-orange-500 rounded-full"></span>
                    </h2>
                    <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                        <p>
                        At MacMac Excavators, our mission is simple: to make high-quality earthmoving equipment accessible to everyone. 
                        We understand that big jobs require reliable tools, but that shouldn't mean breaking the bank.
                        </p>
                        <p>
                        We specialize in compact mini excavators that are perfect for the tight access challenges often found 
                        on Australian residential and commercial sites. Whether you're a landscaper, plumber, or DIY property owner, 
                        we have a machine designed to fit your needs and your budget.
                        </p>
                    </div>
                </div>
                
                {/* Visual/Image Placeholder */}
                <div className="relative h-[400px] bg-slate-100 rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                    {/* Placeholder for an About Us image - using logo for now or one of the product images if generic */}
                     <Image
                        src="/assets/macmac-1-8-1.jpg" // Using a product image as a generic 'about' visual
                        alt="MacMac Excavator on site"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-64">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                <div className="bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Truck size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Built for Locals</h3>
                <p className="text-slate-600 leading-relaxed">
                  Our machines are spec'd with components specifically chosen to handle the Australian climate and workload.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                <div className="bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Wrench size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Reliability First</h3>
                <p className="text-slate-600 leading-relaxed">
                  We use proven engines like Kubota and KD to ensure your machine starts every time you turn the key.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                <div className="bg-orange-50 w-14 h-14 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Users size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Local Support</h3>
                <p className="text-slate-600 leading-relaxed">
                   We are building a robust support network to ensure you have access to parts and advice when you need it.
                </p>
              </div>
            </div>

            {/* Future Vision */}
            <div className="bg-slate-50 text-slate-900 pt-32 pb-24 px-8 md:px-12 rounded-[2.5rem] relative overflow-hidden text-center border border-slate-100 mb-40">
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">The Future of MacMac</h2>
                <div className="space-y-6 text-slate-600 text-lg md:text-xl leading-relaxed pb-12 mb-8">
                  <p>
                    We are currently in our pre-launch phase, with our first shipment of the <strong className="text-orange-600">MacMac 1.2</strong> and <strong className="text-orange-600">MacMac 1.8</strong> models 
                    arriving soon.
                  </p>
                  <p>
                    This is just the beginning. We plan to expand our range to include larger machines 
                    and a full suite of attachments in the near future, becoming a trusted partner for earthmoving equipment across Australia.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
