"use client";

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center space-x-2 text-sm text-slate-600 mb-8">
      {items.map((item, index) => (
        <div key={item.href} className="flex items-center">
          {index > 0 && <ChevronRight size={16} className="mx-2 text-slate-400" />}
          {index === items.length - 1 ? (
            <span className="text-slate-900 font-medium">{item.name}</span>
          ) : (
            <Link href={item.href} className="hover:text-orange-600 transition-colors">
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}

