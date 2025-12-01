import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/lib/services';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function generateStaticParams() {
  return services.map(service => ({
    id: service.id,
  }));
}

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const service = services.find(s => s.id === params.id);

  if (!service) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
            {service.icon}
          </div>
          <CardTitle className="font-headline text-5xl">{service.title}</CardTitle>
          <CardDescription className="text-lg">{service.description}</CardDescription>
        </CardHeader>
        <CardContent className="mt-8">
          <h2 className="mb-6 text-center font-headline text-3xl">Services & Pricing</h2>
          <ul className="space-y-4">
            {service.subServices.map((sub, i) => (
              <li key={i}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-medium text-primary-foreground">{sub.name}</h3>
                  <p className="text-lg font-semibold text-primary-foreground">{sub.price}</p>
                </div>
                {sub.description && (
                  <p className="mt-1 text-muted-foreground">{sub.description}</p>
                )}
              </li>
            ))}
          </ul>
           <Separator className="my-8" />
           <div className="text-center">
            <p className="mb-4 text-muted-foreground">Ready to look your best?</p>
             <Button asChild size="lg">
                <Link href="/book">Book Now</Link>
             </Button>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
