import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Scissors,
  Paintbrush,
  Sparkles,
  ShoppingBag,
  Gem,
  Droplets,
  Flower,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductCard } from '@/components/product-card';
import { AiRecommender } from '@/components/ai-recommender';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const featuredProducts = PlaceHolderImages.filter(p => p.tags?.includes('featured')).slice(0, 4) as Product[];

const services = [
  {
    icon: <Scissors className="h-8 w-8 text-primary-foreground" />,
    title: 'Haircuts & Styling',
    description: 'Modern cuts, elegant styling, and nourishing treatments for all hair types.',
    subServices: [
      { name: "Women's Haircut", price: "from $90" },
      { name: "Men's Haircut", price: "from $60" },
      { name: 'Blowout & Style', price: "from $75" },
      { name: 'Updo / Formal Styling', price: "from $120" },
    ],
  },
  {
    icon: <Paintbrush className="h-8 w-8 text-primary-foreground" />,
    title: 'Color Services',
    description: 'From subtle highlights to bold new looks, our color experts use top-of-the-line products.',
    subServices: [
      { name: 'Single Process Color', price: "from $110" },
      { name: 'Partial Highlights / Balayage', price: "from $180" },
      { name: 'Full Highlights / Balayage', price: "from $250" },
      { name: 'Gloss / Toner', price: "from $80" },
    ],
  },
  {
    icon: <Droplets className="h-8 w-8 text-primary-foreground" />,
    title: 'Hair Treatments',
    description: 'Revitalize your hair with our deep conditioning and repairing treatments.',
    subServices: [
      { name: 'Deep Conditioning Mask', price: "from $50" },
      { name: 'Keratin Smoothing Treatment', price: "from $350" },
      { name: 'Scalp Detox Treatment', price: "from $70" },
      { name: 'Olaplex Bond Repair', price: "from $60" },
    ],
  },
  {
    icon: <Flower className="h-8 w-8 text-primary-foreground" />,
    title: 'Skincare & Facials',
    description: 'Customized facials and skincare solutions to enhance your natural glow.',
    subServices: [
      { name: 'Signature Glow Facial', price: "from $150" },
      { name: 'Hydrating HydraFacial', price: "from $199" },
      { name: 'Anti-Aging Chemical Peel', price: "from $175" },
      { name: 'Dermaplaning', price: "from $95" },
    ],
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary-foreground" />,
    title: 'Makeup & Beauty',
    description: 'Professional makeup for special events or a lesson to perfect your own look.',
    subServices: [
      { name: 'Full Makeup Application', price: "from $100" },
      { name: 'Bridal Makeup Trial & Day-of', price: "from $450" },
      { name: 'Eyelash Extensions', price: "from $200" },
      { name: 'Brow Shaping & Tinting', price: "from $50" },
    ],
  },
  {
    icon: <Gem className="h-8 w-8 text-primary-foreground" />,
    title: 'Nail & Spa Services',
    description: 'Indulge in luxurious manicures, pedicures, and relaxing spa treatments.',
    subServices: [
      { name: 'Classic Manicure', price: "from $45" },
      { name: 'Gel Pedicure', price: "from $85" },
      { name: 'Hot Stone Massage (60 min)', price: "from $140" },
      { name: 'Body Wrap & Scrub', price: "from $180" },
    ],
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
          <div className="mt-12 mx-auto max-w-4xl">
            <Accordion type="single" collapsible className="w-full">
              {services.map((service, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>
                    <div className="flex items-center gap-4">
                       <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary flex-shrink-0">
                         {service.icon}
                       </div>
                       <div className='text-left'>
                         <h3 className="font-headline text-xl">{service.title}</h3>
                         <p className="text-sm text-muted-foreground font-normal">{service.description}</p>
                       </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="pl-16 space-y-2 pt-2">
                      {service.subServices.map((sub, i) => (
                        <li key={i} className="flex justify-between items-center text-muted-foreground">
                          <span>{sub.name}</span>
                          <span className="font-medium text-primary-foreground">{sub.price}</span>
                        </li>
                      ))}
                      <li className='pt-2'>
                        <Button asChild variant="link" className="p-0 h-auto">
                          <Link href="/book">Book Now &rarr;</Link>
                        </Button>
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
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
