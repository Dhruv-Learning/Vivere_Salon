import Link from 'next/link';
import { services } from '@/lib/services';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="font-headline text-5xl">Our Services</h1>
        <p className="mx-auto mt-2 max-w-2xl text-lg text-muted-foreground">
          Indulge in our range of treatments designed to make you look and
          feel your best.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map(service => (
          <Link href={`/services/${service.id}`} key={service.id} className="group flex">
            <Card className="flex w-full flex-col transition-all duration-300 hover:shadow-xl">
              <CardHeader className="items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                  {service.icon}
                </div>
                <CardTitle className="pt-4 font-headline text-2xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter>
                <Button variant="link" className="mx-auto">
                  View Details &rarr;
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
