import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Scissors,
  Paintbrush,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { AiRecommender } from '@/components/ai-recommender';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';

const featuredProducts = PlaceHolderImages.filter(p => p.tags?.includes('featured')).slice(0, 4) as Product[];

const services = [
  {
    icon: <Scissors className="h-10 w-10 text-primary-foreground" />,
    title: 'Haircuts & Styling',
    description: 'Modern cuts and elegant styling for any occasion.',
  },
  {
    icon: <Paintbrush className="h-10 w-10 text-primary-foreground" />,
    title: 'Color & Treatments',
    description: 'Vibrant colors and revitalizing treatments for healthy hair.',
  },
  {
    icon: <Sparkles className="h-10 w-10 text-primary-foreground" />,
    title: 'Beauty & Skincare',
    description: 'Facials, makeup, and more to enhance your natural glow.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] min-h-[400px] w-full text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl md:text-7xl">Glow & Grace</h1>
          <p className="mt-4 max-w-lg text-lg">
            Bespoke beauty services and curated products for your radiance.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/book">
              Book an Appointment <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-4xl">Our Services</h2>
            <p className="mx-auto mt-2 max-w-2xl text-lg text-muted-foreground">
              Indulge in our range of treatments designed to make you look and
              feel your best.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={index}
                className="transform-gpu transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <CardHeader className="items-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline text-2xl">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  {service.description}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <div>
              <h2 className="font-headline text-4xl">Featured Products</h2>
              <p className="mt-2 max-w-2xl text-lg text-muted-foreground">
                Hand-picked essentials for your daily beauty ritual.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/products">
                Shop All <ShoppingBag className="ml-2" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="ai-recommender" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-4xl">
              Find Your Perfect Match
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Let our AI guide you to the products you'll love. Tell us a bit about your preferences.
            </p>
          </div>
          <AiRecommender allProducts={PlaceHolderImages.filter(p => p.type === 'product') as Product[]} />
        </div>
      </section>
    </div>
  );
}
