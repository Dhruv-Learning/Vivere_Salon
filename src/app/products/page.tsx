import { ProductCard } from '@/components/product-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';

export const metadata = {
  title: 'Products | Glow & Grace',
  description: 'Explore our curated collection of beauty products.',
};

export default function ProductsPage() {
  const allProducts = PlaceHolderImages.filter(p => p.type === 'product') as Product[];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-5xl">Our Products</h1>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-muted-foreground">
          Discover our exclusive range of skincare, haircare, and makeup,
          crafted with the finest ingredients.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
