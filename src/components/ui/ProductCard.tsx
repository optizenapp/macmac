import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar, Check } from 'lucide-react';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-slate-100 flex flex-col h-full">
      <div className="relative h-64 bg-slate-50 p-4 flex items-center justify-center">
        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-20 bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide flex items-center gap-1">
          <Calendar size={12} />
          {product.status === 'arriving_soon' ? 'Arriving Soon' : product.status}
        </div>
        
        <div className="relative h-48 w-full z-10">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">{product.name}</h3>
        <p className="text-slate-600 mb-4 line-clamp-3 text-sm">
          {product.description}
        </p>

        {/* Key Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-slate-50 p-2 rounded">
            <span className="block text-xs text-slate-500 uppercase">Weight</span>
            <span className="font-semibold text-slate-800">{product.specs.weight}</span>
          </div>
          <div className="bg-slate-50 p-2 rounded">
            <span className="block text-xs text-slate-500 uppercase">Engine</span>
            <span className="font-semibold text-slate-800 text-sm truncate">{product.specs.engine}</span>
          </div>
          <div className="bg-slate-50 p-2 rounded">
            <span className="block text-xs text-slate-500 uppercase">Width</span>
            <span className="font-semibold text-slate-800">{product.specs.width}</span>
          </div>
          <div className="bg-slate-50 p-2 rounded">
            <span className="block text-xs text-slate-500 uppercase">Bucket</span>
            <span className="font-semibold text-slate-800">{product.specs.bucketCapacity}</span>
          </div>
        </div>

        <div className="mt-auto">
          <Link 
            href={`/excavators/${product.slug}`}
            className="w-full bg-slate-900 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 group"
          >
            View Specs
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

