import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white min-h-[600px] flex items-center overflow-hidden">
        {/* Background Overlay for Text Readability */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent lg:to-slate-900/10"></div>
        
        {/* Hero Image */}
        <div className="absolute top-0 right-0 h-full w-full lg:w-2/3 z-0">
          <div className="relative h-full w-full">
            <Image
              src="/assets/macmac1-removebg-preview.png"
              alt="MacMac Mini Excavator"
              fill
              className="object-cover lg:object-contain object-right"
              priority
            />
          </div>
        </div>
        
        <div className="container mx-auto px-4 relative z-20 py-20">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
              Built Tough for <span className="text-orange-500">Aussie</span> Conditions.
            </h1>
            <p className="text-xl md:text-2xl text-slate-100 mb-8 leading-relaxed drop-shadow-md">
              MacMac Excavators brings you high-performance, compact earthmoving equipment. 
              Reliable, affordable, and <span className="text-orange-400 font-semibold">arriving soon</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/excavators" 
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:-translate-y-1 inline-flex items-center justify-center gap-2 shadow-lg"
              >
                View The Range
                <ArrowRight />
              </Link>
              <Link 
                href="/contact" 
                className="bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all inline-flex items-center justify-center shadow-lg"
              >
                Register Interest
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Models</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you need tight access capabilities or raw power, the MacMac range has you covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
             {/* Call to action card if odd number or just extra slot */}
             <div className="bg-slate-900 rounded-xl p-8 flex flex-col justify-center items-center text-center text-white h-full border border-slate-800">
                <h3 className="text-2xl font-bold mb-4">Looking for something else?</h3>
                <p className="text-slate-400 mb-8">
                    We are constantly expanding our range. Get in touch to discuss your specific machinery needs.
                </p>
                <Link href="/contact" className="bg-white text-slate-900 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-lg font-bold transition-colors">
                    Contact Us
                </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="bg-orange-100 p-4 rounded-full mb-6">
                <ShieldCheck className="text-orange-600 w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Reliable Performance</h3>
              <p className="text-slate-600">
                Powered by trusted engines like Kubota and KD, ensuring your machine works as hard as you do.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-orange-100 p-4 rounded-full mb-6">
                <Truck className="text-orange-600 w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Australian Support</h3>
              <p className="text-slate-600">
                Local support, parts, and service. We're building a network to keep you moving.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-orange-100 p-4 rounded-full mb-6">
                <CheckCircle2 className="text-orange-600 w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold mb-3">Great Value</h3>
              <p className="text-slate-600">
                Premium features without the premium price tag. Get more machine for your money.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
